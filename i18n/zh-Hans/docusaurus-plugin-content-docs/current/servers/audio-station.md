---
title: "群晖 NAS 音乐播放器设置：用手机连接 Audio Station"
description: "用音流在手机上播放群晖 NAS 音乐，选择局域网地址或 QuickConnect ID，排查 DSM 账号权限、音乐目录索引和专辑缺失问题。"
sidebar_label: "群晖 Audio Station"
sidebar_position: 3
---

## 群晖上应该选哪个音乐服务？

如果你平时在 **Audio Station** 里浏览专辑，先用准备在手机上听歌的 DSM 账号打开它。确认能看到专辑后，在音流选「添加服务器 → Audio Station」。

如果你在群晖上安装了 **Navidrome**，按 [Navidrome 客户端教程](navidrome-subsonic.md)填写它自己的地址和账号。如果目前只能在 File Station 里看到文件，先[选择音乐服务](concepts.md)，让它扫描音乐目录。

## 地址和 QuickConnect ID 二选一

- **地址连接**适合先在家里试。填 NAS 提供服务的完整地址，保留协议和端口。
- **QuickConnect ID** 适合已经启用 QuickConnect 的设备。假设分享的地址是 `https://quickconnect.to/my-nas`，在 ID 栏只填 `my-nas`。

接下来输入 DSM 用户名和密码。如果账号启用了两步验证，等验证码输入框出现再填当前验证码。保存后打开专辑试听。

## 登录后看不到歌

用同一个账号，分别在 Audio Station 和音流里搜索同一张专辑。

- **两边都找不到**。在 DSM 检查账号是否有权使用 Audio Station、读取音乐目录，再确认目录已完成索引。
- **只有音流找不到**。核对当前服务器和登录账号。如果添加过多个服务，先[切回 Audio Station](switching.md)。
- **填地址能听，填 ID 连不上**。保留可用的本地地址，检查群晖上的 QuickConnect 状态，确认 ID 栏里只填了标识符。

[Audio Station 帮助](https://kb.synology.cn/zh-cn/DSM/help/AudioStation/AudioStation2_desc)
