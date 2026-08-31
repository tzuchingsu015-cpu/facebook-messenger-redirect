# Facebook Focus - Messenger Only

A lightweight browser extension that redirects facebook.com to Messenger and blocks the news feed, so you can use Messenger without getting pulled into the feed.

## What it does

- Redirects `facebook.com` / `www.facebook.com` traffic toward Messenger.
- Blocks the Facebook news feed.

## Installation (Chrome / Edge)

This is an unpacked Manifest V3 extension — no build step or dependencies required.

1. Download or clone this repository:
   ```
   git clone https://github.com/tzuchingsu015-cpu/facebook-messenger-redirect.git
   ```
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. The extension is now active — visiting facebook.com will apply the redirect/block behavior.

## Files

- `manifest.json` — extension manifest (permissions, background/content script registration).
- `background.js` — service worker handling navigation redirects.
- `content.js` — content script injected into Facebook pages to block the news feed.
- `icon16.png`, `icon48.png`, `icon128.png` — extension icons.

## Permissions

The extension requests `webNavigation` and `tabs` permissions, and host permissions for `facebook.com`, to detect and redirect Facebook navigation.
