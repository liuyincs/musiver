---
title: "Create, export and import playlists"
sidebar_position: 4
---

Use the [queue](player.md) for tonight’s listening. To play the same set tomorrow, open the queue menu, choose **Save as Playlist** and give it a memorable name.

## Build a commute mix

1. Create a playlist called Commute under Playlists. Or open a track’s menu, choose **Add to Playlist** and select an existing list.
2. Open Commute and check the order. With edit access you can reorder tracks, rename the list or remove entries. Check that you’re removing a playlist entry before confirming any deletion.
3. If you can only play the list, check who owns it and whether your account can edit it. Editing your own server playlists is free.
4. For subway rides, set up [automatic downloads](offline.md). Saving a playlist stores the selection and order only.

## Why can’t I remove a song?

Look for a smart playlist badge. A list such as “Added in the last 30 days” gets its contents from server rules. Check the rule summary where available. To keep a fixed selection, add the tracks you want to an ordinary playlist.

## Choose an export format

Go online on a phone or computer, open the playlist menu and choose **Export**. Use **TXT** to review titles and artists. Use **M3U** when another service can locate files by path. Check the first few lines in a text editor against the destination server. Neither format contains audio.

## Import an M3U into Navidrome {#import}

This feature appears in newer builds. Connect to Navidrome online. If you see **Import → From File** under Playlists, select a `.m3u` or `.m3u8` file. Use one **absolute path as seen by the server** per line.

```text
/music/Harbor/01 Dawn.flac
/music/Harbor/02 Tide.flac
```

If your PC sees `D:\Music` but the server container mounts it at `/music`, use the container path. Compare imported and skipped counts. If zero tracks matched, check the paths and look for an empty playlist. If Musiver can’t locate the new list, refresh Playlists before retrying.

For matching by title or transferring from another server, see the [Tag My Audio worksheet](../experimental/tag-my-audio.md).
