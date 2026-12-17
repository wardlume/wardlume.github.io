---
title: Getting started
description: Install Wardlume, finish the guided setup, and cast your first ward.
order: 1
icon: rocket
summary:
  - "Install from the Download page, then grant Accessibility and Input Monitoring in the setup window."
  - "Press ⌘⇧L to cast the ward; your Mac stays awake behind it."
  - "Unlock with Touch ID, Apple Watch or your password. ⌘⌥Esc → Force Quit always gets you out."
---

Wardlume is a menu-bar app that locks your Mac's keyboard, mouse, and trackpad behind a see-through shield while everything on screen keeps running in view. It's made for **botsitting**: leaving an AI coding agent (Claude Code, Codex, Cursor, …) working while you step away.

## 1. Install

Get the installer from the [Download](/download) page and open it. The page also has the `.dmg`.

## 2. Finish the guided setup

On first launch, a setup window asks for two permissions, Accessibility and Input Monitoring, plus two optional ones you can skip (Screen Recording for the Live glass look, Camera for Intruder photo), one at a time. Each one deep-links to the right System Settings pane and checks itself off live as you grant it. Some grants only apply after a relaunch, so the wizard offers **Quit & Reopen** when needed.

> **On macOS 27.3 or later?** When System Settings asks, choose **Override System Protections**, not Choose Apps. With Choose Apps, Wardlume can't block your keyboard and mouse.

Why each permission is needed: [Permissions](/docs/permissions).

## 3. Cast your first ward

1. Press **⌘⇧L** from anywhere, even while typing in your IDE, or choose **Activate Ward** from the menu-bar icon.
2. The see-through "Input locked" screen rises over your displays. The screen stays readable; input is locked. Prefer the animated refracting glass? Pick **Live glass** in **Settings → Overview → Ward look**.
3. Walk away. Your Mac stays awake, so the ward holds and your agent keeps running.

## 4. Unlock

- **Touch ID:** rest your finger on the sensor, or press **⌘⇧U** and then use Touch ID.
- **Apple Watch:** tap any key, then double-press the watch's side button ([set it up](/docs/unlocking#apple-watch)).
- **Password:** press **⌘⇧U**, then choose *Use Password…*.

> Stuck? **⌘⌥Esc → Force Quit Wardlume** always works, because macOS reserves that shortcut. See the [Safety guide](/safety).

## Next

- Pick your intruder reaction: [Intruder reactions](/docs/reactions)
- Auto-ward when idle and launch at login: [Automation](/docs/automation)
- Multiple monitors: [Displays & gestures](/docs/displays)
- Guides: [Lock your Mac while Claude Code runs](/for-claude-code), [Lock only the keyboard and mouse](/lock-mac-keyboard) and [Wardlume vs the macOS lock screen](/vs-mac-lock-screen)
