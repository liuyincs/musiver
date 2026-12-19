---
title: "Connect Musiver to Navidrome or Subsonic"
description: "Choose the right server type, enter the base URL without the web player path and test playback in the Musiver client."
sidebar_label: "Navidrome and Subsonic"
sidebar_position: 2
---

Choose **Navidrome** if that’s what you run. Use **Subsonic** for Subsonic itself or a compatible service without a dedicated entry. This choice affects the features Musiver can detect, including playlist import.

## Which part of the address?

If the web player opens at `https://nas.example.com/music/app/#/album/42` and the service is mounted under `/music`, enter `https://nas.example.com/music`. Leave off the player path and individual API endpoints.

1. Select the type in **Add Server** and enter the base address.
2. Sign in with your server username and password, verify and save. Open an artist and try an album.
3. If a compatible server plays music but lacks radio, folders or shared playlists, check which features it implements.

## Bring back a playlist

Newer builds with the Navidrome import option can [match an M3U by file path](../features/playlists.md#import). If you only see Export, check your app version and the server type you selected.

Server setup guides — [Navidrome installation](https://www.navidrome.org/docs/installation/) · [Subsonic installation](https://www.subsonic.org/pages/installation.jsp)
