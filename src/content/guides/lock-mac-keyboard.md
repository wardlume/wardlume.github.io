---
title: Lock your Mac's keyboard and mouse, keep the screen on
label: Keyboard lock
order: 2
description: macOS can lock the whole screen but not just the keyboard, mouse and trackpad. Here's how to lock input while your apps keep running in view.
---

macOS can't lock only your Mac's keyboard and mouse: its lock screen always hides the display too. [Wardlume](/) locks the keyboard, mouse and trackpad and keeps the screen visible, so you can still watch an AI agent, a build or test run, a render or a big download.

## How to lock your Mac keyboard and mouse

1. [Download Wardlume](/download) and open the installer. Every feature is free during the trial.
2. Allow **Accessibility** and **Input Monitoring** when the setup window asks. On macOS 27.3 or later, choose **Override System Protections**.
3. Press **⌘⇧L**. The keyboard, mouse and trackpad lock, and the screen stays visible.
4. To unlock, use Touch ID or your Apple Watch, or press **⌘⇧U** and enter your password.

## What macOS gives you

macOS has several ways to lock your Mac:

- **Lock Screen**: press **⌃⌘Q**, or choose it from the Apple menu.
- A **hot corner** set to Lock Screen.
- A **screen saver** that asks for your password.

All three do the same thing. They lock input and hide the screen behind the login window. macOS has no setting that locks only the keyboard, mouse and trackpad while the screen stays visible.

## Lock input, keep the screen: Wardlume

Wardlume is a menu-bar app that does exactly that. Press **⌘⇧L** and a see-through ward covers the screen:

- **The keyboard, mouse and trackpad are locked.** System gestures such as Mission Control, Spaces and Launchpad swipes are blocked too.
- **The screen stays readable.** The default Clear glass is a see-through window and needs no Screen Recording permission. The animated Live glass is optional.
- **Every monitor is locked**, and the ward shows on the one you cast it from. Unplugging a monitor never unlocks your Mac.
- **Your Mac stays awake** while the ward is up, so whatever is running keeps running.
- **Only you can unlock it**, with Touch ID, your Apple Watch or your password.

<img src="/img/ward-blocked-touch.webp" alt="Wardlume blocking a touch: work stays visible behind the Input locked label, and a red badge reads Press Shift-Command-U to unlock" width="1600" height="1000" loading="lazy" />

Wardlume needs two macOS permissions, Accessibility and Input Monitoring, to lock input and notice when someone touches it. [Permissions](/docs/permissions) explains each one.

## How it differs from keyboard-cleaning apps

Keyboard-cleaning utilities block the keys for a quick wipe. Wardlume is made to stay locked for as long as you're away, so it takes real authentication to unlock. It also keeps the Mac awake, and can react when someone tries to use it.

## There's always a way out

**⌘⌥Esc → Force Quit Wardlume** always works, because macOS reserves that shortcut. Sleep also ends the ward. The [Safety guide](/safety) lists every exit.
