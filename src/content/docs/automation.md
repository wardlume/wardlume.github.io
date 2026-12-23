---
title: Automation
description: Launch at login, auto-ward when idle, keeping your Mac awake, and blocking voice apps.
order: 4
icon: timer
summary:
  - "Launch at login: on by default."
  - "Auto-ward when idle: off by default, 1–15 minutes, with a 10-second countdown you can cancel."
  - "Keep awake while locked: on by default. Closing the lid still sleeps the Mac and ends the ward."
  - "Block voice apps while locked: on by default. Apps and calls hear only silence until you unlock."
---

**Settings → Automation** controls what Wardlume does on its own.

## Launch at login

Starts Wardlume quietly in the menu bar when you log in, so the ward and auto-ward are always ready. **On by default.** If you turn it off, Wardlume respects that and won't turn it back on.

If macOS needs your approval, Settings will say so: allow Wardlume in **System Settings → General → Login Items**.

## Auto-ward when idle

Casts the ward after **1–15 minutes** with no keyboard or mouse input. **Off by default.**

- A **10-second countdown** always comes first. Move the mouse or press a key to cancel it.
- It waits during calls, and while a video or presentation keeps the screen awake, and never fires while the screen is locked.
- Pick a time **shorter than your display's sleep timer**, or the display may sleep first.
- There's a quick **Auto-ward** toggle in the menu-bar menu too.

## Keep Mac awake while locked

Stops the display and system from idle-sleeping while the ward is up, so the ward holds and your agents keep running. **On by default.**

- It uses a standard power assertion (like `caffeinate`), released the moment the ward ends.
- **Closing the lid still sleeps the Mac**, and sleep always ends the ward. Wardlume never lets a lock survive sleep.
- With this off, the display can sleep when idle, which ends the ward.

## Block voice apps while locked

Mutes your microphones while the ward is up, so apps that listen, like ChatGPT's Skydive, can't be told to do things on your locked Mac. **On by default.**

- **Calls are muted too.** Your microphone comes back when you unlock.
- **macOS shows a red microphone icon** for as long as the microphone is muted.
- **Siri can still hear.** If Siri opens while your Mac is locked, the macOS lock screen takes over. This is always on. To stop Siri listening at all, turn it off in System Settings.
- A few microphones can't be muted by any app. Test yours if voice control worries you.
- Wardlume never listens or records, and needs no microphone permission.
