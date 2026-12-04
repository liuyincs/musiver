---
title: "Web 应用"
sidebar_position: 2
---

Web 客户端通过自托管 Docker 在浏览器中运行。与桌面共享界面代码，但功能相对已安装客户端不完整。

## 使用 Docker Compose 部署 {#deploy-with-docker-compose}

你需要一台装有 Docker、可以运行 `docker compose` 的设备，以及一台已经在运行的[受支持的音乐服务器](../servers/concepts.md)。容器只提供音流 Web 客户端，不存放音乐，也不替浏览器转发请求。

在 NAS 或其他 Docker 主机上新建一个空目录，把下面的内容保存为 `compose.yaml`：

```yaml
services:
  musiver:
    image: gitbobobo/musiver:2.0.1-build.30
    ports:
      - "9566:9566"
    restart: unless-stopped
```

示例使用[下载页](/download)已发布的具体版本。镜像支持 `linux/amd64` 和 `linux/arm64`。

在该目录下启动服务：

```bash
docker compose up -d
docker compose ps
```

- **在 Docker 主机上检查：** 打开 `http://localhost:9566`。如果 9566 端口已被占用，修改 `"9566:9566"` 中的第一个数字，浏览器也使用新端口；第二个数字是容器端口，仍保留 9566。
- **从其他设备使用：** 为 Web 客户端配置 HTTPS 反向代理，将请求转发到 Docker 主机映射出来的 HTTP 端口（默认 9566），再从其他设备打开 HTTPS 地址。容器本身不提供 HTTPS，请勿将 HTTP 端口直接暴露到公网。

### 连接并播放

在音流里选择「添加服务器」，选好类型，填写现有音乐服务器的地址和账号。请填写**运行浏览器的设备**能访问的音乐服务器地址，不要填只在 Docker 内部有效的容器名。例如，在另一台设备的浏览器里，`localhost` 指的是这台设备本身，不是你的 NAS。选好资料库后播放一首歌，即可验证连接。

如果网页能打开，但连不上音乐服务器，先在同一台设备的浏览器中检查音乐服务器地址：

- 如果通过 HTTPS 打开音流，音乐服务器也请填写 HTTPS 地址。浏览器可能将 HTTPS 页面发起的 HTTP 请求当作混合内容拦截。
- 如果浏览器提示 CORS（跨域）错误，请在音乐服务器或其反向代理上允许音流 Web 的来源（打开音流时所用的协议、域名或 IP，以及端口）。仅修改 Web 容器的端口映射不能解决跨域问题。

升级时，将 `compose.yaml` 中的镜像标签换成[下载页](/download)提供的更新版本，再运行 `docker compose pull` 和 `docker compose up -d`。

## 常见限制

- 无会员购买界面
- 不能离线下载
- 无 DLNA
- 切到后台后能否继续播放、能否用系统媒体键控制，取决于浏览器

购买、下载、局域网投屏，以及桌面歌词、悬浮歌词等原生显示，请使用已安装的客户端。
