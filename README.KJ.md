# KJ-UI

KJ-UI 是基于 3x-ui 二次开发的 Xray 面板定制版。

## 当前定制内容

- 面板品牌显示改为 KJ-UI
- 左侧新增「小白中转」入口
- Outbounds 菜单改名为「中转出站」
- Routing 菜单改名为「中转路由」
- 去掉侧栏 GitHub/版本展示入口

## 小白中转规划

目标是让用户不用理解 Xray JSON，只填写：

- 中转名称
- 目标协议
- 目标服务器 IP / 域名
- 目标端口
- UUID / 用户名
- 密码 / Flow

然后自动生成：

- Outbound 出站配置
- Routing 路由规则
- 必要的 Xray 重载

## 构建

```bash
cd frontend
npm install
npm run build

cd ..
go build -o x-ui main.go
```

## 开源说明

本项目基于 3x-ui 二次开发，需遵守原项目开源许可证。
