---
title: "How to choose a NAS music player for your library"
description: "Match a NAS music player to Navidrome, Synology Audio Station or fnOS Music. Test streaming at home, remote access and offline playback on your phone."
sidebar_label: "Choose a music service"
sidebar_position: 1
---

Your NAS stores the music files. A service such as Navidrome scans them into albums, and a player such as Musiver connects to that service on your phone or computer. If all you have is a shared folder, set up a music service on the NAS first.

## What should I test before choosing a player?

- **At home**, [install the player](../getting-started/install.md) and try a familiar album. Check that you can find it by artist and play the last track with your usual account.
- **Away from home**, turn off Wi-Fi and play a track you have never streamed. If it only plays at home, check the [remote address](connections.md). Musiver lets you switch between two addresses for the same server for free.
- **Without a signal**, you need [offline downloads](../features/offline.md). In Musiver this requires [membership](../membership/plans.md). Test a downloaded album in airplane mode before you travel.

## Find your setup

Look for the app that lists your albums on the NAS. Choose its name in **Add Server**.

| How you listen | Connection guide |
| --- | --- |
| Dedicated music server or Subsonic-compatible app | [Navidrome and Subsonic](navidrome-subsonic.md) |
| Synology account or QuickConnect | [Audio Station](audio-station.md) |
| Music in a video and audio collection | [Emby and Jellyfin](emby-jellyfin.md) · [Plex](plex.md) |
| Books and podcasts | [Audiobookshelf](audiobookshelf.md) |
| fnOS Music account or FN ID | [fnOS Music](fnos-music.md) |
| Separate music app on your host | [Daoliyu Music](daoliyu.md) · [Songloft](songloft.md) · [Tag My Audio invitation test](../experimental/tag-my-audio.md) |

## From a music folder to your first album

1. Add your music folder to the server’s library and let it finish scanning. Check that a familiar album appears in the server’s web player using your listening account.
2. In Musiver, choose the service above. Enter the service address, not the path to a folder on the NAS. For example, a server running Navidrome uses the [Navidrome connection settings](navidrome-subsonic.md) even on Synology hardware.
3. [Play the album](../getting-started/first-play.md) on your home network. If it appears in the web player but not in Musiver, check the account and [selected library](switching.md) before adding a remote address.

## How many servers should I add?

Imagine Jellyfin holds Music and Bedtime Stories. You use a local address at home and a domain when away. That’s **one server, two libraries and two routes**.

- Switch [libraries](switching.md) to go from songs to stories. Search follows that choice.
- Switch [routes](connections.md) when leaving home. Your account and favorites stay the same.
- A separate Navidrome installation on the same NAS or a different account needs another server entry. Multiple entries require [membership](../membership/plans.md).
