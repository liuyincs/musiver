---
title: "Choose a music service"
sidebar_position: 1
---

Look in your NAS app list for the service that scans tracks and displays albums. Select that name when adding a server. If you only know the NAS brand, ask the administrator for the music service’s sign-in address.

## Find your setup

| How you listen | Connection guide |
| --- | --- |
| Dedicated music server or Subsonic-compatible app | [Navidrome and Subsonic](navidrome-subsonic.md) |
| Synology account or QuickConnect | [Audio Station](audio-station.md) |
| Music in a video and audio collection | [Emby and Jellyfin](emby-jellyfin.md) · [Plex](plex.md) |
| Books and podcasts | [Audiobookshelf](audiobookshelf.md) |
| fnOS Music account or FN ID | [fnOS Music](fnos-music.md) |
| Separate music app on your host | [Daoliyu Music](daoliyu.md) · [Songloft](songloft.md) · [Tag My Audio invitation test](../experimental/tag-my-audio.md) |

Starting from scratch? Several guides link to installation instructions. Add your music folder on the server and check that your everyday account can see albums there before opening Musiver.

## How many servers should I add?

Imagine Jellyfin holds Music and Bedtime Stories. You use a local address at home and a domain when away. That’s **one server, two libraries and two routes**.

- Switch [libraries](switching.md) to go from songs to stories. Search follows that choice.
- Switch [routes](connections.md) when leaving home. Your account and favorites stay the same.
- A separate Navidrome installation on the same NAS or a different account needs another server entry. Multiple entries require [membership](../membership/plans.md).
