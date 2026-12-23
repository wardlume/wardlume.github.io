---
title: Intruder photo
description: Photograph anyone who keeps touching your locked Mac or fails to unlock it. Photos never leave your Mac.
order: 6.2
icon: camera
summary:
  - "On by default once you allow the camera. Takes a photo after about 10 touches in a minute, or 3 wrong passwords or fingers."
  - "Never covert: the camera light shows, a small note on the ward says so, and people see their own photo."
  - "Photos stay on your Mac and are deleted after 30 days by default (7, 30 or 90)."
---

**Intruder photo** takes a photo with your Mac's camera when someone **keeps touching your locked Mac** or **fails to unlock it**. It's **on by default**, but it can't do anything until you allow the camera. Wardlume asks once, after you unlock, and you can say no. If you turned it off in an earlier version, it stays off.

## What triggers a photo

| Triggers a photo | Never triggers a photo |
|---|---|
| About 10 key presses, clicks or movements within a minute | A brief touch (that's an [intruder reaction](/docs/reactions)) |
| A wrong password or finger about 3 times within a minute | Cancelling the unlock prompt |
| Touch ID locked out after too many tries | Choosing "Use password" |

At most **one photo every 10 seconds** and **10 per lock**. The camera turns on for a second or two to adjust to the light, then turns off.

## Never covert

- The camera's green light always shows while it takes the photo. macOS enforces that.
- A small note at the top of the ward says **"Hands off, or smile for the camera"**. The camera stays off until it takes a photo.
- After a photo, a **"Gotcha!"** card shows people their own picture for 5 seconds.

Both are on by default. To turn them off, use **Settings → Intruder photo → Tell people about the camera**. Some places expect people to be told before they're photographed, so leave it on unless you're sure.

## Turning it on or off

Any of these work, and they all stay in step:
- **Settings → Intruder photo**
- **Intruder photo** in the menu-bar menu
- The optional **Camera** row in the setup wizard. Allowing it is all the feature needs to start.
- **Settings → Overview → Permissions → Camera**, which also links to System Settings → Privacy & Security → Camera if you want to remove the permission entirely.

The switch can't be changed while warded, so nobody at your keyboard can turn it off before guessing.

**Take Test Photo** in Settings checks framing and lighting without locking. The test photo isn't saved.

## Your photos

- **After you unlock**, a card tells you how many photos were taken, with **View Photos**. The menu also shows **Intruder Photos (N new)…**.
- **Settings → Intruder photo** lists them by lock session. Click a photo to open it. You can also **Open in Finder**, **Show in Finder** per session, **Export…** copies to a folder you pick, and **Delete All**.
- **Kept for** 7, 30 (default), or 90 days, or until you delete them.

Photos are JPEG files inside Wardlume's sandboxed container, which macOS protects from other apps. Wardlume has **no internet access**, so they can't leave your Mac (see [Privacy & security](/docs/privacy-security)). To remove them, use **Delete All** in **Settings → Intruder photo** before you uninstall.
