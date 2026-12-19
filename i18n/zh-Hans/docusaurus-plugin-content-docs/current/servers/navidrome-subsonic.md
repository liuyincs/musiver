---
title: "用音流连接 Navidrome 或 Subsonic 音乐服务器"
description: "在音流客户端选择 Navidrome 或 Subsonic，用示例判断服务器地址该填到哪里，验证播放并了解如何导入歌单。"
sidebar_label: "Navidrome 与 Subsonic"
sidebar_position: 2
---

运行 Navidrome 时，直接选「Navidrome」。只有服务没有独立入口、但明确提供 Subsonic API 时，才选通用的「Subsonic」。这会影响音流能识别的功能，例如歌单导入。

## 地址填到哪里？

如果网页播放器的地址是 `https://nas.example.com/music/app/#/album/42`，而管理员把服务挂在 `/music`，填写 `https://nas.example.com/music`。不用补上网页播放器的路径或单个 API 的地址。

1. 在「添加服务器」选好类型，填入上述基础地址。
2. 用服务端用户名和密码登录，验证后保存。打开「艺术家」，找一张专辑试听。
3. 如果通用 Subsonic 能播放但没有电台、文件夹或共享歌单，先核对该服务实现了哪些功能。

## 带回已有歌单

在提供导入功能的音流版本中，连接 Navidrome 后可以[按路径导入 M3U](../features/playlists.md#import)。如果只看到导出，先检查添加时选的类型和当前应用版本。

服务端安装参考 [Navidrome 安装说明](https://www.navidrome.org/docs/installation/) · [Subsonic 安装说明](https://www.subsonic.org/pages/installation.jsp)
