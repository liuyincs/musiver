---
title: "Copy server settings to another device"
sidebar_position: 7
---

If both devices run Musiver and offer send and import in settings, pair them on your local network to avoid retyping addresses and accounts. Coming from StreamMusic? Use the [migration checklist](../whats-new/migrate.md).

## Keep both devices nearby

1. Join the same local network. On the original device, open **Settings → Send to Another Device**. Choose servers and optionally membership. Check the summary and generate the pairing QR code.
2. On the new device, choose **Import from Another Device** and scan the code. Without a camera, select the original device from nearby devices and connect.
3. Enter the pairing code shown on the original device into the new one. Check the source device and review additions and updates before importing. Keep pairing codes, QR codes and screenshots private.
4. Check server and membership results separately. Play a song on the new device. [Download offline audio](../features/offline.md) again.

If pairing expires, generate a fresh code on the original device. HTTPS routes using client certificates need [separate certificate import](../settings/network-proxy.md) on the new device. Web has no LAN pairing.
