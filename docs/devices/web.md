---
title: "Host Musiver Web with Docker"
sidebar_position: 2
---

Open the [Web beta](https://web.musiver.cn) to try Musiver without deploying it. You can also reach the beta from **Web → Stable → Try Now** on the [download page](/download). To host the stable release yourself, select **Deploy with Docker** to see the available image tags.

Your browser needs two addresses. One serves the Musiver page, the other serves your music. Docker delivers the page. Once it loads, **the browser requests albums and audio directly from your music server**.

![The browser requests the page from Docker and audio from the music service directly](/img/docs/web.svg)

## Deploy with Docker Compose {#deploy-with-docker-compose}

Start with a host that runs `docker compose` and a [working music service](../servers/concepts.md). Create an empty directory on the host and save this as `compose.yaml`.

```yaml
services:
  musiver:
    image: gitbobobo/musiver:2.0.2
    ports:
      - "9566:9566"
    restart: unless-stopped
```

This example pins version `2.0.2` for `linux/amd64` and `linux/arm64`. Run these commands in that directory.

```bash
docker compose up -d
docker compose ps
```

Once the service is running, open `http://localhost:9566` on the host. If the port is busy, use `"9567:9566"`, run the startup command again and browse to port 9567. Keep the container port on the right unchanged.

## Listen from another device

Configure an HTTPS reverse proxy for Musiver Web pointing to the published HTTP port on the host. The container provides no HTTPS. Keep its HTTP port off the public internet.

Open the HTTPS page on the other device. Choose **Add Server** and enter **the music address that device can reach**. If the page is `https://listen.example.com` and the music service is `https://music.example.com`, enter the latter. Docker container names generally resolve only inside Docker. On another device, `localhost` points back to that device.

## The page loads but the library doesn’t

- **Mixed content.** Browsers may block HTTP music requests from an HTTPS page. Serve music over HTTPS too.
- **Cross-origin errors (CORS).** Configure the music server or its reverse proxy to allow the Web app’s origin, including scheme, host and any non-default port. In this example, allow `https://listen.example.com`. Changing Docker ports alone won’t grant access.

Web lacks offline downloads, DLNA, membership checkout, global shortcuts and Plex sign-in. Background playback and media keys depend on the browser.

## Update the container

Change the image tag in `compose.yaml` to a newer version listed on the download page. Run `docker compose pull` and `docker compose up -d` in the original directory. Refresh the page and test a track.
