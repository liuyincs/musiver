---
title: "Web"
sidebar_position: 2
---

The Web client runs in the browser from a self-hosted Docker deployment. It shares UI code with desktop but is feature-incomplete versus installed apps.

## Deploy with Docker Compose {#deploy-with-docker-compose}

You need a host with Docker and the `docker compose` command, plus an existing [supported music server](../servers/concepts.md). The container serves only the Musiver Web client; it does not host music or relay requests to your music server.

In an empty directory on your NAS or other Docker host, save this as `compose.yaml`:

```yaml
services:
  musiver:
    image: gitbobobo/musiver:2.0.1-build.30
    ports:
      - "9566:9566"
    restart: unless-stopped
```

The example uses a specific version published on the [download page](/download). The image supports `linux/amd64` and `linux/arm64`.

From that directory, start the service:

```bash
docker compose up -d
docker compose ps
```

- **Check on the Docker host:** Open `http://localhost:9566`. If port 9566 is already in use, change the first number in `"9566:9566"` and use the new port in your browser. Keep the container port (the second number) at 9566.
- **Use from another device:** Set up an HTTPS reverse proxy for the Web client and point it to the Docker host’s published HTTP port (9566 by default). Open the HTTPS address on the other device. The container itself does not provide HTTPS. Do not expose the HTTP port directly to the internet.

### Connect and play

In Musiver, choose **Add Server**, select your server type, and enter the address and credentials of your existing music server. Use the music server’s address as seen from **the device running the browser**, not a name that only works inside Docker. For example, on a device other than the music server, `localhost` points to the device itself, not your NAS. Choose a library and play a track to check the connection.

If the page opens but the server won’t connect, check the music server address in a browser on the same device:

- If you open Musiver over HTTPS, use an HTTPS address for the music server too. Browsers can block HTTP requests from an HTTPS page as mixed content.
- If the browser reports a CORS error, configure the music server or its reverse proxy to allow the Musiver Web origin (the scheme, hostname, and port you use to open Musiver). Changing the Web container’s port mapping alone does not fix CORS.

To upgrade, replace the image tag in `compose.yaml` with a newer one from the [download page](/download), then run `docker compose pull` and `docker compose up -d`.

## Common limits

- No membership purchase UI
- No offline downloads
- No DLNA
- Whether playback continues in the background and whether system media keys work depends on the browser

Purchase, downloads, LAN cast, and native lyric overlays need an installed client.
