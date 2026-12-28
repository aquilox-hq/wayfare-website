---
title: Install Wayfare
searchTitle: Install Wayfare on macOS, Windows and Linux
description: Which download to choose on macOS, Windows and Linux, and how to open it the first time.
section: Get started
order: 1
---

Get the file for your system from the [latest release](https://github.com/aquilox-hq/wayfare/releases/latest). Wayfare is free, and there is no account to create.

| System | Download |
|---|---|
| macOS 12 or later, on Apple silicon | `…-macos-arm64.zip` |
| Windows 10 or 11 | `…-windows-x64.zip` |
| Ubuntu 24.04+ or Debian 13+ | `…-linux-amd64.deb` |
| Fedora | `…-linux-x86_64.rpm` |
| Other 64-bit Linux | `…-linux-x86_64.AppImage` |

The builds are not signed yet, so macOS and Windows show a warning the first time. The steps below get past it.

## macOS

1. Unzip the file and move `wayfare.app` to Applications.
2. Open it once. macOS refuses.
3. Go to System Settings → Privacy & Security and choose **Open Anyway**.

Macs with an Intel processor are not supported.

## Windows

1. Unzip the file and run `wayfare.exe`.
2. If SmartScreen appears, choose **More info**, then **Run anyway**.

Wayfare needs the WebView2 runtime, which Windows 11 includes.

## Linux

For Ubuntu or Debian, with the name of the file you downloaded:

```sh
sudo apt install ./wayfare-…-linux-amd64.deb
```

For Fedora:

```sh
sudo dnf install ./wayfare-…-linux-x86_64.rpm
```

For the AppImage, make the file executable, then run it:

```sh
chmod +x wayfare-…-linux-x86_64.AppImage
```

## Next

[Send your first request](/wiki/first-request/), or [bring your work from another tool](/wiki/import-export/).
