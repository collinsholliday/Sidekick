# SIDEKICK Safari Web Extension (source)

This folder contains the first browser-extension implementation: an optional floating companion button, an expandable chat panel, and an explicit "Ask SIDEKICK about this page" action.

## Privacy behavior
- The companion UI is injected into pages only after the user enables the extension and grants site access.
- Page text is not collected automatically.
- Clicking **Ask SIDEKICK about this page** explicitly sends the current page title, URL, and up to 5,000 characters of visible text to the SIDEKICK website through a new tab.
- No camera or microphone access is requested.

## Current status
This is WebExtension source, not yet an installable iPhone app. Apple requires a Safari web extension to be packaged inside an iOS app using Xcode before it can be installed in iPhone Safari. The source can also be tested in desktop Chromium/Firefox-compatible browsers after loading the unpacked extension.

## iPhone packaging still required
Create an iOS Safari Web Extension app in Xcode, copy the contents of this folder into the extension's Resources, configure website access as user-controlled, build/sign the containing iOS app, and install it on the iPhone. App Store distribution requires Apple's review and developer program enrollment. This repository does not claim that the extension is already installed on iPhone.

## Files
- `manifest.json`: WebExtension manifest v3
- `content.js`: injected floating companion
- `content.css`: isolated stylesheet placeholder
- `popup.html`: toolbar popup
