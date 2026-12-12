---
title: How to keep your Mac awake while AI agents run
description: Sleep pauses Claude Code, Codex and every other agent mid-task. Ways to keep a Mac awake, from caffeinate to energy settings, and what closing the lid does.
date: 2026-12-12
---

You come back to your desk expecting a finished task, and find the agent stopped halfway. Your Mac went to sleep.

A sleeping display is harmless: the screen goes dark, and everything keeps running. **System sleep** is different. It pauses every process, including Claude Code, Codex, Cursor's agent and whatever build they started, until you wake the Mac.

Here are the ways to keep a Mac awake while an agent works.

## 1. caffeinate, built into macOS

`caffeinate` is a Terminal command that keeps the Mac awake for as long as it runs.

```sh
caffeinate -i          # no idle sleep until you press Ctrl-C
caffeinate -i claude   # no idle sleep while this command runs
caffeinate -i -w 1234  # no idle sleep until process 1234 exits
```

`-i` prevents idle system sleep. Add `-d` to keep the display on as well. When the command ends, normal sleep comes back.

## 2. Energy settings

To stop the Mac from sleeping when the display turns off:

- **MacBook:** System Settings → Battery → Options → *Prevent automatic sleeping on power adapter when the display is off*. This applies only on power.
- **Desktop Mac:** System Settings → Energy → *Prevent automatic sleeping when the display is off*.

The exact wording varies a little between macOS versions. This setting is permanent until you change it back, which suits a Mac that always runs agents.

## 3. Mind the lid

Closing a MacBook's lid sleeps it, whatever `caffeinate` says. The exception is clamshell mode: lid closed, on power, with an external display connected. If you're on the laptop alone, leave the lid open.

## 4. Awake and locked: Wardlume

Keeping the Mac awake leaves one problem: anyone can walk up and type into the agent's prompt. [Wardlume](/) handles both at once. Press **⌘⇧L** and it locks the keyboard, mouse and trackpad behind a see-through ward. It also holds the same kind of power assertion as `caffeinate`, only while the ward is up. The agent keeps working in view, and nobody can touch it. Closing the lid still sleeps the Mac and ends the ward, on purpose.

More: [Lock your Mac while Claude Code runs](/for-claude-code).

## Quick reference

| Goal | Use |
|---|---|
| Keep awake for one task | `caffeinate -i <command>` |
| Always stay awake on power | Energy or Battery settings |
| Laptop with the lid closed | Clamshell mode: power and an external display |
| Awake, and nobody can type | Wardlume |
