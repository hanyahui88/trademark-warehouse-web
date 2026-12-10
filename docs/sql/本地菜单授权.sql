-- 本地开发库：给真实用户补菜单授权
-- 背景：t_user_menu / t_user_role 里的授权数据挂在 941583~941601 这批不存在的用户上，
--       t_user 里实际只有 904（中圆主账号）和 782126（林晓娜），导致 getTopMenuTree 返回空数组。
-- 幂等：已存在的授权不会重复插入。回滚见文件末尾。

USE db_trademark_warehouse;

-- 1) 以已授权用户 941583 的菜单集合为模板，补给两个真实用户
INSERT INTO t_user_menu (fuser_id, fmenu_id, fcreate_time)
SELECT u.fid, m.fmenu_id, NOW()
FROM (SELECT 904 AS fid UNION ALL SELECT 782126 AS fid) u
JOIN (SELECT DISTINCT fmenu_id FROM t_user_menu WHERE fuser_id = 941583) m
LEFT JOIN t_user_menu x ON x.fuser_id = u.fid AND x.fmenu_id = m.fmenu_id
WHERE x.fid IS NULL;

-- 2) 角色同样缺失，补一条“管理员”角色绑定（t_role.fid = 1）
INSERT INTO t_user_role (fuser_id, frole_id, fcreate_time)
SELECT u.fid, 1, NOW()
FROM (SELECT 904 AS fid UNION ALL SELECT 782126 AS fid) u
LEFT JOIN t_user_role x ON x.fuser_id = u.fid AND x.frole_id = 1
WHERE x.fid IS NULL;

-- 3) 校验：每个用户应有 29 条菜单授权
SELECT a.fuser_id, COUNT(*) AS menu_cnt
FROM t_user_menu a
JOIN t_menu b ON a.fmenu_id = b.fid
WHERE b.fdel_flag = 0 AND a.fuser_id IN (904, 782126)
GROUP BY a.fuser_id;

-- 回滚：
-- DELETE FROM t_user_menu WHERE fuser_id IN (904, 782126);
-- DELETE FROM t_user_role WHERE fuser_id IN (904, 782126);
