---
title: Privacy & security
description: What Wardlume can reach, how to verify it can't go online, and how updates work.
order: 6.5
icon: shield
summary:
  - "The app can’t reach the internet: macOS blocks it, with no network entitlement."
  - "No screen capture by default, no recordings saved, camera off unless you turn on Intruder photo."
  - "Only the separate, sandboxed updater goes online, and it sends nothing about you."
---

**Settings → Privacy & security** shows what Wardlume can reach. It reads these facts live from the app itself. You can also open it from the **Privacy ›** button at the top of Overview.

| | |
|---|---|
| **Internet access** | **Blocked by macOS.** Wardlume runs in Apple's App Sandbox with no network entitlement, so macOS refuses every connection it tries. |
| **Screen capture** | **None by default.** The Clear glass look captures nothing. Only if you choose Live glass, and only while warded, it draws your live desktop through the glass. |
| **Recordings saved** | **None.** Frames go straight to the GPU and are never written to disk. |
| **Camera** | **Off** unless you turn on [Intruder photo](/docs/intruder-photo). Then only on a failed unlock, with photos kept on this Mac. |

## Verify it yourself

Run this in Terminal:

```sh
codesign -d --entitlements - /Applications/Wardlume.app
```

You'll see `com.apple.security.app-sandbox`, `com.apple.security.screen-recording` (so Live glass *can* be turned on), and `com.apple.security.device.camera` (so Intruder photo *can* be turned on; macOS still asks you first for both), and **no** `com.apple.security.network.client` or `network.server`. Without those, the app can't open a connection.

A network monitor such as [LuLu](https://objective-see.org/products/lulu.html) (free) or Little Snitch confirms this in practice: Wardlume itself never connects.

## What goes online: only the updater

Updates are the one exception, and they don't run inside Wardlume:
- The open-source [Sparkle](https://sparkle-project.org) updater's downloader runs in **its own sandbox**, with network access only.
- It fetches the update feed from Wardlume's website (`wardlume.github.io`, which redirects to `wardlume.shipronin.com`) and, when you install, the update from Wardlume's public GitHub releases.
- Every update is **signed** and checked before it's installed.
- **Nothing about you or your Mac is sent.**

Little Snitch shows Wardlume's built-in network policy, which explains each of these connections.

Manage it in **Settings → Advanced → Updates** (see [Update & uninstall](/docs/uninstall)).
