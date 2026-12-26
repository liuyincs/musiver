---
title: "Navidrome 客户端设置：手机和电脑如何连接音乐库"
description: "用音流连接 Navidrome 或 Subsonic，判断服务器地址和反向代理路径该怎么填，排查网页能听、手机客户端却连不上的问题。"
sidebar_label: "Navidrome 与 Subsonic"
sidebar_position: 2
---

运行 Navidrome 时，直接选「Navidrome」。只有服务没有独立入口、但明确提供 Subsonic API 时，才选通用的「Subsonic」。这会影响音流能识别的功能，例如歌单导入。

## 地址填到哪里？

如果网页播放器的地址是 `https://nas.example.com/music/app/#/album/42`，而管理员把服务挂在 `/music`，填写 `https://nas.example.com/music`。不用补上网页播放器的路径或单个 API 的地址。

1. 在「添加服务器」选好类型，填入上述基础地址。
2. 用服务端用户名和密码登录，验证后保存。打开「艺术家」，找一张专辑试听。
3. 如果通用 Subsonic 能播放但没有电台、文件夹或共享歌单，先核对该服务实现了哪些功能。

## 网页能听，为什么客户端连不上？

用运行音流的同一台设备，在同一个网络下打开服务地址。如果你在 NAS 上用 `localhost` 打开网页，换到手机后，这个地址指向手机自己。

| 手机浏览器打开了什么？ | 接下来检查什么？ |
| --- | --- |
| NAS 管理页面 | 核对音乐服务端口或反向代理路径，确认哪个地址能打开 Navidrome。 |
| Navidrome 登录页 | 使用 Navidrome 账号登录。音流里要保留服务子路径，去掉专辑链接。 |
| 只有连回家里 Wi-Fi 才能打开 | 保留可用的家庭地址，单独测试[外网线路](connections.md)。 |

如果已经登录，播放时却一直缓冲，可以按[播放问题排查步骤](../help/playback.md)继续检查。

## 带回已有歌单

在提供导入功能的音流版本中，连接 Navidrome 后可以[按路径导入 M3U](../features/playlists.md#import)。如果只看到导出，先检查添加时选的类型和当前应用版本。

服务端安装参考 [Navidrome 安装说明](https://www.navidrome.org/docs/installation/) · [Subsonic 安装说明](https://www.subsonic.org/pages/installation.jsp)
