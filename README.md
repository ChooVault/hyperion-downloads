# Hyperion

A PDF app for your desktop that keeps your files on your computer. No account, no upload, no
tracking. For Windows 11, macOS 13 and later, and Linux.

### [Download the latest version](https://github.com/ChooVault/hyperion-downloads/releases/latest)

![Retyping a line directly on the page, with notes about the document in the margin](screenshots/page.png)

## Which file do I need?

Open the [download page](https://github.com/ChooVault/hyperion-downloads/releases/latest) and
pick the file for your system under "Assets":

| Your computer | File that ends in |
|---|---|
| Windows 11 | `_x64-setup.exe` |
| Mac, Apple silicon or Intel | `_universal.dmg` |
| Debian 12+, Ubuntu 22.04+, Linux Mint | `_amd64.deb` |
| Fedora | `.x86_64.rpm` |
| Other Linux, or without installing | `_amd64.AppImage` |

You can ignore `latest.json`, the `.app.tar.gz` and the "Source code" files. The first two are for
the built-in updates, and the source files only contain this page. The Linux versions need a
64-bit Intel or AMD processor.

## Install

Windows and macOS show a warning the first time, because Hyperion does not have a paid
developer certificate yet. Only continue if you downloaded the file from this page.

### Windows

1. Run the downloaded file.
2. If Windows shows "Windows protected your PC", click "More info", then "Run anyway".
3. Start Hyperion from the Start menu.

It installs for your user only and needs no admin rights.

### macOS

1. Open the `.dmg` and drag Hyperion into Applications.
2. Start it once. macOS blocks it.
3. Go to System Settings, Privacy & Security, scroll down and click "Open Anyway". You only do
   this once.

### Linux

Run the line for your file in the folder you downloaded it to:

```sh
sudo apt install ./hyperion-pdf_*_amd64.deb      # Debian, Ubuntu, Mint
sudo dnf install ./hyperion-pdf-*.x86_64.rpm     # Fedora
chmod +x hyperion-pdf_*.AppImage                # AppImage, then start it
```

### Coming from Pagewright?

Hyperion is the new name of Pagewright. Version 0.1.0 offers the update by itself if you allowed
it to look for new versions. Your settings, workflows and recent files stay. On Windows and with
the `.deb` or `.rpm`, Hyperion replaces the old app. On a Mac and with the `.AppImage`, the updated
file keeps its old name, for example `Pagewright.app`. You can rename it.

## What it does

You work directly on the page:

- **Click a line and type** to change it. Font and size stay the same.
- **Select text** to redact, highlight or copy it. Redacting deletes the text from the file, it
  does not just cover it.
- **Click an empty spot** to add text, a signature or a stamp.
- **Fill in forms** right where the fields are.
- **Scan paper** from your printer or scanner straight into a PDF.
- **Press Ctrl+K** (⌘K on a Mac) to find any of the 58 tools, or any text in the document.

| Select text | Find tools and text |
|---|---|
| ![Selected text with the actions redact, highlight and copy](screenshots/selection.png) | ![Search field with results from the document and the tools](screenshots/search.png) |
| **Fill in forms** | **Dark theme, in German** |
| ![Form being filled in on the page](screenshots/form.png) | ![Hyperion with the dark theme and German interface](screenshots/dark-german.png) |

### Scanning

Click the scan button next to "Open", pick your scanner and collect the pages, from the glass or the
document feeder.

![Scan window with three pages from the document feeder](screenshots/scan.png)

| System | Scanners that should work |
|---|---|
| Windows | every scanner with a Windows driver, over USB or network |
| macOS and Linux | scanners on the network that support AirScan (eSCL) |

On macOS and Linux, scanners connected by USB only and many older Brother models do not work.
Scanning is new in 0.3.0 and has not been tested with many devices. If yours does not work, please
[open an issue](https://github.com/ChooVault/hyperion-downloads/issues/new) with its model.

There is also:

- **Pages:** merge, split, rotate, reorder, crop, resize
- **Convert:** images, Word, Excel, PowerPoint, Markdown, HTML, text, PDF/A
- **Scans:** text recognition, straighten, clean up
- **Protect and sign:** passwords, digital signatures with your own certificate
- **The rest:** compress, repair, compare two versions, run the same steps on many files

The interface is in English and German. Importing Word, Excel and PowerPoint files needs
[LibreOffice](https://www.libreoffice.org), which is free.

## Your files stay with you

Hyperion works without an internet connection. It goes online for two things, and only if you
want them:

- **Updates:** it asks on first start whether it may look for new versions. If you say yes, it
  tells you when there is one and installs it with one click. You can turn this off at any time.
- **More languages for text recognition:** downloaded when you click on one. German and English
  are included.

Scanning stays on your own network: the pages go straight from the scanner to your computer.

Neither download sends anything about you or your documents. As with any download, the server sees your IP
address.

## Good to know

- Changing text works line by line. The rest of the paragraph does not move along.
- Text in a scan can be redacted, but not rewritten.
- Text and signatures you have placed cannot be moved. Undo and place them again.
- The original file is never overwritten without asking.

## Something not working?

[Open an issue](https://github.com/ChooVault/hyperion-downloads/issues/new) and say which system
you use, which version of Hyperion, and what you did. Issues are public, so please do not attach
private documents.
