---
title: Lock your Mac while Claude Code runs
label: For Claude Code
order: 1
description: Claude Code keeps working while you step away, as long as your Mac stays awake and nobody touches it. Here's how to leave it running safely.
---

You start a long task in Claude Code. It will spend the next half hour reading files, running tests and fixing what breaks. You want to step away, but you don't want to stop the agent or leave your Mac open.

## Does Claude Code keep running when your Mac is locked?

Yes, as long as the Mac stays awake. Locking the screen (**⌃⌘Q**) doesn't stop anything: Claude Code, your terminal and its tests keep going behind the login window. What pauses them is **sleep**. When the Mac sleeps, every process stops where it is, the agent included, until you wake it.

So when you walk away from a running agent, three things can go wrong:

- **Sleep.** Depending on your energy settings, an idle Mac can go to sleep and pause the agent mid-task.
- **Hands.** A colleague, a child or a cat touches the keyboard. A stray keystroke lands in the agent's prompt, or answers a "Do you want to proceed?" question for you.
- **No view.** The lock screen hides the work, so you can't glance at progress from across the room.

## Why not just lock the screen?

The lock screen solves the hands problem, but it hides your work and doesn't keep the Mac awake. The [side-by-side comparison](/vs-mac-lock-screen) covers the details.

## Leave Claude Code running with Wardlume

Wardlume is a menu-bar app that locks the keyboard, mouse and trackpad behind a see-through shield. We call it **botsitting**: the agent keeps working in full view, and nobody can touch it.

<img src="/img/ward-agent-running.webp" alt="A coding agent running tests in Terminal, still readable behind Wardlume's see-through ward with the Input locked label" width="1600" height="1000" loading="lazy" />

1. Start the task in Claude Code, in your terminal or IDE.
2. Press **⌘⇧L**. A see-through ward rises over the screen. Input is locked, and the screen stays readable.
3. Walk away. Wardlume keeps the Mac awake while the ward is up, so Claude Code keeps working.
4. When you're back, rest a finger on Touch ID or double-press your Apple Watch's side button. You can also press **⌘⇧U** and use your password.

You're exactly where you left off, with the agent's output on screen.

## Good to know

- **Keep the lid open.** Closing a MacBook's lid still sleeps it, and sleep ends the ward. That's deliberate: a lock never outlives sleep.
- **Forget to lock?** Turn on [Auto-ward when idle](/docs/automation). It casts the ward after 1–15 minutes without input, with a 10-second countdown first.
- **Several monitors?** Input is locked on all of them. The other monitors can [stay visible](/docs/displays), so you can keep an eye on logs or a second agent.
- **Someone tried anyway?** Wardlume can show a [reaction](/docs/reactions) and, if you allow the camera, take an [intruder photo](/docs/intruder-photo).
- **Stuck?** **⌘⌥Esc → Force Quit** always works, because macOS reserves that shortcut. See the [Safety guide](/safety).

## Works with Codex, Cursor and any other agent

Wardlume doesn't care what's running. It locks input for the whole Mac while every app keeps working on screen, so the same steps work for Codex, Cursor's agent, Gemini CLI, Aider, or a long build or render.
