---
title: "Connect to Synology Audio Station on your NAS"
description: "Play music from a Synology NAS in Musiver using a DSM account and a server address or QuickConnect ID."
sidebar_label: "Synology Audio Station"
sidebar_position: 3
---

Open Audio Station with the DSM account you’ll use to listen. Once you see your albums, choose **Add Server → Audio Station** in Musiver.

## Choose an address or a QuickConnect ID

- **Address** works well for a first test at home. Include the scheme and port of the NAS service.
- **QuickConnect ID** works with an existing QuickConnect setup. For `https://quickconnect.to/my-nas`, enter just `my-nas` in the ID field.

Enter your DSM username and password. If two-step verification is on, enter a current code when prompted. Save and play an album.

## Signed in to an empty library?

Check that the DSM account can use Audio Station and read the music folder. Verify that the folder has been indexed. If the address works but the ID fails, keep the working local setup and check QuickConnect on the NAS.

[Audio Station help](https://kb.synology.com/en-global/DSM/help/AudioStation/AudioStation2_desc?version=6)
