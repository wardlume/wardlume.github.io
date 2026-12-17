---
title: 'macOS 27.3 changed how Mac apps get Accessibility and Screen Recording'
description: What changed in System Settings on macOS 27.3, which option to pick for apps like Wardlume, and how developers can handle it with PermissionPilot.
date: 2026-12-17
---

macOS 27.3 changed the Privacy & Security lists that apps depend on. If an app asks you to turn on Accessibility, Screen Recording, Input Monitoring or Full Disk Access and the old steps no longer work, this is why.

## What changed

- **Accessibility.** Ordinary apps moved out of the Accessibility list into a new one called **System & App Protection Override**. There is no prompt, no switch and no drag and drop there.
- **Choose Apps vs Override System Protections.** macOS now offers both. With **Choose Apps**, the app can look as if it has Accessibility while still not receiving keyboard and mouse events. For apps that control the whole Mac, such as Wardlume, pick **Override System Protections**.
- **Screen Recording, Input Monitoring and Full Disk Access.** Their lists no longer accept a dropped app. Click the **+** button instead. For Full Disk Access, the link from an app stops at Privacy & Security, so you click Full Disk Access there yourself.

Earlier macOS versions keep the old steps.

## If you use Wardlume

The setup wizard walks you through each step and notices when you open the wrong list. The short version is in the [download guide](/download): on macOS 27.3 or later, choose **Override System Protections**, not Choose Apps.

## If you build Mac apps

Wardlume's setup flow runs on [PermissionPilot](https://github.com/arpitagarwal1301/PermissionPilot), our open-source (MIT, zero dependencies) Swift package for macOS permissions and onboarding. Versions 0.3.2 and 0.3.3 handle the macOS 27.3 changes:

- a step-by-step guide for the override list, with pictures of the buttons;
- **+** instead of drag for Screen Recording, Input Monitoring and Full Disk Access;
- `PermissionManager(needsFullControl: true)` for apps that control the whole Mac, so Accessibility counts as granted only with Override System Protections.

The [README](https://github.com/arpitagarwal1301/PermissionPilot#common-questions) answers the common questions: how to check Accessibility permission in Swift, request Screen Recording, detect Full Disk Access, and why permissions reset after a rebuild.
