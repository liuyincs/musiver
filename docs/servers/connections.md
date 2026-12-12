---
title: "Use Wi-Fi at home and a remote address away"
sidebar_position: 11
---

Turn off Wi-Fi on your phone and open the remote music address in a browser. If it won’t load, set up remote access first. Musiver can only choose among addresses that already work.

![A phone on home Wi-Fi and a phone on the internet reach the same music server by different routes](/img/docs/routes.svg)

## Add a route to your existing server

1. Reconnect to a working network. Open **Manage Server → Routes → Connection Routes**.
2. Choose **Add Route** and enter the full remote address, such as `https://music.example.com/navidrome`. Include any port and subpath the service needs.
3. Put the home address first. On desktop, use **Move Up** or **Set as Primary**. You can also set [streaming quality](../features/player.md#quality) per route.

Automatic switching for one account is free. The primary route is your preference. **Current Connection** shows which address is actually in use.

## Check the handoff

Play a track you haven’t downloaded on home Wi-Fi. Check the current route. Turn Wi-Fi off, play a different track you’ve never heard and check again. A song already buffered on the phone could keep playing even without a connection.

If sign-in works but audio stalls, lower the remote bitrate. If neither address works, check [addresses and proxies](../help/connection.md).
