---
title: "Proxies and client certificates"
sidebar_position: 3
---

For a home IP and a remote domain, configure [connection routes](../servers/connections.md). Use the settings below only when the network requires a proxy or an administrator issued a client certificate.

## Connect through a proxy

1. In an installed app, select an active server with a working route. Open **Settings → Network Proxy**.
2. Enable the proxy and enter the supplied address as `host:port`, `http://host:port` or `https://host:port`. Keep your music address in server configuration.
3. Test the connection, then play a track. If it fails only after enabling the proxy, disable it and retry the same track on the same network.

Loopback addresses bypass the proxy. Use the actual service address for this test. Web has no in-app proxy settings.

## Use a client certificate (mTLS)

In builds with client certificate support, open the relevant HTTPS route. Under **Client Certificate**, import the `.p12` or `.pfx` file issued for this device. Enter the certificate password if prompted. Enable it and retest that route.

The private key stays on the device and is excluded from pairing. Import it separately on a new device. Ordinary HTTPS sign-in doesn’t require this setting unless the server asks for a client certificate.
