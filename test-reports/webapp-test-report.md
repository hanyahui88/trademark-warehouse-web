# trademark-warehouse-web_pro 端到端测试报告

| 项目 | 内容 |
|---|---|
| 被测地址 | http://localhost:8080（vue-cli dev server，`/warehouse` 代理 → `http://127.0.0.1:30600`） |
| 被测版本 | git `45ddeec`（分支 pro），Vue 2.6 + Element UI 2.15 + vue-router history 模式 |
| 后端 | trademark-warehouse_pro（Spring Boot，JDK8，context-path `/warehouse`，MySQL + Redis 容器） |
| 测试账号 | `13924217618 / 123456`（`docs/本地启动.md` 种子账号，用户名「中圆主账号」，userId=904） |
| 测试时间 | 2026-11-19 09:53 – 10:40（Asia/Shanghai） |
| 测试方式 | **真实浏览器操作**：Playwright(Python) + headless Chromium，视口 1440×900 |
| 执行规模 | 9 个测试套件、105 个去重用例、34 条路由全覆盖、129 张截图 |
| 报告位置 | `test-reports/webapp-test-report.md`；截图 `test-reports/screenshots/`；清单 `test-reports/TEST-CHECKLIST.md` |

---

## 0. 前置确认：Playwright MCP 是否可用

**结论：本会话中 Playwright MCP 不可用**，已按 `webapp-testing` Skill 的官方替代方案执行——编写原生 Python Playwright 脚本驱动真实浏览器。

核对过程与证据：

| 检查项 | 命令/方式 | 结果 |
|---|---|---|
| MCP 资源 | `list_mcp_resources` | `{"resources":[]}` |
| MCP 浏览器工具 | 检查当前可用工具集 | 无 `browser_navigate` / `mcp__playwright__*` 等工具 |
| 本机 Playwright | `pip list \| grep playwright`、`npm ls -g`、`~/Library/Caches/ms-playwright` | 均未安装 |
| 安装 | `python3 -m venv /tmp/pwenv && pip install playwright && playwright install chromium` | ✅ Chromium Headless Shell 159.0.8154.6 已下载 |

> 说明：本报告中的所有结论均来自真实浏览器交互（点击、输入、上传、下载、弹窗、路由跳转），并全程挂载 `console` / `pageerror` / `response` / `requestfailed` 监听器。**未执行任何浏览器操作之前不做任何通过性判断。**

另需说明一处环境限制：Codex 沙箱默认禁止访问 localhost（`curl` 返回 `Immediate connect fail for 127.0.0.1: Operation not permitted`），所有浏览器脚本均在用户授权的提权模式下运行。

---

## 1. 执行概览

### 1.1 用例统计（去重后 105 项）

| 分类 | 用例数 | ✅ PASS | ⚠️ WARN | ❌ FAIL | ⛔ BLOCKED |
|---|---|---|---|---|---|
| A 认证与会话 | 13 | 11 | 0 | **2** | 0 |
| B 导航与菜单 | 26 | 23 | 3 | 0 | 0 |
| C 路由遍历（34 条路由） | 34 | 23 | 11 | 0 | 0 |
| D 列表交互（渲染/搜索/分页/重置） | 18 | 11 | 0 | 0 | 7 |
| E 弹窗与表单校验 | 7 | 7 | 0 | 0 | 0 |
| F 增删改查（含数据清理复核） | 5 | 5 | 0 | 0 | 0 |
| G 文件上传/下载 | 2 | 1 | 0 | 0 | 1 |
| **合计** | **105** | **81 (77.1%)** | **14** | **2** | **8** |

> WARN = 路由可达但页面存在 JS 异常或接口业务错误；FAIL = 功能性失败；BLOCKED = 因环境/测试数据缺失无法验证（非代码缺陷）。

### 1.2 缺陷统计

| 级别 | 数量 | 编号 |
|---|---|---|
| 🔴 严重（Critical） | 1 | BUG-01 访问「他人权限」导致全站登出 |
| 🟠 高（High） | 3 | BUG-02 成单统计 JS 崩溃、BUG-03 用户管理后端 NPE + 前端崩溃、BUG-04 商标咨询「今日待跟进」SQL 报错 |
| 🟡 中（Medium） | 2 | BUG-05 无 404 兜底路由、BUG-06 详情页缺参数抛未捕获异常 |
| 🔵 低（Low） | 0 | —（原 BUG-07 经单元测试 + 真实浏览器复核为**测试误报**，见 §10.4） |

> **缺陷状态更新（2026-11-19 修复轮次后 + 后端重启回归）**：6 个缺陷全部修复，且**全部在真实浏览器中端到端复验通过**。
> BUG-03 / BUG-04 在后端进程重启后已由浏览器实测确认接口返回 `00000`（见 §10.7），不再需要任何人工操作。
> 原 BUG-07 为误报，已撤回。
> 原 BUG-07 为误报，已撤回。实际缺陷数为 **6 个**。

### 1.3 全局监听结果

| 监听项 | 数量 | 说明 |
|---|---|---|
| `console.error` | **0** | 全程无 console.error |
| `pageerror`（未捕获 JS 异常） | **4 类 / 6 次** | 见 §5 |
| HTTP 4xx / 5xx | **0** | 后端统一返回 HTTP 200 + 业务码，**仅靠 HTTP 状态码无法发现问题** |
| 业务错误码（HTTP 200 且 `code != 00000`） | **7 类** | 见 §6 |
| `requestfailed` | **0** | 无网络层失败 |
| webpack-dev-server 错误浮层 | **5 次** | 均为 BUG-02/03/06 的运行时异常触发；浮层会遮挡整个视口并拦截所有点击 |

---

## 2. 通过项（80 项）

### A. 认证与会话（11/13）

| 用例 | 验证内容 | 证据 |
|---|---|---|
| AUTH-01 | 未登录访问 `/basicSetting` → 重定向 `/login` | `AUTH-01-未登录重定向登录页.png` |
| AUTH-02 | 登录页渲染：标题「商标供应工作台」+ 手机号/密码框 + 登录按钮 | `AUTH-02-登录页.png` |
| AUTH-03 | 空表单提交 → 「请输入手机号」「请输入密码」，且**未发出** `/user/login` 请求 | `AUTH-03-空表单校验.png` |
| AUTH-04 | 错误密码 → `.login-error` 提示，停留 `/login` | `AUTH-04-错误密码.png` |
| AUTH-05 | 正确账密 → 跳 `/dashboard`，`whTokenValue` / `whLocalSession` / `warehouseLoginInfoOffice_localhost` 均写入 | `AUTH-05-登录成功工作台.png` |
| AUTH-06 | 头部显示用户名「中圆主账号」+ 退出按钮 | `AUTH-06-头部用户信息.png` |
| AUTH-07 | 刷新 `/dashboard` 会话保持（隔离复测通过） | `SESSION-01-刷新后.png` |
| AUTH-08 | 点击「退出」→ `/user/logout` 返回 `00000`，本地会话清空，**旧 token 复用得 `S0202`（服务端已失效）** | `AUTH-08-退出后回登录页.png` |
| AUTH-09 | 退出后访问 `/customerMag` → 拦截回 `/login` | `AUTH-09-退出后访问受保护路由.png` |
| SESSION-04 | `/otherData?qdsToken=<有效token>` 打开时 token 不被破坏 | `SESSION-04-otherData带qdsToken.png` |
| SESSION-05 | **生产真实路径**：权限管理 → 选中岗位 → 「批量设置」→ `window.open` 弹出 `/otherData?qdsToken=...&checkId=Gx&otherDataId=...`，部门树 1 节点 / 员工 3 行 / 无接口错误，**主窗口会话完好** | `SESSION-05b-他人权限弹窗.png` |

### B. 导航与菜单（23/26）

- NAV-01：顶部菜单渲染 **7 个一级下拉 + 1 个直链**，与后端 `getTopMenuTree` 返回的 31 节点菜单树完全一致（`NAV-01-顶部菜单.png`）。
- NAV-02：**24 个叶子菜单逐个真实点击**，21 个路由跳转正确、面包屑与菜单高亮（`data-code`）一致：
  工作台 / 商标总库 / 基础配置 / 客户管理 / 申请人管理 / 收款账号管理 / 合同管理 / 订单管理 / 订单核款 / 成单明细 / 合作排名 / 策划方向 / 策划素材 / 提案管理 / 提案设计 / 商标注册 / 商标公证 / 商标转让 / 组织员工管理 / 岗位权限管理 / 用户管理。
- NAV-03：菜单高亮 `is-active` 与当前路由 `data-code` 100% 匹配，无错位。

### C. 路由遍历（23/34）

20 个菜单路由 + `/`（登录态重定向到 `/dashboard`）+ `/consRecEntry`（录入咨询记录，无参可正常渲染）+ `/wechat-grid-share?userIde=<AES加密id>`（免登录分享页正常渲染）均 **无 JS 异常、无接口错误**。

### D. 列表交互（11/18）

| 用例 | 页面 | 结果 |
|---|---|---|
| LIST-01 | 22 个列表页 | 全部正确渲染 `el-table`，空数据时显示「暂无信息/暂无数据」空态，无异常 |
| LIST-02 | 商标总库 / 客户管理 / 订单管理 / 商标注册 / 申请人管理 | 负向关键字搜索 → 0 行 + 空态；接口 `code=00000` |
| LIST-02 | 组织员工管理（员工搜索） | 「E2E不存在员工zzz99」→ 3 行变 0 行 + 空态；清空 → **恢复 3 行** |
| LIST-02c | 组织员工管理（组织树过滤） | 可见节点 1 → 0（不存在关键词）→ 1（清空）；正向「中圆知产」→ 1 |
| LIST-02 | 基础配置-所属标签 | 名称精确搜索命中 1 条（CRUD-03 复核） |
| LIST-04b | 客户管理 | 切换「每页条数」→ 触发 `saleCustomer/getSaleCustomerPageList`，`code=00000` |

### E. 弹窗与表单校验（7/7）

| 用例 | 弹窗 | 结果 |
|---|---|---|
| DLG-01 | 客户管理「新增客户」 | 打开/关闭正常，12 个表单字段渲染完整 |
| DLG-02 | 申请人管理「新增申请人」 | 打开/关闭正常，7 个字段 |
| DLG-03 | 收款账号「新增收款账号」 | 打开/关闭正常，12 个字段 |
| DLG-04 | 所属标签「添加标签」空提交 | 提示「标签名称不能为空」「商标类别不能为空」，弹窗保持打开，**未发出保存请求** |
| DLG-05 | 「新增客户」空提交 | 6 条必填提示（名称/开户银行/统一社会信用代码/银行卡号/地址/银行户号），**未误提交** |
| DLG-07 | 「新增收款账号」空提交 | 3 条必填提示，**未误提交** |
| DLG-06 | 「新增申请人」空提交 | 复核后确认**有**用户可见反馈：toast「请补充证照信息」，且未提交任何数据。首轮判定为「静默无响应」属测试脚本只统计了行内 `.el-form-item__error`、漏采 `.el-message` toast 所致，已更正（见 §10.4） |

### F. 增删改查（5/5）— 完整闭环，测试数据已回收

在 **基础配置 → 所属标签** 上执行了唯一具备删除接口的完整 CRUD 闭环（其余模块后端只有 add/update、无 delete，见 §4）：

| 步骤 | 操作 | 接口与返回 | 结果 |
|---|---|---|---|
| CRUD-01 | 新增标签 `E2E测试4672`，类别「01类 化学原料」，适用范围「E2E自动化测试数据，可安全删除」 | `baseLabel/saveBaseLabel` → `00000 成功`，toast「保存成功」 | ✅ 列表可查到，1 行 |
| CRUD-02 | 编辑改名为 `E2E改4672` | `saveBaseLabel` → `00000`，弹窗正确回填旧值 `E2E测试4672` | ✅ 新名称生效 |
| CRUD-03 | 按名称精确搜索 `E2E改4672` | `getBaseLabelList` → `00000` | ✅ 命中 1 条 |
| CRUD-04 | 删除（二次确认弹窗，**删除前校验行内容必须包含 `E2E改4672`，否则拒绝执行**） | `baseLabel/deleteById` → `00000 成功` | ✅ 记录消失 |
| CLEANUP | UI 复核：搜索「E2E」 | `getBaseLabelList` → 0 行，空态「暂无数据」 | ✅ **无测试数据残留** |

证据：`CRUD-01-填写新增表单.png`、`CRUD-02-编辑表单.png`、`CRUD-03-搜索结果.png`、`CRUD-04-删除确认弹窗.png`、`CLEANUP-02-搜索E2E标签无残留.png`

### G. 文件（1/2）

- **FILE-02 上传校验 PASS**：在「商标注册 → 批量导入」弹窗上传 `.txt` 文件 → 前端 `before-upload` 拦截并提示「上传模板只能是 xls,xlsx格式!」，**未发出任何上传/导入请求，未写入业务数据**（`FILE-02b-非法文件提示.png`）。

---

## 3. 失败项 / 缺陷清单

### 🔴 BUG-01（严重）点击顶部菜单「组织管理 → 他人权限」会把整个应用登出

**现象**：登录后直接访问 `/otherData`（或点击顶部菜单「他人权限」），当前标签页**以及同源的所有标签页**立即被登出并跳回 `/login`，此后所有页面接口全部返回 `S0202 token过期`。

**重现步骤**（100% 复现，SESSION-02 / SESSION-03 各独立复现一次）：
1. 打开 http://localhost:8080/login，用 `13924217618 / 123456` 登录 → 进入 `/dashboard`（此时 `localStorage.whTokenValue` 有值）。
2. 顶部菜单点击「组织管理」→「他人权限」（或直接地址栏访问 `http://localhost:8080/otherData`）。
3. 页面部门树为空，Network 中 `POST /warehouse/department/getDepartmentDataTree` 返回 `{"code":"S0202","msg":"token过期"}`。
4. 再访问 `/dashboard` 或任意页面 → 被重定向到 `/login`，`localStorage.whTokenValue` 已被清除，头部用户信息消失。

**证据**：
- 前端发出的请求头（Playwright `request` 事件抓取）：`token: undefined`、`qdsToken: undefined`
- 后端日志 `trademark-warehouse_pro/logs/log-warn.log`：
  ```
  2026-11-19 09:59:50.795 WARN AuthInterceptor.preHandle:51 -
  会话无效或已过期, uri:/warehouse/department/getDepartmentDataTree, token:undefined
  ```
- 截图：`SESSION-02-otherData访问后.png`、`SESSION-03-连续跳转后.png`、`ROUTE-otherData-他人权限.png`
- 连带影响：`/appletUserMag` 首次遍历时的 6 个错误（`getTopMenuTree` / `countUserByType` / `getBaseWarehouseList` 全部 `S0202`）都是本 BUG 的**级联结果**，不是该页面自身问题（会话恢复后复测仅剩 BUG-03）。

**根因**（`src/views/orgManage/permMgmt/otherData.vue:90`，`mounted()` 第一行）：
```js
base.localStorageSet("whTokenValue", this.$route.query.qdsToken);
```
该页面设计上只能由 `staffMgmt.vue` / `permMgmt.vue` 通过 `window.open(href)` 以**弹窗**方式打开，URL 里带 `?qdsToken=<有效token>`。但：
1. 这行代码**无条件**用 URL 参数覆盖 `localStorage.whTokenValue`；直接访问 / 点击菜单 / 收藏夹打开时 `this.$route.query.qdsToken === undefined`，于是把有效 token 覆盖成 `undefined`（`localStorageSet` 存入 `{"expire":...}`，`ldata` 被 `JSON.stringify` 丢弃）。
2. 之后 `base.localStorageGet("whTokenValue")` 返回 `undefined`，`utils/http/index.js` 的请求拦截器判断 `if (whTokenValue != "")` 成立（`undefined != ""`），于是把字符串 `"undefined"` 塞进 `token` / `qdsToken` 请求头 → 后端查不到会话 → `S0202`。
3. `router/index.js` 的全局守卫检测到会话失效后执行 `initLoginInfo()`（清 `localStorage` + cookie），并调用 `window.parent.postMessage("logout","*")`；**独立部署时 `window.parent === window`**，`main.js` 里注册的 message 监听器收到自己发的 "logout" 再次清空登录态 → 跳 `/login`。
4. `localStorage` 同源共享 → **所有标签页同时掉线**。
5. 后端菜单树里确实存在这个入口（`org_other_data | 他人权限 | /otherData`），所以用户从顶部菜单点一下就会中招。
6. 附带问题：即使带上 `qdsToken`，`/otherData` 还需要 `agencyId`（否则 `getDepartmentDataTree` 返回 `A0004 {"agencyId":"agencyId不能为空"}`，见 SESSION-04），菜单直连永远无法满足。

**修复建议**（按优先级）：
1. `otherData.vue:90` 改为有条件写入：
   ```js
   const qdsToken = this.$route.query.qdsToken
   if (qdsToken && qdsToken !== 'undefined' && qdsToken !== 'null') {
     base.localStorageSet('whTokenValue', qdsToken)
   }
   ```
2. 该页是弹窗专用页：把它从后端菜单树 `t_menu` 中移除（或设 `fleaf/fhref` 不可导航），并在路由 `meta` 加 `requiresPopupParams`，缺参数时显示「请从权限管理页打开」而不是继续请求。
3. `utils/http/index.js` 请求拦截器收紧判空：`if (whTokenValue) { ... }`，避免把 `undefined/null` 当 token 发出。
4. `router/index.js` 中 `window.parent.postMessage("logout","*")` 应先判断 `window.self !== window.top`，否则独立部署时会「自己登出自己」。

---

### 🟠 BUG-02（高）数据统计 → 成单统计 `/singleOrderSta` 页面 JS 崩溃

**现象**：进入页面即抛未捕获异常并弹出 webpack 错误浮层，统计维度级联框无初始值，表格恒为「暂无数据」，统计接口不发起。

**重现步骤**：登录 → 顶部菜单「数据统计」→「成单统计」（3 次独立复现：菜单点击、直接访问、会话正常复测）。

**证据**：
- `pageerror`：`TypeError: Cannot read properties of undefined (reading 'departmentId')`
- webpack 浮层堆栈定位到 `./src/views/dataStatistics/singleOrderSta.vue?vue&type=script&lang=js:121:56`
- 截图：`ROUTE-singleOrderSta-成单统计.png`、`ROUTE-singleOrderSta-retest-成单统计复测.png`

**根因**（`src/views/dataStatistics/singleOrderSta.vue:234`，`getsalesmanListPro()`）：
```js
if (this.warehouseLoginInfoOffice.roleCode == 1) {
  ...
  this.statisticalDimension = 'department'
} else {
  ...
  this.statisticalDimension = ['staff', arr[0].departmentId]   // ← arr 为空即崩溃
}
```
两个叠加原因：
1. `arr`（`getDataPermissionUserList` 返回的 `userDtoList`）为空数组时，`arr[0]` 为 `undefined`，取 `.departmentId` 直接抛异常，且**无 try/catch、无空值保护**。
2. 本地账密登录链路（`utils/session.js` 的 `saveLocalSession`）只写入 `token/userIde/name/phone`，**从不写 `roleCode`**，因此 `warehouseLoginInfoOffice.roleCode` 恒为 `undefined`，永远走脆弱的 `else` 分支——管理员账号也无法走 `roleCode == 1` 的安全分支。

**修复建议**：
1. 空值保护：`this.statisticalDimension = arr.length ? ['staff', arr[0].departmentId] : 'staff'`。
2. 补齐登录态字段：`saveLocalSession` 保存 `roleCode`（或改从 `getUserRoleData` 返回的角色信息读取），不要依赖主站 UAA 注入的遗留字段。
3. 顺带修 `router/index.js`：`getUserRoleData` 那段代码位于 `next()` **之后**，属于「已放行后才提交权限」的死代码/竞态写法，建议重排为「先取菜单+权限，再 `next()`」，并消除一次导航中多次调用 `next()`。

---

### 🟠 BUG-03（高）组织管理 → 用户管理 `/appletUserMag` 后端 NPE + 前端崩溃

**现象**：页面顶部用户类型统计不显示，表格「暂无数据」，抛未捕获异常并弹 webpack 浮层。

**重现步骤**：登录 → 「组织管理」→「用户管理」（会话正常时稳定复现，2 次）。

**证据**：
- 接口：`POST /warehouse/appletUser/countUserByType` → `{"code":"A0001","msg":"系统遇到一点小障碍，请稍后重试"}`
- 后端日志 `log-error.log:1154`：
  ```
  ERROR LogAspect.logThrowing:80 - 【异常信息】:AppletUserApi#countUserByType
  uri:/warehouse/appletUser/countUserByType, java.lang.NullPointerException
    at AppletUserDomain.lambda$countUserByType$3(AppletUserDomain.java:195)
  ```
- 前端 `pageerror`：`TypeError: data.forEach is not a function`
- 截图：`P-appletUserMag-用户管理（会话正常复测）.png`

**根因**：
- 后端 `AppletUserDomain.java:195`：
  ```java
  tempList.stream().filter(item -> item.getAppletType().equals(dto.getAppletType())).findFirst();
  ```
  而 `UserMapper.xml:151-154` 的 SQL 是 `select fapplet_type as appletType, count(fid) from t_user where fdel_flag=0 GROUP BY fapplet_type`；库中存在 `fapplet_type` 为 **NULL** 的用户行 → `item.getAppletType()` 为 null → `.equals()` NPE。
- 前端未做防御：接口返回 `A0001` 时 `res.data` 为 `null`，页面直接 `data.forEach(...)`。

**修复建议**：
1. 后端：`Objects.equals(item.getAppletType(), dto.getAppletType())`，或 SQL 加 `AND fapplet_type IS NOT NULL`（更彻底：给 `fapplet_type` 补默认值并回填历史数据）。
2. 前端：`const list = res.code === '00000' && Array.isArray(res.data) ? res.data : []`。
3. 全局：`utils/http/index.js` 的响应拦截器对 `code != 00000` 只弹 toast，仍 `Promise.resolve(response.data)`，导致每个调用点都要自己判空——建议统一在此处兜底 `data` 为 `null/[]`。

---

### 🟠 BUG-04（高）商标销售 → 商标咨询 `/consultMag`「今日待跟进」查询报系统错误

**现象**：进入商标咨询页，列表接口一次成功、一次失败；失败的那次弹「系统遇到一点小障碍，请稍后重试」，「今日待跟进」维度数据永远出不来。

**重现步骤**：登录 → 「商标销售」→「商标咨询」（稳定复现，3 次：菜单点击、直接访问、CONSULT-01 专项复核）。

**证据**：
- 同一次页面加载中 `POST /warehouse/consult/getConsultByAllPageList` 两次调用：`00000 成功` 与 `A0001` 各一次（CONSULT-01）
- 后端日志 `log-error.log:496`：
  ```
  DataIntegrityViolationException: ### Error querying database.
  Cause: java.sql.SQLIntegrityConstraintViolationException:
  Column 'ffollow_time2' in where clause is ambiguous
  ```
- 截图：`CONSULT-01-商标咨询列表报错.png`、`ROUTE-consultMag-商标咨询.png`

**根因**：`trademark-warehouse_pro/src/main/resources/mapping/ConsultMapper.xml:26`（`commonWhereClause` 片段）
```xml
<if test="param.todayFlow != null and param.todayFlow == 1">
    AND fpf.ffollow_time IS NOT NULL AND ffollow_time2 is null   <!-- ← 未加表别名 -->
</if>
```
`ffollow_time2` 未限定表别名，而当前库里有两个来源同名：
- 派生表 `fpf2`：`SELECT fbatch_no, MAX(ffollow_time) AS ffollow_time2 ...`（`ConsultMapper.xml:156`）
- **`t_consult` 表自身也有一个 `ffollow_time2` 列**——它是 `tools/gen_schema_missing.py` 从 mapper 反推建表时误生成的：`src/main/resources/sql/schema_missing.sql:205` 定义了 `ffollow_time2 varchar(255) COMMENT 'ollow_time2'`，同一段还生成了 `ffollow_time`、`ffollow_type`，甚至把 SQL 表别名当成列生成了 **`fpf2 varchar(255) COMMENT 'pf2'`（第 211 行）**。

因为 `consultMag.vue:1304` 默认 `todayFlow: 1`（今日待跟进），该分支在页面首屏就会被触发，属于**首屏必现**。

**修复建议**：
1. Mapper 修正为带别名：`AND fpf.ffollow_time IS NOT NULL AND fpf2.ffollow_time2 IS NULL`（无论本地/生产都应修，未限定列名本身就是隐患）。
2. 清理本地库脏列：`ALTER TABLE t_consult DROP COLUMN ffollow_time2, DROP COLUMN ffollow_time, DROP COLUMN ffollow_type, DROP COLUMN fpf2;` 并同步修正 `schema_missing.sql`。
3. 修 `tools/gen_schema_missing.py`：解析 mapper 时应排除派生表别名与 `AS` 计算列（`fpf2`、`ffollow_time2` 这类明显是 SQL 别名而非实体字段）。
4. 建议给 mapper 加一条「严格分组/SQL 回归」测试（后端已有此类测试框架），把 `todayFlow=1` 分支纳入。

---

### 🟡 BUG-05（中）没有 404 兜底路由，未知路径渲染空白外壳

**重现步骤**：登录后访问 `http://localhost:8080/route-not-exist-e2e`。
**现象**：HTTP 200，`document.title` 回落为「商标仓库」，正文仅 54 字符，页面上只剩头部和「退出」按钮，既不重定向也无「页面不存在」提示。
**证据**：`P-route-not-exist-e2e-未定义路由.png`；`src/router/index.js` 的 `routes` 数组无 `{ path: '*' }` 兜底项。
**修复建议**：新增 `{ path: '*', redirect: '/dashboard' }` 或独立 404 页面；同时对未匹配路由上报一次埋点，便于发现死链。

---

### 🟡 BUG-06（中）详情页缺少必要参数时抛未捕获异常（无友好降级）

| 路由 | 现象 | 证据 |
|---|---|---|
| `/trademarkDetails`（无 `brandId`） | `pageerror: Cannot read properties of undefined (reading 'idStr')` + webpack 浮层；接口 `getWarehouseByRegNoAndIntCls` 返回 `A0004 {"regNo":"注册号不能为空"}` | `P-trademarkDetails-商标详情（无 brandId）.png` |
| `/nineGridShare`（无参数） | `pageerror: SyntaxError: Unexpected end of JSON input at JSON.parse` + webpack 浮层 | `P-nineGridShare-九宫格分享（无参数）.png` |

对比：`/consultDetail`、`/contractGenerate`、`/contractPreview`、`/orderMagDetail` 在缺参数时**只返回 `A0004` 参数校验提示、不抛 JS 异常**，降级方式正确——说明上面两个页面是个别遗漏。

**修复建议**：
1. `trademarkDetails`：读取路由参数后先判空（`if (!brandId && !regNo) { 提示并返回 }`），再访问 `res.data.idStr`。
2. `nineGridShare`：`JSON.parse` 包 try/catch，或改用项目已有的 `base.isJsonObj()` 先判断。
3. 建议加一层全局兜底：`Vue.config.errorHandler` 统一上报 + 友好提示，避免 dev 浮层/生产白屏。

---

### ~~🔵 BUG-07（低）申请人管理「新增申请人」未选择性质时点「保存」静默无响应~~ — ❌ 误报，已撤回

> **更正（2026-11-19）**：本条为**测试脚本误报**，不是应用缺陷，未做任何代码改动。
> 复核证据：① 单元测试 `tests/unit/applicant-window-save.spec.js` 挂载真实组件点击「保存」，捕获到 `$message.warning('请补充证照信息')`；
> ② 真实浏览器复跑（`/tmp/e2e/s10_dlg06_recheck.py`）输出 `TOASTS: ['请补充证照信息']`、`SUBMITTED_APIS: []`、`VERDICT: 有用户可见反馈`。
> 误报原因：s9 脚本只统计了行内 `.el-form-item__error`，未采集 `.el-message` toast；而该表单的拦截走的是「证照信息不全」toast 分支，不是字段级校验。
> 附带结论：`accountType` 默认值为 `'1'`（单选按钮组），下文推测的「未选性质导致两个 if 都不进」在实际 UI 中不可达。原文保留仅供追溯：

**重现步骤**：登录 → 申请人管理 → 「新增」→ 不填任何字段（含未选「申请人性质」）→ 点「保存」。
**现象**：**无任何校验提示、无 toast、无请求发出**，弹窗保持打开，用户完全不知道发生了什么（对比：新增客户会提示 6 条必填、新增收款账号提示 3 条）。
**证据**：DLG-06，`校验提示(0)=[] 弹窗仍打开=True 是否误提交=[]`；`DLG-06-申请人管理「新增申请人」空表单校验.png`
**根因**：`src/views/trademarkSales/applicantMag/applicantWindow.vue:516`
```js
save() {
  if (this.accountType == '1') { ... }   // 企业
  if (this.accountType == '2') { ... }   // 个人
  // accountType 为空 → 两个分支都不进，函数静默结束
}
```
**修复建议**：补 `else { this.$message.warning('请先选择申请人性质') }`，或把「性质」做成带 `required` 规则的表单项，让 `validate()` 统一拦截。

---

## 4. 阻塞项（8 项，均为环境/测试数据缺失，非代码缺陷）

| # | 阻塞项 | 具体原因（已核实，未做猜测） | 解除条件 |
|---|---|---|---|
| B1 | **分页翻页**（商标总库/客户管理/订单管理/商标注册/申请人管理/所属标签 6 页 + 组织员工管理无分页组件） | 分页文案均为「共 0 条」，`btn-next` 处于 `disabled`，物理上无法翻页 | 本地库补 ≥21 条业务数据（`t_consult`/`t_sale_customer`/`t_order` 等） |
| B2 | **导入模板下载**（FILE-01） | `POST /warehouse/importTemplate/getImportTemplate`（importType=1..5）返回 `code=00000` 但 `{"importDesc":null,"importType":0,"importUrl":null}` → 前端 `downloadTemplateUrl` 为空字符串，`<a href="">` 点击不产生下载 | 给 `t_import_template` 补 5 类模板种子数据（1 策划方向 / 2 商标设计 / 3 商标注册 / 4 商标公证 / 5 商标转让） |
| B3 | **正向关键字搜索**（商标总库/客户管理/订单管理/商标注册/申请人管理） | 列表 0 行，取不到真实关键字来验证「命中」分支（负向搜索已验证通过） | 同 B1 |
| B4 | **详情页业务流程**（商标详情/咨询详情/生成合同/合同预览/订单详情/九宫格分享） | 缺真实业务主键：`brandId`、`consultId/batchNo`、`contractNo`、`orderNo`、九宫格 scene。当前只能验证到参数校验分支（`A0004`） | 造一批可引用的商标/咨询/合同/订单测试数据 |
| B5 | **合法文件上传 / 批量导入**（xls、xlsx） | 批量导入会向 `t_brand_register` 等业务表**写入真实数据**，且本地无对应模板（见 B2）。按「不污染真实数据」原则**主动不执行**；已用 `.txt` 非法文件验证前端拦截分支（FILE-02 PASS） | 提供隔离测试库 + 标准模板文件后再跑 |
| B6 | **图片上传（`singleUpload` → 阿里云 OSS `zy-file2026`）** | 组件仅在 `/nineGridShare` 使用，且依赖九宫格分享上下文（B4）；上传会向生产 OSS 桶写入对象，属外部副作用 | 配置测试桶/测试前缀后再跑 |
| B7 | **客户/申请人/收款账号 的新增提交** | 后端只有 `addSaleCustomer`/`addSaleApplicant`/`addReceivingAccount` 与对应 `update*`，**没有 delete 接口**（`docs/接口原始路径对照.md` 亦记录 `updateSaleCustomer` 后端尚未实现）。一旦提交就无法回收，会留下永久测试脏数据 → 只验证到「弹窗打开/字段渲染/必填校验/取消关闭」 | 后端补删除接口，或提供可回收的测试租户 |
| B8 | **字典类下拉与 ES 相关能力** | 后端 `docs/本地启动.md` 明确：`CONSULT_PROPERTY`/`CONSULT_SOURCE`/`CONSULT_IDEA`/`CONSULT_STAGE` 四类字典本地无数据、待业务补录；ES 相关接口本地按不可用处理；另有 17 个接口后端无 controller（`updateSaleCustomer`、`savePayOrderFile`、`saveTmSourceOrder`、`user/findUserById`、`account/queryCompanyByKeyword`、`upload/upload`、`common/queryRegionsMills` 等） | 补录字典 / 后端补齐 controller |

> 补充说明（测试自身修正记录，供复核）：首轮 s2/s3 中 12 个 LIST 用例与 4 个 DLG 用例显示 `页面按钮=['登录']`、`输入框=['手机号','密码']`，这是 **BUG-01 触发登出后的级联结果**，不是这些页面的问题；已在 s4/s6 加入 `ensure_login()` 会话守护后全部重跑并取得有效结论。同理，首轮「组织员工管理搜索 FAIL」「所属标签正向搜索 WARN」是选择器/关键字取值不当（前者选到了左侧组织树过滤框，后者取到了「商标类别」列文本），已用 LIST-02b/02c/CRUD-03 修正复测为 PASS。

---

## 5. 控制台错误（console.error / pageerror）

**`console.error`：0 条**（9 个套件、105 个用例全程监听，未出现任何 `console.error`）。

**`pageerror`（未捕获 JS 异常）：4 类，共 6 次**

| # | 异常 | 触发页面 | 次数 | 归属缺陷 |
|---|---|---|---|---|
| 1 | `TypeError: Cannot read properties of undefined (reading 'departmentId')` | `/singleOrderSta` 成单统计 | 3 | **BUG-02** |
| 2 | `TypeError: data.forEach is not a function` | `/appletUserMag` 用户管理 | 1(+1 复测) | **BUG-03**（前端侧） |
| 3 | `TypeError: Cannot read properties of undefined (reading 'records')` | `/appletUserMag` 用户管理 | 1 | **BUG-03**（接口 `A0001` → `data=null` 的连带崩溃） |
| 4 | `SyntaxError: "undefined" is not valid JSON` | `/appletUserMag`（会话被破坏时） | 1 | **BUG-01** 级联 |
| 5 | `TypeError: Cannot read properties of undefined (reading 'idStr')` | `/trademarkDetails` 无 `brandId` | 1 | **BUG-06** |
| 6 | `SyntaxError: Unexpected end of JSON input`（`JSON.parse`） | `/nineGridShare` 无参数 | 1 | **BUG-06** |

> 另：webpack-dev-server 运行时错误浮层共出现 5 次（`#webpack-dev-server-client-overlay`），均由上述异常触发。**该浮层会覆盖整个视口并拦截所有指针事件**，测试中已实现「读取浮层文本 → 移除浮层 → 继续操作」的处理逻辑，否则会误判为「元素点不动」。生产构建无此浮层，但异常本身依然存在。

---

## 6. 网络错误

**HTTP 4xx/5xx：0 条；`requestfailed`：0 条。**

原因：后端所有异常都走 `GlobalExceptionConfig` 统一包装成 **HTTP 200 + 业务码**。因此**只监控 HTTP 状态码的 E2E 方案会 100% 漏掉本次发现的全部接口故障**——必须断言响应体 `code`。

**业务错误码（HTTP 200 且 `code != 00000`）：7 类**

| 接口 | 业务码 | 消息 | 判定 |
|---|---|---|---|
| `consult/getConsultByAllPageList` | `A0001` | 系统遇到一点小障碍，请稍后重试 | ❌ **BUG-04**（SQL 列歧义） |
| `appletUser/countUserByType` | `A0001` | 同上 | ❌ **BUG-03**（后端 NPE） |
| `department/getDepartmentDataTree` | `S0202` | token过期 | ❌ **BUG-01**（前端发出 `token: undefined`） |
| `menu/getTopMenuTree` | `S0202` | token过期 | ❌ **BUG-01** 级联 |
| `appletUser/countUserByType` | `S0202` | token过期 | ❌ **BUG-01** 级联 |
| `baseWarehouse/getBaseWarehouseList` | `S0202` | token过期 | ❌ **BUG-01** 级联 |
| `share/wxGrid` | `A0004` | `{"userIde":"用户id不能为空"}` | ⛔ 无 `userIde` 直接访问时的**预期**参数校验（带 `userIde` 后 PASS） |
| `getWarehouseByRegNoAndIntCls` / `consult/getConsultById` / `contract/queryContractInfo` / `contract/generateContract` / `order/getOrderDetail` / `department/getDepartmentDataTree` | `A0004` | 各类「xx不能为空」 | ⛔ 详情页缺业务主键时的**预期**参数校验（阻塞项 B4） |

**外部域名请求**：`files.quandashi.com`（头像/图片 CDN）等在监听中单列为 external noise，未计入错误统计。

---

## 7. 未覆盖功能

| 分类 | 未覆盖内容 | 原因 |
|---|---|---|
| 商标总库 | 批量导出、批量操作、商标详情跳转、九宫格生成、二维码、商标标签编辑 | 无业务数据（B1/B4）；导出会触发异步任务与 OSS 写入 |
| 商标销售 | 录入咨询记录提交、咨询详情跟进/反馈、生成合同完整链路、合同预览与重新生成、订单核款审批、订单详情操作、收款账号「复制/启用停用/修改余额」 | 无业务数据；核款/合同属**不可逆业务动作**，未授权不执行 |
| 商标策划/设计 | 策划方向、策划素材、提案管理、提案设计的批量导入/批量导出、图片上传、提案设计弹窗内 4 类图片下载 | B2/B5/B6 |
| 组织管理 | 添加员工、移动员工、删除员工、添加/编辑/删除岗位、权限矩阵勾选与「保存设置」、他人权限弹窗内勾选保存 | 会**修改真实组织与权限配置**（`t_user`/`t_role`/`t_user_menu`/`t_user_data_permission`），按要求不执行 |
| 数据统计 | 成单统计维度切换与图表、成单明细导出、合作排名筛选 | BUG-02 阻断；且无数据 |
| 基础配置 | 商标属性（`baseAttr`）新增/显隐、子库属性（`baseWarehouse`）新增/删除 | 仅「所属标签」具备完整闭环并被选中执行；其余会改动全局配置项，避免影响其它页面 |
| 集成场景 | 主站 iframe 内嵌（`window.parent.postMessage` 链路）、`?qdsToken=&satoken=&agencyId=` 主站注入登录态、微信小程序 web-view、Electron 客户端（`fromPath=qdsClient`） | 需要主站/小程序环境 |
| 非功能 | 多标签页并发、权限矩阵（非管理员账号越权）、大数据量分页与性能、响应式/多分辨率、浏览器兼容（Firefox/WebKit）、无障碍 | 本轮聚焦功能正确性 |
| 移动端 | `vant` 组件相关页面 | 当前路由未暴露移动端入口 |

---

## 8. 建议补充的 Playwright Test 用例

现状：仓库 `tests/unit/` 只有 11 个 jest 单元测试（`login-page`、`login-session`、`login-identity`、`login-api`、`header-user`、`welcome-menu`、`api-prefix`、`dev-proxy`、`no-legacy-prefix`、`agency-default`、`menu-identity-params`），**没有任何 E2E 回归**。本次 7 个缺陷中有 5 个（BUG-01/02/03/04/06）都能被一条简单的 E2E 断言挡住。

### 8.1 安装与配置

```bash
npm i -D @playwright/test
npx playwright install chromium
```

`playwright.config.ts`：

```ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,          // 共享同一个后端库，串行更稳
  workers: 1,
  reporter: [['html', { outputFolder: 'test-reports/playwright-html' }], ['list']],
  use: {
    baseURL: 'http://localhost:8080',
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
  ],
  webServer: {
    command: 'npm run serve',
    url: 'http://localhost:8080',
    reuseExistingServer: true,   // 复用已启动的 dev server
    timeout: 180_000,
  },
})
```

### 8.2 全局登录 setup（复用会话，避免每个用例重登）

`e2e/auth.setup.ts`：

```ts
import { test as setup, expect } from '@playwright/test'

setup('login and persist storage state', async ({ page }) => {
  await page.goto('/login')
  await page.fill('input[name="phone"]', process.env.E2E_PHONE ?? '13924217618')
  await page.fill('input[name="password"]', process.env.E2E_PASSWORD ?? '123456')
  await page.click('button.login-submit')
  await page.waitForURL('**/dashboard')
  await expect(page.locator('.nav-right-user .username')).not.toBeEmpty()
  await page.context().storageState({ path: 'e2e/.auth/user.json' })
})
```

### 8.3 关键 fixture：断言业务码 + 捕获 JS 异常（本项目必须）

`e2e/fixtures.ts`——因为后端**永远返回 HTTP 200**，只看状态码的断言会全部漏报：

```ts
import { test as base, expect, Page } from '@playwright/test'

export type ApiError = { url: string; code: string; msg: string }

export const test = base.extend<{ errors: string[]; apiErrors: ApiError[] }>({
  errors: async ({ page }, use) => {
    const errors: string[] = []
    page.on('pageerror', e => errors.push(`pageerror: ${e.message}`))
    page.on('console', m => m.type() === 'error' && errors.push(`console: ${m.text()}`))
    await use(errors)
  },
  apiErrors: async ({ page }, use) => {
    const apiErrors: ApiError[] = []
    page.on('response', async r => {
      if (!r.url().includes('/warehouse/')) return
      try {
        const b = await r.json()
        if (b && b.code && b.code !== '00000') {
          apiErrors.push({ url: r.url().split('/warehouse/')[1], code: b.code, msg: b.msg })
        }
      } catch { /* 非 JSON 响应忽略 */ }
    })
    await use(apiErrors)
  },
})

/** dev server 的运行时错误浮层会拦截所有点击，需在每次导航后清掉 */
export async function settle(page: Page, path: string) {
  await page.goto(path)
  await page.waitForLoadState('networkidle').catch(() => {})
  await page.evaluate(() => document.getElementById('webpack-dev-server-client-overlay')?.remove())
  await page.waitForTimeout(300)
}

/** 会话守护：一旦掉线（例如踩到 BUG-01）立刻失败并给出明确原因，而不是后续用例连环误报 */
export async function expectLoggedIn(page: Page) {
  await expect(page).not.toHaveURL(/\/login/)
  await expect(page.locator('button.logout-btn')).toBeVisible()
}

export { expect }
```

### 8.4 缺陷回归用例（优先级最高，建议全部落地）

`e2e/regressions.spec.ts`：

```ts
import { test, expect, settle, expectLoggedIn, ApiError } from './fixtures'

test.use({ storageState: 'e2e/.auth/user.json' })

// BUG-01：直接访问 /otherData 不得破坏会话（当前会 FAIL，修复后转绿）
test('BUG-01 /otherData 直接访问不应登出全站', async ({ page, errors, apiErrors }) => {
  await settle(page, '/dashboard')
  const tokenBefore = await page.evaluate(
    () => JSON.parse(localStorage.getItem('whTokenValue')!)?.ldata)

  await settle(page, '/otherData')            // 模拟点击顶部菜单「他人权限」
  await settle(page, '/dashboard')

  await expectLoggedIn(page)                  // 仍在登录态
  const tokenAfter = await page.evaluate(
    () => JSON.parse(localStorage.getItem('whTokenValue')!)?.ldata)
  expect(tokenAfter, 'whTokenValue 不应被 undefined 覆盖').toBe(tokenBefore)
  expect(apiErrors.filter(e => e.code === 'S0202')).toEqual([])
  expect(errors).toEqual([])
})

// BUG-02：成单统计不得抛未捕获异常
test('BUG-02 /singleOrderSta 不应抛 departmentId 异常', async ({ page, errors }) => {
  await settle(page, '/singleOrderSta')
  await expect(page.locator('.platformText')).toHaveText('成单统计')
  expect(errors.filter(e => /departmentId/.test(e))).toEqual([])
})

// BUG-03：用户管理统计接口必须 00000，前端不得崩溃
test('BUG-03 /appletUserMag 统计接口正常且无 JS 崩溃', async ({ page, errors, apiErrors }) => {
  await settle(page, '/appletUserMag')
  expect(apiErrors.filter(e => e.url.includes('countUserByType')),
    'countUserByType 不应返回 A0001（后端 NPE）').toEqual([])
  expect(errors.filter(e => /forEach|records/.test(e))).toEqual([])
})

// BUG-04：商标咨询「今日待跟进」默认视图必须能查到数据
test('BUG-04 /consultMag 首屏 todayFlow=1 查询不应报 A0001', async ({ page, apiErrors }) => {
  const resp = page.waitForResponse(r =>
    r.url().includes('/warehouse/consult/getConsultByAllPageList'))
  await settle(page, '/consultMag')
  const body = await (await resp).json()
  expect(body.code, `SQL 列 ffollow_time2 歧义: ${body.msg}`).toBe('00000')
  expect(apiErrors.filter(e => e.url.includes('getConsultByAllPageList'))).toEqual([])
})

// BUG-05：未知路由应有兜底
test('BUG-05 未定义路由应重定向或显示 404', async ({ page }) => {
  await settle(page, '/route-not-exist-e2e')
  const isRedirected = /\/(dashboard|login)/.test(page.url())
  const has404 = await page.getByText(/页面不存在|404/).isVisible().catch(() => false)
  expect(isRedirected || has404).toBeTruthy()
})

// BUG-06：详情页缺参数应优雅降级
for (const path of ['/trademarkDetails', '/nineGridShare']) {
  test(`BUG-06 ${path} 缺参数不应抛未捕获异常`, async ({ page, errors }) => {
    await settle(page, path)
    expect(errors, `${path} 存在未捕获 JS 异常`).toEqual([])
  })
}

// BUG-07：新增申请人空表单必须有反馈
test('BUG-07 新增申请人空表单保存应给出提示', async ({ page }) => {
  await settle(page, '/applicantMag')
  await page.getByRole('button', { name: '新增' }).click()
  await page.locator('.el-dialog__wrapper:visible').getByRole('button', { name: '保存' }).click()
  await expect(page.locator('.el-message, .el-form-item__error').first())
    .toBeVisible({ timeout: 3000 })
})
```

### 8.5 菜单/路由全量冒烟（数据驱动，防死链与白屏）

`e2e/routes.spec.ts`——菜单树直接取后端真实数据，避免硬编码失效：

```ts
import { test, expect, settle } from './fixtures'
test.use({ storageState: 'e2e/.auth/user.json' })

const MENU_ROUTES = [
  '/dashboard', '/trademarkWarehouse', '/basicSetting', '/consultMag', '/customerMag',
  '/applicantMag', '/receiveAccountMag', '/contractMag', '/orderMag', '/orderApprovalMag',
  '/singleOrderSta', '/orderDetails', '/collaborRank', '/planningDirection',
  '/planningMaterials', '/proposalManagement', '/designManage', '/trademarkRegistration',
  '/trademarkNotarization', '/trademarkTransfer', '/staffManagement', '/positionManagement',
  '/appletUserMag',
]

for (const path of MENU_ROUTES) {
  test(`路由冒烟 ${path}`, async ({ page, errors, apiErrors }) => {
    await settle(page, path)
    await expect(page.locator('.platformText')).not.toBeEmpty()      // 面包屑已渲染
    expect(page.locator('#webpack-dev-server-client-overlay').length ?? 0, 'dev 错误浮层出现').toBe(0)
    expect(errors, `${path} 存在未捕获异常`).toEqual([])
    expect(apiErrors.filter(e => !['A0004'].includes(e.code)), `${path} 接口业务错误`).toEqual([])
  })
}

test('菜单树与前端路由表一致（防死链）', async ({ page, request }) => {
  await settle(page, '/dashboard')
  const token = await page.evaluate(() => JSON.parse(localStorage.getItem('whTokenValue')!)?.ldata)
  const uid = await page.evaluate(() => {
    const raw = localStorage.getItem('warehouseLoginInfoOffice_' + document.domain)!
    return JSON.parse(decodeURIComponent(raw)).userId
  })
  const res = await request.post('/warehouse/menu/getTopMenuTree', {
    headers: { token, 'Content-Type': 'application/json' },
    data: { userIde: uid, userIdStr: uid },
  })
  const { data } = await res.json()
  const hrefs: string[] = []
  const walk = (ns: any[]) => ns?.forEach(n => { n.href && hrefs.push(n.href); walk(n.children) })
  walk(data)
  // /otherData 是弹窗专用页，不应作为可导航菜单暴露（BUG-01 的入口）
  expect(hrefs, '菜单中存在只能弹窗打开的页面').not.toContain('/otherData')
  for (const h of hrefs) expect(MENU_ROUTES, `菜单 ${h} 未在冒烟清单中`).toContain(h)
})
```

### 8.6 认证与会话链路

`e2e/auth.spec.ts`：

```ts
import { test, expect } from './fixtures'

test('未登录访问受保护路由应重定向登录页', async ({ page }) => {
  await page.goto('/basicSetting')
  await expect(page).toHaveURL(/\/login/)
})

test('空表单/错误密码不得登录成功', async ({ page }) => {
  await page.goto('/login')
  await page.click('button.login-submit')
  await expect(page.locator('.el-form-item__error')).toHaveText(['请输入手机号', '请输入密码'])

  await page.fill('input[name="phone"]', '13924217618')
  await page.fill('input[name="password"]', 'wrong-password')
  await page.click('button.login-submit')
  await expect(page.locator('.login-error')).toBeVisible()
  await expect(page).toHaveURL(/\/login/)
})

test('刷新后会话保持', async ({ page }) => {
  test.use({ storageState: 'e2e/.auth/user.json' })
  await page.goto('/dashboard'); await page.reload(); await page.waitForLoadState('networkidle')
  await expect(page).toHaveURL(/\/dashboard/)
  await expect(page.locator('.nav-right-user .username')).not.toBeEmpty()
})

test('退出后 token 服务端失效且受保护路由被拦截', async ({ page, request }) => {
  test.use({ storageState: 'e2e/.auth/user.json' })
  await page.goto('/dashboard')
  const token = await page.evaluate(() => JSON.parse(localStorage.getItem('whTokenValue')!)?.ldata)
  await page.click('button.logout-btn')
  await expect(page).toHaveURL(/\/login/)
  const r = await request.post('/warehouse/menu/getTopMenuTree', {
    headers: { token, 'Content-Type': 'application/json' }, data: {} })
  expect((await r.json()).code).toBe('S0202')      // 旧 token 已失效
  await page.goto('/customerMag')
  await expect(page).toHaveURL(/\/login/)
})
```

### 8.7 CRUD 闭环（自带清理，绝不残留测试数据）

`e2e/crud-base-label.spec.ts`——沿用本次验证过的「所属标签」闭环（唯一具备删除接口的模块）：

```ts
import { test, expect, settle } from './fixtures'
test.use({ storageState: 'e2e/.auth/user.json' })

const NAME = `E2E测试${Date.now().toString().slice(-6)}`   // ≤15 字，maxlength 限制
const EDITED = `E2E改${NAME.slice(-6)}`

test.describe.serial('基础配置-所属标签 CRUD', () => {
  test.beforeAll(async ({ browser }) => { /* 可选：确保无同名残留 */ })

  test('新增', async ({ page }) => {
    await settle(page, '/basicSetting')
    await page.locator('.tradeMenu .el-menu-item', { hasText: '所属标签' }).click()
    await page.locator('button.tableAdd').click()
    const dlg = page.locator('.el-dialog__wrapper:visible')
    await expect(dlg.locator('.el-dialog__title')).toHaveText('添加标签')
    await dlg.locator('input[placeholder="请输入15字以内"]').fill(NAME)
    await dlg.locator('.dialogBrandType').click()
    await page.locator('.dropdownTen .el-select-dropdown__item').first().click()
    await dlg.locator('textarea').fill('E2E自动化测试数据，可安全删除')
    const resp = page.waitForResponse(r => r.url().includes('/baseLabel/saveBaseLabel'))
    await dlg.getByRole('button', { name: '确 认' }).click()
    expect((await (await resp).json()).code).toBe('00000')
    await expect(page.locator('.el-message--success')).toContainText('保存成功')
  })

  test('搜索命中 + 编辑改名', async ({ page }) => {
    await settle(page, '/basicSetting')
    await page.locator('.tradeMenu .el-menu-item', { hasText: '所属标签' }).click()
    const search = page.locator('input[placeholder*="标签名称"]')
    await search.fill(NAME); await search.press('Enter')
    const row = page.locator('.el-table__body-wrapper tbody tr', { hasText: NAME })
    await expect(row).toHaveCount(1)
    await row.locator('span', { hasText: '编辑' }).click()
    const dlg = page.locator('.el-dialog__wrapper:visible')
    await expect(dlg.locator('.el-dialog__title')).toHaveText('编辑标签')
    await expect(dlg.locator('input[placeholder="请输入15字以内"]')).toHaveValue(NAME) // 回填
    await dlg.locator('input[placeholder="请输入15字以内"]').fill(EDITED)
    await dlg.getByRole('button', { name: '确 认' }).click()
    await expect(page.locator('.el-message--success')).toContainText('保存成功')
  })

  test('删除并确认无残留（清理）', async ({ page }) => {
    await settle(page, '/basicSetting')
    await page.locator('.tradeMenu .el-menu-item', { hasText: '所属标签' }).click()
    const search = page.locator('input[placeholder*="标签名称"]')
    await search.fill(EDITED); await search.press('Enter')
    const row = page.locator('.el-table__body-wrapper tbody tr', { hasText: EDITED })
    await expect(row).toHaveCount(1)
    // 安全阀：只允许删除本次创建的 E2E 数据
    expect(await row.first.innerText()).toContain('E2E')
    await row.first.locator('img').last().click()
    const resp = page.waitForResponse(r => r.url().includes('/baseLabel/deleteById'))
    await page.locator('.el-dialog__wrapper:visible .btn', { hasText: '确 认' }).last().click()
    expect((await (await resp).json()).code).toBe('00000')
    await search.fill('E2E'); await search.press('Enter')
    await expect(page.locator('.el-table__body-wrapper tbody tr')).toHaveCount(0)
  })
})
```

### 8.8 列表交互通用用例（搜索/重置/分页，需先补测试数据）

```ts
const LIST_PAGES = [
  { path: '/customerMag',  search: '公司名称/地址/联系人等信息查询', api: 'getSaleCustomerPageList' },
  { path: '/applicantMag', search: '申请人名称/地址/联系人等信息查询', api: 'getSaleApplicantPage' },
  { path: '/orderMag',     search: '请输入商标名/申请号/申请人',      api: 'getOrderPageList' },
]

for (const p of LIST_PAGES) {
  test(`列表交互 ${p.path}`, async ({ page, apiErrors }) => {
    await settle(page, p.path)
    const box = page.locator(`input[placeholder="${p.search}"]`)
    // 负向搜索 → 空态
    await box.fill('E2E不存在关键词zzz99'); await box.press('Enter')
    await expect(page.locator('.el-table__empty-text')).toBeVisible()
    // 重置 → 恢复
    await box.fill(''); await box.press('Enter')
    const rows = await page.locator('.el-table__body-wrapper tbody tr').count()
    // 分页（需 ≥ pageSize+1 条数据，否则 skip）
    const next = page.locator('.el-pagination .btn-next')
    if (rows > 0 && !(await next.isDisabled())) {
      const resp = page.waitForResponse(r => r.url().includes(p.api))
      await next.click()
      expect((await (await resp).json()).code).toBe('00000')
      await expect(page.locator('.el-pager li.active')).toHaveText('2')
    } else test.info().annotations.push({ type: 'skipped', description: '数据不足一页，分页未验证' })
    expect(apiErrors).toEqual([])
  })
}
```

### 8.9 落地建议

| 优先级 | 用例集 | 理由 |
|---|---|---|
| P0 | 8.4 缺陷回归（7 条） | 直接锁死本次发现的 7 个缺陷，防止回归 |
| P0 | 8.3 fixture（业务码断言 + `settle`） | 本项目 HTTP 恒 200，缺了它会「全绿但全是错」 |
| P1 | 8.5 路由冒烟 + 菜单一致性 | 34 条路由一条用例一行，性价比最高；菜单一致性可提前发现 BUG-01 这类「弹窗页被当菜单暴露」 |
| P1 | 8.6 认证链路 | 登录/登出/token 失效是所有功能的前置 |
| P2 | 8.7 CRUD 闭环 | 已验证可行且自带清理；建议作为其它模块 CRUD 的模板 |
| P2 | 8.8 列表交互 | 需先补测试数据（阻塞项 B1/B3）；建议配合 seed 脚本 |
| P3 | 详情链路、上传下载、权限矩阵 | 需 B2/B4/B5/B7 解除阻塞后补齐 |

配套建议：加一个 `e2e/seed` 步骤（或后端提供 `POST /warehouse/test/seed`，仅本地 profile 生效）来准备 ≥21 条业务数据与导入模板，才能把 B1/B2/B3/B4 一次性解锁。CI 中把 `npx playwright test` 挂在 `gradlew :test` 之后，前端改动即可拿到真实浏览器回归。

---

## 9. 附录

### 9.1 测试脚本（Playwright Python，位于 `/tmp/e2e/`）

| 脚本 | 覆盖范围 |
|---|---|
| `common.py` | 公共框架：错误监听器 `Rec`（console/pageerror/4xx-5xx/requestfailed/业务码）、请求头抓取 `ReqTap`、登录、截图、表格信息提取、`overlay_state()`（读取并移除 webpack 错误浮层）、`ensure_login()` 会话守护 |
| `probe.py` | 只读探测：登录 + `getTopMenuTree` + `getUserRoleData`，导出 31 节点菜单树作为遍历依据 |
| `s1_auth_nav.py` | AUTH-01~08、NAV-01~03（24 个叶子菜单真实点击） |
| `s2_routes.py` | 34 条路由遍历 + 6 个列表页搜索/分页首轮 |
| `s3_session_dlg.py` | SESSION-01~03 会话稳定性隔离复测 + 弹窗首轮 |
| `s4_list_crud_file.py` | SESSION-04、列表搜索/分页（带会话守护）、DLG-01~03、**CRUD-01~04 全闭环**、FILE-01/02 |
| `s5_verify.py` | 接口直连探测、LIST-02b/04b、SESSION-05 弹窗流程、FILE-01b/02b 复核 |
| `s6_final.py` | LIST-02c 组织树过滤、SESSION-05b 生产弹窗路径、CLEANUP-02 UI 复核、CONSULT-01 专项复核 |
| `s7_param_routes.py` | 需参数路由在**有效登录态**下复测（11 条） |
| `s8_logout.py` | NAV-02b 用户管理菜单复测、AUTH-08 退出 + 旧 token 失效校验、AUTH-09 退出后拦截 |
| `s9_validation.py` | DLG-04~07 四个弹窗的空表单校验/禁用逻辑 |

结果 JSON：`/tmp/e2e/results/s1..s9*.json` + `FINAL.json`（含每条用例的完整错误快照）。

### 9.2 截图

`test-reports/screenshots/`，共 **129 张 / 6.2 MB**，命名规则 `<用例ID>-<场景>.png`。失败/告警场景均有对应截图，例如：
`SESSION-02-otherData访问后.png`、`SESSION-03-连续跳转后.png`、`ROUTE-singleOrderSta-成单统计.png`、`ROUTE-appletUserMag-用户管理.png`、`CONSULT-01-商标咨询列表报错.png`、`P-route-not-exist-e2e-未定义路由.png`、`P-trademarkDetails-商标详情（无 brandId）.png`、`P-nineGridShare-九宫格分享（无参数）.png`、`DLG-06-申请人管理「新增申请人」空表单校验.png`、`FILE-01b-批量导入弹窗.png`。

> 说明：`DLG-0*-无新增按钮.png`、`LIST-02-*-无搜索框.png`、`AUTH-08-异常.png` 等截图内容为**登录页**——它们正是 BUG-01 触发登出后的现场证据（页面按钮只剩「登录」），保留以便复核。

### 9.3 数据安全声明

- 全程仅使用测试账号 `13924217618`，仅创建带 `E2E测试` / `E2E改` 前缀的所属标签各 1 条。
- 删除操作前**强制校验目标行文本包含本次创建的标签名**，不匹配则拒绝执行（脚本内置安全阀）。
- 测试结束后通过 UI 搜索「E2E」复核：**0 条残留**（CLEANUP-02 PASS，`CLEANUP-02-搜索E2E标签无残留.png`）。
- 未执行任何删除真实数据、修改权限配置、提交订单/合同/核款等不可逆操作；批量导入仅用非法 `.txt` 验证拦截分支，未写入业务数据。
- 上传至 OSS 的操作未执行（阻塞项 B6）。

### 9.4 修复优先级建议

| 优先级 | 动作 |
|---|---|
| P0 | **BUG-01**：`otherData.vue:90` 加判空 + 从菜单树移除 `/otherData` + 拦截器 `if (whTokenValue)` + `postMessage` 前判断 `window.self !== window.top`。影响面最大（全站登出、多标签页连带） |
| P0 | **BUG-04**：`ConsultMapper.xml:26` 补表别名 `fpf2.ffollow_time2`，并清理 `t_consult` 脏列 + 修 `gen_schema_missing.py`。商标咨询是核心首屏 |
| P1 | **BUG-03**：`AppletUserDomain.java:195` 用 `Objects.equals` / SQL 过滤 NULL；前端补 `Array.isArray` 防御 |
| P1 | **BUG-02**：`singleOrderSta.vue:234` 空数组保护 + 登录态补 `roleCode` |
| P2 | **BUG-06**：`trademarkDetails` / `nineGridShare` 参数判空与 `JSON.parse` try/catch；建议加 `Vue.config.errorHandler` 全局兜底 |
| P2 | **BUG-05**：路由表补 `{ path: '*', redirect: '/dashboard' }` |
| P3 | **BUG-07**：`applicantWindow.vue:516` 补 `else` 分支提示 |
| P3 | 环境侧：补导入模板种子数据（B2）、业务测试数据（B1/B3/B4）、四类咨询字典（B8），以便解锁剩余 8 个阻塞项 |

---

## 10. 修复实施与验证（TDD 红-绿循环）

> 本节记录 2026-11-19 修复轮次。方法：严格 **RED → GREEN** 逐个垂直切片推进（一个 seam、一个失败测试、最小实现），不做「先写完所有测试再改代码」的水平切片。
> 每个切片先跑出**真实失败**，再写最小实现让它转绿。

### 10.1 修复总览

| 缺陷 | 测试 seam（公共接口） | 生产代码改动 | 新增测试 | 状态 |
|---|---|---|---|---|
| **BUG-01a** token 被 undefined 覆盖 | `@/utils/session` → 新增 `acceptTokenFromQuery()` / `readTokenValue()` / `isValidTokenValue()` | `otherData.vue:90` 改为有条件写入；移除随之失效的 `base` 导入 | `session-token-guard.spec.js`（4） | ✅ 已修复 + 浏览器验证 |
| **BUG-01b** 请求头发出 `token: undefined` | `@/utils/http/authHeaders` → 新增纯函数 `buildAuthHeaders()` | `utils/http/index.js` 拦截器把 `if (whTokenValue != "")` 换成 `Object.assign(headers, buildAuthHeaders(...))` | `http-auth-headers.spec.js`（4） | ✅ 已修复 + 浏览器验证 |
| **BUG-01c** 独立部署时自己给自己发 logout | `@/utils/hostBridge` → 新增 `isEmbeddedInHost()` / `notifyHostLogout()` | `router/index.js` 4 处 `window.parent.postMessage("logout","*")` → `notifyHostLogout()` | `host-bridge.spec.js`（4） | ✅ 已修复 + 浏览器验证 |
| **BUG-02** 成单统计 JS 崩溃 | `@/views/dataStatistics/statisticalDimension` → 新增纯函数 `resolveStatisticalDimension()` | `singleOrderSta.vue` 的 `getsalesmanListPro()` 改为调用纯函数（不再直接取 `arr[0].departmentId`） | `statistical-dimension.spec.js`（8） | ✅ 已修复 + 浏览器验证 |
| **BUG-03 前端侧** `data.forEach` 崩溃 | `@/utils/http/response` → 新增 `isOkResponse()` / `responseData()` | `appletUserMag.vue`、`trademarkDetails.vue` 改用 `responseData(res, 回退值)` 取值 | `http-response.spec.js`（7） | ✅ 已修复 + 浏览器验证 |
| **BUG-03 后端侧** `countUserByType` NPE | `AppletUserDomain.countUserByType()`（`UserMapper` 为边界，Mockito 打桩） | `AppletUserDomain.java:195` → `Objects.equals(item.getAppletType(), dto.getAppletType())` | `AppletUserCountByTypeTest.java`（3） | ✅ 已修复 + 单测转绿 + **后端重启后浏览器验证（见 §10.7）** |
| **BUG-04** SQL 列歧义 | `ConsultMapper` 真实 MySQL 集成测试（`@SpringBootTest`，沿用仓库既有 `StrictGroupByMapperIntegrationTest` 模式） | `ConsultMapper.xml:26` → `AND fpf.ffollow_time IS NOT NULL AND fpf2.ffollow_time2 is null` | `ConsultTodayFlowMapperIntegrationTest.java`（3，覆盖共用该片段的 3 个列表查询） | ✅ 已修复 + 集成测试转绿 + **后端重启后浏览器验证（见 §10.7）** |
| **BUG-05** 无 404 兜底 | `@/router`（沿用 `welcome-menu.spec.js` 既有 seam） | `router/index.js` 路由表末尾新增 `{ path: "*", redirect: "/dashboard" }` | `router-fallback.spec.js`（5） | ✅ 已修复 + 浏览器验证 |
| **BUG-06a** `JSON.parse` 崩溃 | `@/utils/js/safeJson` → 新增 `parseJsonSafely()` | `nineGridShare.vue:792` 改用 `parseJsonSafely(redisData.data, [])` | `safe-json.spec.js`（5） | ✅ 已修复 + 浏览器验证 |
| **BUG-06b** `res.data.idStr` 崩溃 | 同 `@/utils/http/response` | `trademarkDetails.vue` 取 `responseData(res, {})`，业务失败时复位 loading 并提前返回，不再继续下钻 3 个接口 | 同上（`http-response.spec.js`） | ✅ 已修复 + 浏览器验证 |
| ~~BUG-07~~ | 组件级（`@vue/test-utils` + mock `@/apis/*`） | **无改动**（确认为误报） | `applicant-window-save.spec.js`（3，作为行为固化回归） | ⚪ 误报已撤回，见 §10.4 |

**改动文件清单（本轮新增/修改，不含仓库既有的未提交重构改动）**

前端 `trademark-warehouse-web_pro`：
- 修改 8 个：`src/utils/session.js`、`src/utils/http/index.js`、`src/router/index.js`、`src/views/dataStatistics/singleOrderSta.vue`、`src/views/nineGridShare/nineGridShare.vue`、`src/views/orgManage/permMgmt/otherData.vue`、`src/views/orgManage/appletMag/appletUserMag.vue`、`src/views/trademarkWarehouse/trademarkDetails.vue`
- 新增 5 个模块：`src/utils/hostBridge.js`、`src/utils/js/safeJson.js`、`src/utils/http/authHeaders.js`、`src/utils/http/response.js`、`src/views/dataStatistics/statisticalDimension.js`
- 新增 8 个测试文件 / **40 个测试**

后端 `trademark-warehouse_pro`：
- 修改 2 个：`AppletUserDomain.java`（1 处表达式）、`mapping/ConsultMapper.xml`（1 行 SQL + 注释；该文件 diff 里的 `MAX()/ANY_VALUE()` 改动是仓库既有的 only_full_group_by 工作，**不是本轮改动**）
- 新增 2 个测试类 / **6 个测试**

### 10.2 红-绿循环证据（每个切片都先看到真实失败）

| 切片 | RED（修复前的真实失败输出） | GREEN |
|---|---|---|
| BUG-01a | `TypeError: (0 , _session.acceptTokenFromQuery) is not a function` → `Tests: 4 failed` | `Tests: 4 passed` |
| BUG-01b | `Test Suites: 1 failed`（模块不存在） | `Tests: 4 passed` |
| BUG-01c | `Test Suites: 1 failed`（模块不存在） | `Tests: 4 passed` |
| BUG-02 | `Test Suites: 1 failed`（模块不存在） | `Tests: 8 passed` |
| BUG-03 后端 | `AppletUserCountByTypeTest > toleratesNullAppletTypeRowsFromGroupBy() FAILED`<br>`Caused by: java.lang.NullPointerException`<br>`3 tests completed, 2 failed` / `BUILD FAILED` | `BUILD SUCCESSFUL` |
| BUG-04 | `todayFlowFilterOnAllListIsNotAmbiguous() FAILED`（+ Brand/Customer 两条）<br>`3 tests completed, 3 failed`；失败原因经日志核对为 `Column 'ffollow_time2' in where clause is ambiguous` | `BUILD SUCCESSFUL` |
| BUG-05 | `Expected: "/dashboard"` / `Received: "/route-not-exist-e2e"` → `Tests: 2 failed, 1 passed` | `Tests: 5 passed` |
| BUG-06a | `Test Suites: 1 failed`（模块不存在） | `Tests: 5 passed` |
| BUG-03/06b | `Test Suites: 1 failed`（模块不存在） | `Tests: 7 passed` |
| ~~BUG-07~~ | **首跑即通过** → 触发复核，确认为报告误报（见 §10.4） | 3 passed（作为行为固化） |

> 说明：BUG-05 的 RED 阶段还暴露了**测试替身本身的问题**——`@/store` 的 mock 缺少 `warehouseLoginInfoOffice`，而 `utils/http/index.js` 在**模块加载期**就读取 `store.state.userInfo.warehouseLoginInfoOffice.userId`，导致懒加载业务路由时抛 `TypeError`。已补全替身形状，并把断言改为 `router.resolve()`（不触发懒加载 chunk，聚焦路由表本身）。

### 10.3 验证结果

**① 前端单元测试**
```
Test Suites: 19 passed, 19 total      （修复前基线：11 passed）
Tests:       74 passed, 74 total      （修复前基线：34 passed）
```
**② ESLint**（13 个改动文件，`--ext .js,.vue`）：0 error / 0 warning，退出码 0。

**③ 后端全量测试**（JDK8，`sh ./gradlew :test`，含新增 6 个用例）：
```
> Task :test
BUILD SUCCESSFUL in 51s
```
其中 `ConsultTodayFlowMapperIntegrationTest` 是 `@SpringBootTest`，**直连本地真实 MySQL 执行修复后的 SQL**，等价于对 BUG-04 的端到端验证。

**④ 真实浏览器验证**（Playwright，`/tmp/e2e/s11_verify_fixes.py` + `s12_nav_regression.py`）

| 验证项 | 结果 | 关键证据 |
|---|---|---|
| FIX-BUG-01 菜单点击「他人权限」后不再登出 | ✅ PASS | token 未变=True；`token: undefined` 请求=**0**；S0202=**0**；回到 `/dashboard` 用户名「中圆主账号」仍在。接口错误由 `S0202 token过期` 降级为 `A0004 agencyId不能为空`（直连本就缺弹窗参数，属预期） |
| FIX-BUG-02 成单统计不再崩溃 | ✅ PASS | JS错误=[]，webpack 浮层=False（修复前必现 `departmentId` TypeError） |
| FIX-BUG-03 用户管理优雅降级 | ✅ PASS | JS错误=[]、浮层=False（修复前 `data.forEach is not a function` 整页崩）；后端重启后接口已转 `00000`，见 §10.7 |
| REG-BUG-03 用户管理 NPE（浏览器端到端） | ✅ PASS | 后端重启后 `countUserByType` → `00000`「成功」；角色统计 6 项渲染正常；表格 3 行；JS错误=[] |
| REG-BUG-04 商标咨询 SQL（浏览器端到端） | ✅ PASS | 首屏 2 次 `getConsultByAllPageList` 均 `00000`；`todayFlow=1` 搜索、按商标、按客户 3 个分支全部 `00000`，JS错误=[] |
| FIX-BUG-05 未定义路由兜底 | ✅ PASS | `/route-not-exist-e2e` → 实际落到 `/dashboard` |
| FIX-BUG-06 商标详情/九宫格缺参数 | ✅ PASS | 两页 JS错误均=[]、浮层=False（修复前分别抛 `idStr` TypeError 与 `Unexpected end of JSON input`） |
| FIX-REGRESSION 24 个菜单全量回归 | ✅ 24/24 | 路由全部正确=24；**logged_out_any=false**；**bad_token_any=false**；pageerror 总数=**0**（修复前有 2 个菜单带 JS 异常）；23/24 完全干净（唯一告警为 `otherData` 的预期 `A0004`） |
| FIX-REGRESSION 退出登录 | ✅ PASS | `/user/logout` → `00000`，token 清空，回到 `/login`（`hostBridge` 改动未影响登出链路） |

**后端重启后**（`s11` 第三次复跑 + `s12` 交叉验证）：24/24 菜单路由正确、24/24 PASS、`logged_out_any=false`、`bad_token_any=false`、pageerror=0。
仅剩 1 个非缺陷告警：

| 菜单 | 业务码 | 归因 |
|---|---|---|
| 他人权限 `org_other_data` | `A0004 agencyId不能为空` | **预期**：该页是弹窗专用页，菜单直连必然缺参数；已从「登出全站」降级为「参数校验提示」。建议从菜单树移除（见 §10.5 #2） |

### 10.4 BUG-07 误报更正（TDD 循环的直接收益）

按 TDD 写「空表单点保存必须有用户可见反馈」这条测试时，**首跑即通过**，与报告里「静默无响应」的结论矛盾。追查后确认是**报告的测试脚本有测量盲区**：

- `s9_validation.py` 只统计了行内 `.el-form-item__error`，**没有采集 `.el-message` toast**；
- 该表单的空表单拦截走的是 toast 分支（`attachmentList` 不满 → `$message.warning('请补充证照信息')`），不是字段级校验；
- 真实浏览器复跑（`s10_dlg06_recheck.py`）输出：`TOASTS: ['请补充证照信息']`、`FIELD_ERRORS: []`、`SUBMITTED_APIS: []`、`VERDICT: 有用户可见反馈`；
- 另外 `accountType` 默认值是 `'1'`（单选按钮组），报告推测的「未选性质 → 两个 if 都不进」在真实 UI 中**不可达**。

处置：**不改任何生产代码**，保留 `applicant-window-save.spec.js`（3 个用例：企业账号/个人账号两种性质都提示、且证照不全时绝不提交）作为行为固化回归。§3 的 BUG-07 已标注撤回，§1.1/§1.2/§2 的统计同步更正。

### 10.5 仍需人工处理（本轮未做，附原因）

| # | 事项 | 为什么没做 | 建议动作 |
|---|---|---|---|
| 1 | ~~重启后端进程~~ ✅ **已完成** | 已由 Alvin 重启（旧 PID 54239 → 新 PID 96248） | 回归结果见 §10.7，BUG-03/04 的 `A0001` 已全部消失 |
| 2 | 菜单树移除 `org_other_data`（`t_menu`） | 属于 DB 数据变更 + 产品决策，且前端修复已消除「登出全站」的严重后果 | `UPDATE t_menu SET fdel_flag=1 WHERE fcode='org_other_data'`（或把该菜单改成触发弹窗而非路由跳转）；同时 `seed_full_menu.sql` 里也应去掉，避免重建库后又出现 |
| 3 | 清理 `t_consult` 脏列（`ffollow_time`/`ffollow_time2`/`ffollow_type`/`fpf2`） | 需要 `ALTER TABLE` 动你的本地库，属破坏性操作 | mapper 已加别名，**不清理也不会再报错**；但建议清理并同步修 `schema_missing.sql` |
| 4 | 修 `tools/gen_schema_missing.py` | 超出「按报告修缺陷」范围，且改动生成器需要配套测试 | 让它跳过派生表别名与 `AS` 计算列（`fpf2`、`ffollow_time2` 这类明显不是实体字段），否则会持续污染新建库 |
| 5 | `singleOrderSta` 的 `roleCode` 依赖 | 后端 `UserLoginDto` 只返回 `userIde/name/phone/token`，补 `roleCode` 是接口契约变更 | 若产品上需要区分管理员维度，建议在 `UserLoginDto` 增加 `roleCode` 并由 `saveLocalSession` 落盘；当前纯函数已能安全兜底 |
| 6 | 8 个阻塞项（分页/正向搜索/详情页链路/导入模板/上传等） | 依赖测试数据与种子数据 | 见 §4 的解除条件；补数据后可直接跑 §8.8 的列表用例 |

### 10.6 复跑方式

```bash
# 前端单测（19 suites / 74 tests）
cd trademark-warehouse-web_pro && npx vue-cli-service test:unit

# 后端全量（含新增 6 个用例；BUG-04 的用例直连本地 MySQL）
cd trademark-warehouse_pro && JAVA_HOME=<jdk8> sh ./gradlew :test
# 只跑本轮新增的两个类
JAVA_HOME=<jdk8> sh ./gradlew :test --tests '*AppletUserCountByTypeTest*' --tests '*ConsultTodayFlowMapperIntegrationTest*'

# 真实浏览器回归（脚本在 /tmp/e2e/，需先 pip install playwright && playwright install chromium）
python /tmp/e2e/s11_verify_fixes.py                  # 6 个缺陷的浏览器级验证 + 24 菜单 + 退出回归
python /tmp/e2e/s12_nav_regression.py                # 24 个菜单全量回归（含会话/请求头断言，交叉验证）
python /tmp/e2e/s13_backend_restart_regression.py    # 后端重启后 BUG-03 / BUG-04 端到端回归
```

---

## 11. 后端重启后的缺陷回归（2026-11-19 第二轮）

> 前置：后端进程已由 Alvin 重启（旧 PID 54239 → 新 PID 96248，`bootRun`，端口 30600）。
> 本轮**全部通过真实浏览器操作**完成，脚本 `/tmp/e2e/s13_backend_restart_regression.py`，结果 `/tmp/e2e/results/s13_backend_restart.json`。

### 11.1 回归结果（5/5 PASS，0 FAIL）

| # | 检查项 | 结果 | 证据 |
|---|---|---|---|
| 1 | 用户管理 `countUserByType` 不再 NPE | ✅ PASS | 接口 `00000`「成功」；角色统计渲染 `全部(1)/一般访客(0)/定向合作(0)/专项合作(0)/战略合作(0)/内部人员(1)`；表格 3 行；JS 错误=0 |
| 2 | 商标咨询首屏（默认 `todayFlow=1` + 默认 `todayFlow=0` 两次查询） | ✅ PASS | 两次 `consult/getConsultByAllPageList` 均 `00000`；JS 错误=0 |
| 3 | 显式勾选「今日待跟进」+ 搜索 | ✅ PASS | `todayFlow=1` 请求 → `00000`；`data.total=0`；JS 错误=0 |
| 4 | 「按商标」视图 | ✅ PASS | `consult/getConsultByBrandPageList` → `00000`；JS 错误=0；无浮层 |
| 5 | 「按客户」视图 | ✅ PASS | `consult/getConsultByCustomerPageList` → `00000`；JS 错误=0；无浮层 |

网络/控制台：`console.error=[]`、`http_errors=[]`、`request_failed=[]`（本轮全部 5 个场景）。

### 11.2 截图

| 文件 | 内容 |
|---|---|
| `screenshots/REG-BUG-03-用户管理-后端重启后.png` | 用户管理页：角色统计 + 用户表格正常渲染 |
| `screenshots/REG-BUG-04-商标咨询-首屏.png` | 商标咨询首屏：接口成功、空列表状态 |
| `screenshots/REG-BUG-04-今日待跟进-搜索后.png` | 勾选「今日待跟进」并搜索后的结果 |
| `screenshots/REG-BUG-04-商标视图.png` | 「按商标」聚合视图 |
| `screenshots/REG-BUG-04-客户视图.png` | 「按客户」聚合视图 |

### 11.3 数据说明（非缺陷）

`t_consult` 表当前 **0 行数据**（已直接查询本地 MySQL 确认），因此 §11.1 第 2–5 项的断言聚焦于「SQL 可执行、业务码 00000、页面不崩溃、空态正确展示」，**未验证有数据时的字段渲染/分页/导出**——该部分仍属 §4 阻塞项 B4（缺咨询测试数据）。

### 11.4 全量交叉回归

| 脚本 | 结果 | 关键断言 |
|---|---|---|
| `s11_verify_fixes.py` | 8/8 PASS（24/24 菜单） | 路由全部正确=24；`logged_out_any=false`；`bad_token_any=false`；pageerror=0；退出登录 `00000` |
| `s12_nav_regression.py` | 24/24 PASS | `route_ok=24`、`click_fail=[]`；唯一非干净项为 `org_other_data` 的预期 `A0004`（弹窗专用页缺 `agencyId`） |

> 说明：`s11` 首次复跑出现 24 条 `CLICK_FAIL`，是本轮**测试脚本自身的时序问题**（上一步停在 `/nineGridShare`，该页无左侧菜单；且 `/otherData` 亦无标准菜单布局）。已修复脚本（导航前回到 `/dashboard`、子菜单按需展开），修复后 24/24 通过，与应用代码无关。
