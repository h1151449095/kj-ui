# KJ-UI

KJ-UI 是基于 3x-ui 二次开发的 Xray 面板定制版。

## 一键安装

```bash
bash <(curl -Ls https://raw.githubusercontent.com/h1151449095/kj-ui/main/install.sh)
```

当前安装脚本默认固定安装：`v0.1.2-kj`。

## 当前定制内容

- 面板品牌显示改为 KJ-UI
- 左侧新增「小白中转」入口
- Outbounds 菜单改名为「中转出站」
- Routing 菜单改名为「中转路由」
- 去掉侧栏 GitHub/版本展示入口
- amd64 / arm64 安装包已启用 SQLite 所需 CGO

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

## 开源说明

本项目基于 3x-ui 二次开发，需遵守原项目开源许可证。
