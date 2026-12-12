---
title: "Songloft"
sidebar_position: 9
---

Musiver checks the Songloft version when connecting. Use **Songloft 2.13.0 or later**.

1. Choose **Add Server → Songloft**. The default port is `58091`. In `http://192.168.1.20:58091`, replace the IP with your host address.
2. Behind a reverse proxy, use the public hostname and service path. If Songloft lives at `https://nas.example.com/songloft`, stop there. Remove album IDs and detail page paths.
3. Sign in with your Songloft username and password. Save, open an artist and try an album.

## What does the version warning mean?

**Version too old** means Musiver read the version and you need to update Songloft. **Unable to read version** calls for a different check. Open the address in a browser. If the LAN address works but the domain fails, check that the proxy also forwards service requests to Songloft.

Once both addresses work, [keep them as separate routes](connections.md).
