---
title: "Synology NAS music player setup with Audio Station"
description: "Stream music from a Synology NAS to your phone with Musiver. Choose between a local address and QuickConnect, then check DSM permissions if albums are missing."
sidebar_label: "Synology Audio Station"
sidebar_position: 3
---

## Which music service runs on my Synology NAS?

If you browse albums in **Audio Station**, open it with the DSM account you’ll use on your phone. Once you see your albums, choose **Add Server → Audio Station** in Musiver.

If you installed **Navidrome** on the same NAS, follow the [Navidrome client guide](navidrome-subsonic.md) with its own address and account. If you only see files in File Station, [choose a music service](concepts.md) and let it scan the folder first.

## Choose an address or a QuickConnect ID

- **Address** works well for a first test at home. Include the scheme and port of the NAS service.
- **QuickConnect ID** works with an existing QuickConnect setup. For `https://quickconnect.to/my-nas`, enter just `my-nas` in the ID field.

Enter your DSM username and password. If two-step verification is on, enter a current code when prompted. Save and play an album.

## Signed in to an empty library?

Search for the same album in Audio Station and Musiver using the same account.

- **Missing in both** — Check that the DSM account can use Audio Station, read the music folder and see the files after indexing finishes.
- **Only missing in Musiver** — Check the server and account you selected. If you have several servers, [switch back to Audio Station](switching.md).
- **Works by address but not by ID** — Keep the working local address. Check QuickConnect on the NAS and make sure you entered just the ID.

[Audio Station help](https://kb.synology.com/en-global/DSM/help/AudioStation/AudioStation2_desc?version=6)
