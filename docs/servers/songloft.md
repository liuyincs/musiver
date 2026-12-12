---
title: Songloft
sidebar_position: 9
---

Use **Songloft 2.13.0 or later**. Musiver checks the server version when connecting.

1. Open **Add Server → Songloft** and enter the server address. The default port is `58091`, for example `http://192.168.1.20:58091`.
2. If you use a reverse proxy, include the scheme, domain and any required base path. Remove any album or track detail path.
3. Enter your Songloft username and password. After signing in, open the music library, choose an album from an artist page and play a track.

If Musiver reports an older version, update the Songloft server. If it cannot read the version, check that the address opens Songloft and the proxy forwards requests to the right service. See [multiple connections](connections.md) to save both local and remote addresses.
