---
title: "Connect a custom lyrics or artwork API"
sidebar_position: 2
---

If your library is missing lyrics or artwork, Musiver can query an extra service. Ask the provider for endpoints and authentication details. Queries may contain track titles, artists, albums and file paths. Choose a provider you trust. These settings are unavailable on Web.

## Test with one song

1. In **Settings → Custom API**, start with just the lyrics URL. Set the `Authorization` header if required. Turn on **Prefer Server API** to keep your music server first.
2. Open **Test API**. Use the current track or enter a title, artist and album. Inspect the status, response body and parsed lyrics.
3. Once the preview matches, choose the source in [lyrics search](../features/lyrics.md). Test artwork separately and check that the image renders before enabling album or artist covers.

## A minimal endpoint

Enter a base URL such as `https://example.com/lyrics`. Musiver sends song information as GET query parameters. This example shows the three basic fields.

```http
GET /lyrics?title=Dawn&artist=Harbor&album=Tide HTTP/1.1
Host: example.com
```

Return plain lyrics or a JSON object containing `lyrics`. For multiple candidates, return an array like this one.

```json
[{"id":"42","title":"Dawn","artist":"Harbor","lyrics":"[00:03.00]Morning light"}]
```

If a 200 response has no preview, look for a sign-in page or a missing lyrics field. Artwork endpoints should return a decodable image such as JPEG or PNG.

## Check artwork parameters

The cover URL receives different query parameters depending on the image you request. If track covers work but artist portraits fail, test with the artist name alone.

| Image | Query parameters |
| --- | --- |
| Track | `artist`, `title`, `album`, `path` (may be empty) |
| Album | `artist`, `album` |
| Artist | `artist` |

## When do I need a confirmation URL?

Only configure one if your service accepts match confirmations. A confirmation sends a POST containing `title`, `artist`, `album` and `lyrics`, optionally including `path` and `lyricsId`. If you cancel a test, check the server before submitting again. Hide authorization headers and private paths in reports.
