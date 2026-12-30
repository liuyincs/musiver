---
title: "用 Docker 部署音流 Web 版"
sidebar_position: 2
---

想先试听，可以直接打开 [Web 测试版](https://web.musiver.cn)，无需部署。也可以在[下载页](/download)选择「网页」→「稳定版」→「立即体验」。要自行部署稳定版，请点「Docker 部署」查看可用的镜像标签。

浏览器需要访问两个地址。第一个是音流网页，第二个是音乐服务。Docker 容器负责提供网页，打开网页后，**浏览器直接向音乐服务请求专辑和音频**。

![浏览器向 Docker 请求网页，向音乐服务直接请求音频](/img/docs/zh-Hans/web.svg)

## 使用 Docker Compose 部署 {#deploy-with-docker-compose}

准备一台能运行 `docker compose` 的主机和一个[已经可用的音乐服务](../servers/concepts.md)。在主机上新建空目录，将下面的内容保存为 `compose.yaml`。

```yaml
services:
  musiver:
    image: gitbobobo/musiver:2.0.2
    ports:
      - "9566:9566"
    restart: unless-stopped
```

示例固定使用 `2.0.2` 镜像，支持 `linux/amd64` 和 `linux/arm64`。进入该目录运行：

```bash
docker compose up -d
docker compose ps
```

确认服务在运行后，在主机上打开 `http://localhost:9566`。端口被占用时可以改为 `"9567:9566"`，重新执行启动命令，浏览器也改用 9567。冒号右边的容器端口保持不变。

## 从另一台设备听歌

给音流网页配置 HTTPS 反向代理，转发到主机映射出的 HTTP 端口。容器本身不提供 HTTPS，请勿将该 HTTP 端口直接暴露到公网。

在另一台设备上打开音流的 HTTPS 地址，选「添加服务器」，填写**这台设备能打开的音乐服务地址**。例如网页是 `https://listen.example.com`，音乐服务是 `https://music.example.com`，这里填后者。Docker 内部的容器名通常无法在设备上解析，`localhost` 也会指向设备自己。

## 网页能开，曲库打不开

- **混合内容**。HTTPS 网页请求 HTTP 音乐服务时，浏览器可能拦截请求。为音乐服务也配置 HTTPS。
- **跨域错误（CORS）**。在音乐服务或它的反向代理上允许音流网页的来源，包含协议、主机和非默认端口。以上例子中应允许 `https://listen.example.com`。更改容器端口无法替代这一步。

Web 版没有离线下载、DLNA、会员购买、全局快捷键或 Plex 登录授权。后台播放和媒体键由浏览器控制。

## 更新容器

把 `compose.yaml` 的镜像标签换成下载页提供的新版本，在原目录执行 `docker compose pull` 和 `docker compose up -d`。刷新网页后再验证一首歌。
