---
title: Your files
searchTitle: Where Wayfare keeps your files
description: Where Wayfare keeps your work, what is encrypted, and how to back it up or put it in git.
section: Your data
order: 1
---

Requests, environments, history and test runs are kept in a `wayfare` folder on your computer:

| System | Folder |
|---|---|
| macOS | `~/Library/Application Support/wayfare` |
| Windows | `%AppData%\wayfare` |
| Linux | `~/.config/wayfare` |
| Linux, as a Flatpak | `~/.var/app/com.aquilox.wayfare/config/wayfare` |

The [privacy policy](/wiki/privacy/) lists everything in it.

## Collections and git

Collections are in the `collections` folder. Each request is a YAML file that is easy to read and compare, so a collection's folder can go in a git repository. If a file changes outside the app, such as after `git pull`, you see the change when you return to Wayfare's window.

**Before you commit, look for secrets.** URLs, headers and bodies are saved as you typed them. Use a `{{variable}}` for anything private.

Do not commit the whole `wayfare` folder: it holds the key described below.

## Secrets

Two kinds of values are encrypted:

- environment variables that you mark as **Secret**
- tokens, passwords and keys that you type in a saved request's sign-in, which are kept apart from the request's file

Everything else in an environment is plain text.

The key is `secrets.key`, in the same folder. It protects a file that you share or copy alone, not against someone who can read the whole folder. Never share it.

## Back up

Close Wayfare and copy the whole `wayfare` folder somewhere private. Include `secrets.key`, as Secret values cannot be read without it.
