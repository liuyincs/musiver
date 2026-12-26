---
title: "Navidrome client setup for phones and computers"
description: "Connect Musiver to Navidrome or a Subsonic server. Find the correct base URL, keep a reverse proxy subpath and troubleshoot playback away from home."
sidebar_label: "Navidrome and Subsonic"
sidebar_position: 2
---

Choose **Navidrome** if that’s what you run. Use **Subsonic** for Subsonic itself or a compatible service without a dedicated entry. This choice affects the features Musiver can detect, including playlist import.

## Which part of the address?

If the web player opens at `https://nas.example.com/music/app/#/album/42` and the service is mounted under `/music`, enter `https://nas.example.com/music`. Leave off the player path and individual API endpoints.

1. Select the type in **Add Server** and enter the base address.
2. Sign in with your server username and password, verify and save. Open an artist and try an album.
3. If a compatible server plays music but lacks radio, folders or shared playlists, check which features it implements.

## Why does the web player work but the client fails?

Open the service address in a browser on the same device and network as Musiver. A browser on the NAS itself can reach `localhost`, but on your phone that address points to the phone.

| What opens on your phone? | What to check |
| --- | --- |
| The NAS administration page | Check the music service port or reverse proxy path. Ask for the address that opens Navidrome. |
| The Navidrome sign-in page | Use your Navidrome account. Keep the service subpath in Musiver and remove the album link. |
| Nothing until you reconnect to Wi-Fi | Test your [remote route](connections.md) before changing the working home address. |

If sign-in succeeds but tracks stall, follow the [playback checks](../help/playback.md).

## Bring back a playlist

Newer builds with the Navidrome import option can [match an M3U by file path](../features/playlists.md#import). If you only see Export, check your app version and the server type you selected.

Server setup guides — [Navidrome installation](https://www.navidrome.org/docs/installation/) · [Subsonic installation](https://www.subsonic.org/pages/installation.jsp)
