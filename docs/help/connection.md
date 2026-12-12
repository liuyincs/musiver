---
title: "Connection or sign-in problem?"
sidebar_position: 1
---

Stay on the network where the problem occurs. On that device, open the same music address in a browser, sign in with the same account and play a song. Start below where the test stops.

## The web player won’t open

Check the scheme, port and service path. A NAS login screen means the host is reachable but you still need the music service address. Find examples in the [server guides](../servers/concepts.md).

If it fails only away from home, test the remote address with Wi-Fi off and check **Current Connection** under routes. Home IPs usually work only at home. If you just enabled a [proxy](../settings/network-proxy.md), compare with it off.

## The browser signs in but Musiver rejects the account

Check the product selected in Add Server. Distinguish the music account from the NAS login and membership email. Synology verification codes, FN Connect access codes and Plex Home PINs belong in different prompts.

If only Musiver Web fails, check [mixed content and cross-origin restrictions](../devices/web.md).

## Signed in to empty lists

Try [All Libraries](../servers/switching.md) and clear filters. If an entire library is missing, check account access. If only new tracks are missing, check the server scan.

Albums visible? Continue to [playback help](playback.md). Otherwise [report](feedback.md) the first test that failed.
