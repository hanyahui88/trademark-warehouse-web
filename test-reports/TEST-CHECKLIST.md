# 端到端测试清单（trademark-warehouse-web_pro）

- 被测地址：http://localhost:8080（vue-cli dev server，`/warehouse` 代理到 http://127.0.0.1:30600）
- 测试账号：13924217618 / 123456（`docs/本地启动.md` 种子账号）
- 测试方式：Playwright（Python）真实浏览器操作，headless Chromium，视口 1440x900
- 数据策略：只新增/修改/删除带 `E2E测试` 前缀且本次创建的记录；绝不删除既有真实数据

## A. 认证与会话
| ID | 用例 | 预期 |
|---|---|---|
| AUTH-01 | 未登录访问受保护路由 /basicSetting | 重定向到 /login |
| AUTH-02 | 打开 /login | 渲染标题「商标供应工作台」+ 手机号/密码输入框 + 登录按钮 |
| AUTH-03 | 空表单直接提交 | 显示「请输入手机号」「请输入密码」校验提示，不发登录请求 |
| AUTH-04 | 错误密码登录 | 显示错误提示，停留在 /login |
| AUTH-05 | 正确账密登录 | 跳转 /dashboard，localStorage 写入 whTokenValue / whLocalSession |
| AUTH-06 | 登录后头部用户信息 | 显示用户名/手机号，退出按钮可见 |
| AUTH-07 | 登录后刷新 /dashboard | 会话保持，不弹回登录页 |
| AUTH-08 | 点击「退出」 | 调 /user/logout，清本地会话，回到 /login |

## B. 导航与菜单
| ID | 用例 | 预期 |
|---|---|---|
| NAV-01 | 顶部菜单渲染 | 7 个一级菜单（工作台/商标仓库/商标销售/数据统计/商标策划/商标设计/商标业务/组织管理） |
| NAV-02 | 点击 24 个叶子菜单 | 路由跳转到菜单 href，页面标题(面包屑)更新 |
| NAV-03 | 菜单高亮 | 当前页 curPagePath 对应菜单项 is-active |

## C. 路由遍历（全部 28 条路由）
菜单内路由：/dashboard /trademarkWarehouse /basicSetting /consultMag /customerMag /applicantMag
/receiveAccountMag /contractMag /orderMag /orderApprovalMag /singleOrderSta /orderDetails /collaborRank
/planningDirection /planningMaterials /proposalManagement /designManage /trademarkRegistration
/trademarkNotarization /trademarkTransfer /staffManagement /positionManagement /otherData /appletUserMag

需参数/免登录路由：/trademarkDetails /consultDetail /consRecEntry /contractGenerate /contractPreview
/orderMagDetail /nineGridShare /wechat-grid-share /（根路径重定向）

| ID | 用例 | 预期 |
|---|---|---|
| ROUTE-xx | 每条路由直接访问 | 无 pageerror、无 console.error、无 4xx/5xx（外部 CDN 除外）；截图留档 |

## D. 列表页通用交互（22 个列表页）
| ID | 用例 | 预期 |
|---|---|---|
| LIST-01 | 表格渲染 | .el-table 存在，有数据行或显示空态文案 |
| LIST-02 | 关键字搜索 | 输入不存在关键字 → 结果为空态；输入存在关键字 → 命中行 |
| LIST-03 | 下拉筛选 | 选择筛选项触发重新查询，接口返回 code 00000 |
| LIST-04 | 分页 | 下一页/切换每页条数，页码与总数联动 |
| LIST-05 | 重置 | 清空筛选条件恢复全量 |

## E. 弹窗与表单校验
| ID | 用例 | 预期 |
|---|---|---|
| DLG-01 | 客户管理「新增」弹窗 | 打开/取消正常，无残留 |
| DLG-02 | 申请人管理「新增」弹窗 | 打开/取消正常 |
| DLG-03 | 收款账号「新增」弹窗 | 打开/取消正常 |
| DLG-04 | 所属标签「添加标签」空提交 | 触发必填校验，不提交 |
| DLG-05 | 图片查看弹窗 | 打开/关闭正常 |

## F. 增删改查（可回收的完整闭环：基础配置 → 所属标签）
| ID | 用例 | 预期 |
|---|---|---|
| CRUD-01 | 新增标签 `E2E测试标签_<ts>` | 保存成功，列表可查到 |
| CRUD-02 | 编辑该标签名称 | 更新成功，列表显示新名称 |
| CRUD-03 | 按名称搜索该标签 | 精确命中 1 条 |
| CRUD-04 | 删除该标签（确认弹窗） | 删除成功，列表不再出现（清理测试数据） |

## G. 上传 / 下载
| ID | 用例 | 预期 |
|---|---|---|
| FILE-01 | 导入模板下载 | 触发浏览器下载，文件非空 |
| FILE-02 | 图片上传（singleUpload → OSS） | 上传成功并回显预览 |

## H. 全程错误监听
| ID | 用例 | 预期 |
|---|---|---|
| ERR-01 | console.error / pageerror | 0 条（或逐条归因） |
| ERR-02 | HTTP 4xx/5xx | 0 条（或逐条归因，区分后端未实现接口） |
| ERR-03 | requestfailed | 0 条（外部域名单列） |
