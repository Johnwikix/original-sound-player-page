# FAQ

---

## 1. Can't download the app from Microsoft Store?

1. Download the test builds from **[GitHub Releases](https://github.com/Johnwikix/original-sound-hq-player/releases)** (provided free of charge, for testing and evaluation only).
   - The zip contains a self-signed `.msix`; install it with the bundled script: extract the zip and run `powershell -ExecutionPolicy Bypass -File .\Install.ps1` in the extracted folder (it installs the certificate and deploys the app automatically; confirm the UAC prompt; add `-Force` when upgrading).
   - Or trust the certificate manually: double-click the `.cer` → "Install Certificate" → store location "Local Machine" → check "Place all certificates in the following store" → select "Trusted People", then double-click the `.msix` to install.
2. Or visit **[https://store.rg-adguard.net](https://store.rg-adguard.net)**, enter the app's store link (https://apps.microsoft.com/detail/9NFW1RPPT999), and download the offline `.msix` installer package.
3. Or build directly from source: clone **[the source repository](https://github.com/Johnwikix/original-sound-hq-player)** and compile it yourself following the instructions in the repo (the source code is licensed under AGPL-3.0).

---

## 2. App won't launch?

1. First, check if your system meets the minimum requirements: Windows 10, version 2004 or later.
2. If you meet the requirements, try downloading the dependencies for your x64 architecture from **[C++ Runtime packages for Desktop Bridge](https://learn.microsoft.com/en-us/troubleshoot/developer/visualstudio/cpp/libraries/c-runtime-packages-desktop-bridge)** and **[Latest Windows App SDK Downloads](https://learn.microsoft.com/zh-cn/windows/apps/windows-app-sdk/downloads)**. Make sure you install them with administrator privileges.
3. If the problem persists, press `Win + R` to open the Run dialog and enter `%USERPROFILE%\Documents\OriginalSoundPlayer\Logs` to navigate to the log directory and inspect the crash log.

---

## 3. Missing font icons on Windows 10?

1. Download the icons and fonts from **[https://aka.ms/SegoeFluentIcons](https://aka.ms/SegoeFluentIcons)** and **[https://aka.ms/segoemdl2](https://aka.ms/segoemdl2)**.

---

## 4. Acrylic effects aren't working?

1. Check if **Transparency effects** is enabled in your system settings under **Accessibility**.
2. If you have custom system beautification software installed, it may be causing a conflict. Try uninstalling it.

---

## 5. Music isn't showing up after I add a folder?

1. Confirm that you actually clicked **Select Folder**.![](pic/QA5.png)
2. You can also drag and drop the folder onto the page.

---

## 6. How do I transfer music to an Android phone or a Walkman?

1. Connect the device, then pick it in the device drop-down at the top of the library page. Removable disks and drive-less Android phones (MTP internal storage and SD cards) are both listed.
2. Select tracks, right-click and choose "Send to USB Device" → pick the device → choose how to send: the original format, or a transcode to WAV, FLAC, ALAC, MP3, AAC, OGG or OPUS (with a bitrate choice for lossy formats).
3. Original, translation and pronunciation lyrics are written next to the audio; transcoding failures fall back to the original format.
4. Target paths are checked before writing. Files that would conflict with same-named content from another source are skipped with a notice instead of being overwritten.
5. After the transfer, the affected songs are marked as present on the device. Scanning the device again also imports the music it already holds.

> The phone must stay unlocked with USB file transfer authorized; some models also require USB debugging to be enabled in the developer options.

---

## 7. How do I add a WebDAV music source?

1. In the "Add Folder" page, choose WebDAV from the source menu, fill in the server address, account and password (leave the account empty for anonymous access), then click "Save and Scan".
2. Once connected, pick the folder that holds your music in the directory browser. The player scans it incrementally, reads title, artist, album and embedded cover art automatically, and matches same-named `.lrc` lyrics.
3. Remote tracks stream over HTTP Range and resume from the last position after a drop. An optional audio cache with a size limit keeps fully cached tracks playable offline.
4. HTTPS self-signed certificates require fingerprint confirmation before connecting. Offline sources are marked live and dimmed, and online-only actions are disabled automatically.

> Remote folders are read-only and plain HTTP is not encrypted — prefer HTTPS.

---

## 8. What happens when the same song has several files?

1. Duplicate files with matching title, album and artist credits are grouped automatically as multiple versions of one song. The library shows a single entry, and audio files are never deleted or rewritten.
2. The "Versions" page in song details lists every version in the group and lets you set a preferred one, link existing versions, or split a version into a standalone song — the last grouping action can be undone.
3. Versions whose files are missing are greyed out and can be removed without affecting the song's favorites, playlist entries, or shared lyrics.
4. Normal playback prefers an available local file, then a fully cached or online copy, and picks the higher-quality source among equivalents. A specific version can also be played directly from the details view.

---

## 9. What is the difference between the trial and the full version?

1. Starting with v1.2.3.0 the Microsoft Store channel is paid: installing starts a free trial with every feature available (trial length as shown on the Store listing).
2. What happens after the trial ends depends on the channel: the Microsoft Store build is blocked from launching by the Store trial policy, while the GitHub Release build (and self-built versions) keeps playing your local music.
3. Core playback, the 10-band equalizer, and the remaining DSP effects (loudness normalization, unified preamp, channel and headphone effects) stay free.
4. The full version unlocks: convolution correction, DSD bitstream output (DoP and Native), 5.1 multichannel PCM output, and Atmos (E-AC-3/JOC) HDMI bitstream passthrough.
5. Builds obtained outside the Microsoft Store cannot verify a Store license and are treated as unlicensed in the same way; use the Microsoft Store version to access the full-version features.

---

## 10. How to contact the developer?

- Email: dannypan9709@foxmail.com
- QQ groups: group 1 `1009034363`, group 2 `1033738779`
