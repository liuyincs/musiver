---
title: "Emby 与 Jellyfin"
sidebar_position: 4
---

如果你的账号平时只看电影，先检查服务器里有没有建音乐库，以及管理员有没有把它共享给你。音流会显示可用的音频内容，电影和剧集不会列在这里。

1. 在「添加服务器」选实际运行的 Emby 或 Jellyfin。
2. 填服务地址。比如平时通过 `https://nas.example.com/jellyfin/web/` 进入网页，服务的基础路径为 `/jellyfin` 时，保留这一段，去掉 `/web/`。
3. 用影音服务器账号登录并保存。在「当前资料库」选择音乐库，打开专辑试播。

## 音乐和有声书分开听

有独立听书库时，先[切换到该库](switching.md)，将类型设成「有声书」。如果歌曲和故事在服务端混放，先在服务端整理目录和资料库，避免给所有歌曲都启用听书控制。

网页和音流里都显示错封面时，先修正服务端的专辑信息再刷新。只有播放失败时，检查[转码和输出](../help/playback.md)。

[Emby 安装说明](https://emby.media/support/articles/Installation.html) · [Jellyfin 安装说明](https://jellyfin.org/docs/general/installation/)
