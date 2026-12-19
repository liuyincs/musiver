---
title: "群晖 NAS 音乐播放教程：连接 Audio Station"
description: "用 DSM 账号在音流中访问群晖 NAS 音乐库，选择服务器地址或 QuickConnect ID，检查账号权限并测试播放。"
sidebar_label: "群晖 Audio Station"
sidebar_position: 3
---

先用准备听歌的 DSM 账号打开 Audio Station。确认能看到专辑后，在音流选「添加服务器 → Audio Station」。

## 地址和 QuickConnect ID 二选一

- **地址连接**适合先在家里试。填 NAS 提供服务的完整地址，保留协议和端口。
- **QuickConnect ID** 适合已经启用 QuickConnect 的设备。假设分享的地址是 `https://quickconnect.to/my-nas`，在 ID 栏只填 `my-nas`。

接下来输入 DSM 用户名和密码。如果账号启用了两步验证，等验证码输入框出现再填当前验证码。保存后打开专辑试听。

## 登录后看不到歌

在 DSM 检查该账号能否使用 Audio Station、能否读取音乐目录，再确认目录已被索引。若地址连接能听而 ID 连接失败，先检查 NAS 的 QuickConnect 状态，保留可用的本地配置。

[Audio Station 帮助](https://kb.synology.cn/zh-cn/DSM/help/AudioStation/AudioStation2_desc)
