# Lapse — Minimal Year Progress

<p align="center">
  <img src="icon.svg" alt="Lapse icon" width="72" height="72" />
</p>

<p align="center">
  <strong>An ultra-minimalist New Tab extension that tracks Year, Month, and Day progress — 100% offline.</strong>
</p>

<p align="center">
  <a href="https://lapse-docs.pages.dev/"><strong>Read the Docs →</strong></a>
</p>

<p align="center">
  <a href="https://lapse-docs.pages.dev/"><img src="https://img.shields.io/badge/Docs-lapse--docs.pages.dev-000000?style=flat-square" alt="Documentation" /></a>
  <img src="https://img.shields.io/badge/Manifest-V3-000000?style=flat-square" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Version-2.0.0-111111?style=flat-square" alt="Version 2.0.0" />
  <img src="https://img.shields.io/badge/Offline-100%25-222222?style=flat-square" alt="100% Offline" />
  <img src="https://img.shields.io/badge/Dependencies-Zero-333333?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/License-MIT-444444?style=flat-square" alt="MIT License" />
</p>

---

## Snapshots

### New Tab

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Lapse New Tab Dark Mode](assets/newtab-dark.png) | ![Lapse New Tab Light Mode](assets/newtab-light.png) |

### Settings Popup

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Lapse Popup Dark Mode](assets/popup-dark.png) | ![Lapse Popup Light Mode](assets/popup-light.png) |

---

## Features

- **Year, Month & Day Views** — Track the current year, month, or day with elapsed and remaining time (`DAYS PASSED · DAYS REMAINING` or `H M ELAPSED · H M LEFT`).
- **Quick Scope Switching** — Click the scope label directly on the New Tab page (`2026`, `DECEMBER 2026`, `TUESDAY`) to cycle through views, or pick a view from the toolbar popup.
- **Configurable Precision** — Switch between `0`, `2`, or `4` decimal places, updated every second using `tabular-nums` so digits never jitter.
- **Adaptive Themes** — Choose **Auto** (follows system `prefers-color-scheme`), **Dark** (`#000000`), or **Light** (`#ffffff`). Theme initialization runs synchronously before first paint (`theme-init.js`) to prevent any flash of unstyled content.
- **Dynamic Progress Favicon** — The browser tab icon renders a live circular SVG progress ring that updates with your current progress and theme.
- **Zero Bloat & 100% Offline** — Pure HTML, CSS, and vanilla JavaScript with Manifest V3 (`offline_enabled: true`), no external fonts or scripts, and no network requests.
- **Accessible** — Includes semantic `role="progressbar"` ARIA attributes, keyboard focus outlines, and `prefers-reduced-motion` support.

---

## Documentation

Full documentation is available at [lapse-docs.pages.dev](https://lapse-docs.pages.dev/).

---

## Installation (Load Unpacked)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/akshdeepsingh7/Lapse.git
   ```
2. Open your Chromium-based browser (Chrome, Edge, Brave, Arc) and navigate to:
   ```text
   chrome://extensions
   ```
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the project folder.
5. Open a new tab to see **Lapse** in action, or click the extension icon in your toolbar to customize **Theme**, **View**, and **Decimals**.

---

## Project Structure

```text
.
├── assets/               # README preview snapshots
├── icons/                # Extension PNG icons (16, 32, 48, 128)
├── icon.svg              # SVG icon
├── index.html            # New Tab page
├── manifest.json         # Chrome Extension Manifest V3
├── popup.html            # Extension toolbar popup UI
├── popup.js              # Popup state & storage sync
├── script.js             # Progress calculations, live updates & dynamic favicon
├── style.css             # Minimalist theme-aware styles
├── theme-init.js         # Pre-paint theme loader & storage helper
├── .gitignore
├── LICENSE
└── README.md
```

---

## Privacy & Permissions

Lapse is built with privacy by design:

- **`storage` permission only** — Used strictly to persist your `theme`, `scope`, and `precision` preferences locally via `chrome.storage.local` (with `localStorage` fallback).
- **No analytics, no telemetry, no network calls** — Everything is computed locally on your device.

---

## Author

Made by **Akshdeep Singh** ([@akshdeepsingh7](https://github.com/akshdeepsingh7))

## License

This project is licensed under the [MIT License](LICENSE).
