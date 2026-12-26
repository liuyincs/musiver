---
title: "NAS 音乐播放器怎么选？从音乐服务到手机试听"
description: "根据群晖 Audio Station、飞牛音乐或 Navidrome 选择播放器，用手机测试 NAS 私人音乐库的局域网播放、外网访问和离线收听。"
sidebar_label: "选择音乐服务"
sidebar_position: 1
---

NAS 负责存放歌曲，Navidrome 等音乐服务负责扫描文件、整理专辑，手机或电脑上的音流则连接音乐服务来播放歌曲。如果目前只有共享文件夹，先在 NAS 上配置音乐服务。

## 选播放器时，怎么试出它是否适合自己？

- **在家听歌**。先[安装播放器](../getting-started/install.md)，用平时听歌的账号按歌手查找一张熟悉的专辑，试着播放最后一首歌。
- **出门用流量听歌**。关掉手机 Wi-Fi，选一首从没播放过的歌。如果只有在家才能听，先检查[外网地址](connections.md)。音流可以免费切换同一台服务器的内外网线路。
- **没信号时听歌**。需要提前[下载歌曲](../features/offline.md)。音流的离线下载需要[会员](../membership/plans.md)，出发前可以开飞行模式试播已下载的专辑。

## 按服务查找

打开 NAS 的应用列表，找到平时能看到专辑的应用，在音流「添加服务器」里选择对应名称。

| 你平时怎么听 | 连接说明 |
| --- | --- |
| 自建音乐库，或服务标有 Subsonic 兼容 | [Navidrome 与 Subsonic](navidrome-subsonic.md) |
| 用群晖账号或 QuickConnect | [Audio Station](audio-station.md) |
| 从影音库中听音乐 | [Emby 与 Jellyfin](emby-jellyfin.md) · [Plex](plex.md) |
| 听书或订阅播客 | [Audiobookshelf](audiobookshelf.md) |
| 用飞牛音乐账号或 FN ID | [飞牛音乐](fnos-music.md) |
| 单独部署了音乐应用 | [道理鱼音乐](daoliyu.md) · [松阁](songloft.md) · [Tag My Audio 邀请测试](../experimental/tag-my-audio.md) |

## 从 NAS 文件夹到播放第一张专辑

1. 把音乐文件夹加入服务端的媒体库，等扫描完成。用平时听歌的账号打开服务端网页，确认能找到一张熟悉的专辑。
2. 在音流中选择上表对应的服务，填写服务地址。NAS 上的文件夹路径不能用作连接地址。例如，在群晖上运行 Navidrome 时，应按 [Navidrome 连接教程](navidrome-subsonic.md) 设置。
3. 先在家里的网络下[播放这张专辑](../getting-started/first-play.md)。如果网页里有专辑，音流里却找不到，先核对账号和[当前音乐库](switching.md)，再配置外网地址。

## 一台 NAS 要添加几次？

假设家里的 Jellyfin 里有「音乐」和「睡前故事」，在家用内网地址，出门用域名。这只需要**一台服务器、两个资料库、两条线路**。

- 从音乐换到故事，切换[资料库](switching.md)。搜索范围也会跟着变。
- 从家里到户外，切换[线路](connections.md)。收藏和账号仍是同一份。
- 同一台 NAS 上又装了 Navidrome，或想换另一个账号，才需要另存一台服务器。保存多台需要[会员](../membership/plans.md)。
