---
title: "Connect to fnOS Music over LAN or FN Connect"
description: "Set up Musiver with a local NAS address or FN ID and check your access code and fnOS Music credentials."
sidebar_label: "fnOS Music"
sidebar_position: 7
---

fnOS Music has its own accounts. Sign in to the music service and check that your albums appear. Then choose **Add Server → fnOS Music** in Musiver.

## Connect at home

Choose **LAN Address** and enter the NAS address and port, for example `http://192.168.1.20:5666`. Substitute your actual address, including any change to HTTPS or the port. Sign in with your fnOS Music username and password and play a track.

## Connect through FN Connect

Choose **FN ID**. Three fields serve different purposes.

| Field | What to enter |
| --- | --- |
| FN ID | The ID of the device you want to reach |
| Access Code | The code configured in FN Connect, or leave it blank if none is set |
| Username and password | Your fnOS Music credentials, still required after device verification |

If FN ID fails, try the home connection above. If that works, check FN Connect status, the ID and the access code. If both fail, check [sign-in and connectivity](../help/connection.md).
