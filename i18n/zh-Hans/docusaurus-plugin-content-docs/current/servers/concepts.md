---
title: "选择音乐服务"
sidebar_position: 1
---

打开 NAS 的应用列表，找出平时负责扫描歌曲、显示专辑的应用。添加服务器时按这个名字选。只知道 NAS 的品牌时，可以先问管理员要音乐服务的登录地址。

## 按服务查找

| 你平时怎么听 | 连接说明 |
| --- | --- |
| 自建音乐库，或服务标有 Subsonic 兼容 | [Navidrome 与 Subsonic](navidrome-subsonic.md) |
| 用群晖账号或 QuickConnect | [Audio Station](audio-station.md) |
| 从影音库中听音乐 | [Emby 与 Jellyfin](emby-jellyfin.md) · [Plex](plex.md) |
| 听书或订阅播客 | [Audiobookshelf](audiobookshelf.md) |
| 用飞牛音乐账号或 FN ID | [飞牛音乐](fnos-music.md) |
| 单独部署了音乐应用 | [道理鱼音乐](daoliyu.md) · [松阁](songloft.md) · [Tag My Audio 邀请测试](../experimental/tag-my-audio.md) |

还没有服务？上面的连接说明附有常用服务的安装文档。先在服务端添加音乐目录，用普通听歌账号确认能看到专辑，再回到音流。

## 一台 NAS 要添加几次？

假设家里的 Jellyfin 里有「音乐」和「睡前故事」，在家用内网地址，出门用域名。这只需要**一台服务器、两个资料库、两条线路**。

- 从音乐换到故事，切换[资料库](switching.md)。搜索范围也会跟着变。
- 从家里到户外，切换[线路](connections.md)。收藏和账号仍是同一份。
- 同一台 NAS 上又装了 Navidrome，或想换另一个账号，才需要另存一台服务器。保存多台需要[会员](../membership/plans.md)。
