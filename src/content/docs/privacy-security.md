---
title: Privacy & security
description: What Wardlume can reach, how to verify it can't go online, and how updates and license checks work.
order: 6.5
icon: shield
summary:
  - "The app can’t reach the internet: macOS blocks it, with no network entitlement."
  - "No screen capture by default, no recordings saved, camera off unless Intruder photo takes a picture."
  - "Only two separate, sandboxed helpers go online: the updater, which sends nothing about you, and the license helper, which sends an anonymous ID for your Mac."
---

**Settings → Privacy & security** shows what Wardlume can reach. It reads these facts live from the app itself. You can also open it from the **Privacy ›** button at the top of Overview.

| | |
|---|---|
| **Internet access** | **Blocked by macOS.** Wardlume runs in Apple's App Sandbox with no network entitlement, so macOS refuses every connection it tries. |
| **Screen capture** | **None by default.** The Clear glass look captures nothing. Only if you choose Live glass, and only while warded, it draws your live desktop through the glass. |
| **Recordings saved** | **None.** Frames go straight to the GPU and are never written to disk. |
| **Camera** | **Off** until you allow it for [Intruder photo](/docs/intruder-photo). Then only when someone keeps touching your locked Mac or fails to unlock it, with photos kept on this Mac. |
| **Microphone** | **Never listened to.** Wardlume mutes it while the ward is up, so voice apps can't be used around the lock. |

## Verify it yourself

Run this in Terminal:

```sh
codesign -d --entitlements - /Applications/Wardlume.app
```

You'll see `com.apple.security.app-sandbox`, `com.apple.security.screen-recording` (so Live glass *can* be turned on), and `com.apple.security.device.camera` (so Intruder photo *can* be turned on; macOS still asks you first for both), and **no** `com.apple.security.network.client` or `network.server`. Without those, the app can't open a connection.

A network monitor such as [LuLu](https://objective-see.org/products/lulu.html) (free) or Little Snitch confirms this in practice: Wardlume itself never connects.

## What goes online: two separate helpers

Updates and license checks are the only exceptions, and neither runs inside Wardlume. Each helper has its own sandbox with network access only, so neither can see your screen, camera or files.

### The updater

- The open-source [Sparkle](https://sparkle-project.org) updater's downloader runs in **its own sandbox**, with network access only.
- It fetches the update feed from Wardlume's website (`wardlume.github.io`, which redirects to `wardlume.shipronin.com`) and, when you install, the update from Wardlume's public GitHub releases.
- Every update is **signed** and checked before it's installed.
- **Nothing about you or your Mac is sent.**

Manage it in **Settings → Advanced → Updates** (see [Update & uninstall](/docs/uninstall)).

### The license helper

Starting with v2.0, **Wardlume License Helper** checks your trial or license with Wardlume's own license server, `license.wardlume.shipronin.com`:
- It connects once to start the free trial, when you activate or remove a key, and about once a week after that. Before you have a license, it also downloads Wardlume's signed license settings from `wardlume.shipronin.com` about once a day.
- It sends an **anonymous ID for your Mac** (a one-way hash of its hardware ID), and, when you activate, your **license key** and **your Mac's name**, so you can tell your Macs apart.
- Your license works **offline for up to 45 days** between checks.

The server stores no IP addresses, Mac names or hardware IDs. See [Privacy](/privacy) for exactly what it keeps, and for how long.

Little Snitch shows Wardlume's built-in network policy, which explains each of these connections.
