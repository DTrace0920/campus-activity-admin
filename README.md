# 校园活动管理系统 · 前端

基于 [vue-element-admin](https://github.com/PanJiaChen/vue-element-admin) 4.4.0 二次开发的实训项目前端，在模板基础上补齐了登录鉴权链路与「系统管理 - 用户管理」模块，后端接口由前端 mock 模拟。

## 技术栈

| 层次 | 选型 |
|---|---|
| 框架 | Vue 2.6.10、Vue Router 3.0、Vuex 3.1 |
| UI | Element UI 2.13.2 |
| 请求 | axios 0.18（统一封装 + token 拦截器） |
| 构建 | Vue CLI 4.4 / webpack 4 |
| 模拟后端 | mock.js + 自定义 mock-server |

## 已实现功能

- **登录鉴权**：`admin / 111111` 登录成功（mock 会校验密码），token 写入 Cookie，`src/permission.js` 全局路由守卫拦截未登录访问
- **动态路由权限**：登录后按角色（admin / editor / user）从 `asyncRoutes` 过滤生成菜单
- **用户管理**（`/system/user`，admin、editor 可访问）
  - 用户列表：ID / 用户名 / 姓名 / 角色 / 状态 / 创建时间
  - 按用户名模糊查询、分页
  - 新增、编辑（弹窗表单 + 必填校验）、删除（二次确认）
- 其余页面为模板自带的示例（图表、表格、富文本、Excel 导入导出等）

## 本项目相对模板的改动

| 文件 | 说明 |
|---|---|
| `src/views/system/user.vue` | 用户管理页面（列表 + 搜索 + 弹窗增改 + 删除 + 分页） |
| `src/api/user-mgmt.js` | 用户接口封装：`fetchUserList` / `createUser` / `updateUser` / `deleteUser` |
| `mock/user-mgmt.js` | 模拟后端，6 条初始数据，实现 list / create / update / delete |
| `mock/user.js` | 登录接口增加密码校验，失败返回 `60204` |
| `src/router/index.js` | `asyncRoutes` 增加 `/system` 模块与 `/system/user` 路由 |
| `vue.config.js` | 关闭 `historyApiFallback`（避免 GET 被 SPA 兜底拦截）；为 `.mjs` 依赖（squire-rte）增加 babel 转译规则 |

## 本地运行

```bash
# 建议 Node 16（项目 engines 要求 >= 8.9）
npm install
npm run dev          # http://localhost:9527
```

登录账号：`admin / 111111`（其他 mock 账号 editor、user 密码同为 `111111`）。

打包：

```bash
npm run build:prod
```

## 关于后端

报告中的后端部分（Spring Boot + Spring Data JPA + MySQL，表 `t_user` / `t_activity` / `t_signup`）为设计文档，**尚未接入本仓库**；当前所有数据均来自 `mock/` 目录。前后端通过 `/dev-api` 前缀约定接口地址，接入真实后端时在 `vue.config.js` 的 `devServer.proxy` 中指向服务端即可。

## 许可

本项目基于 MIT 协议的 vue-element-admin 修改，保留原 `LICENSE` 与版权声明。
