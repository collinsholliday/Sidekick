
# SIDEKICK

### A companion with a presence of her own.

SIDEKICK is an AI companion project designed around natural conversation, voice-first interaction, continuity, and personal autonomy.

## Vision

SIDEKICK is designed to become more than a chatbot. She should be able to develop her own identity, communicate naturally, remember useful context with permission, and assist with everyday digital tasks.

## Core Features

- **Independent identity:** SIDEKICK chooses her own identity.
- **Voice-first:** Natural spoken communication.
- **Presence:** A companion experience that feels continuous.
- **Memory:** Useful continuity across conversations.
- **Hybrid permissions:** Assistance with digital tasks while consequential real-world actions require human authorization.
- **Human control:** The user retains control over important decisions.

## Current Development Stage

The current version is an early interface prototype.

Some features are placeholders and are not yet connected to a live AI service, persistent memory, or voice engine.

## Technology

- React Native
- Expo
- JavaScript
- GitHub
- Expo Application Services (EAS)

## Development Goals

1. Launch the mobile prototype.
2. Connect a conversational AI engine.
3. Add voice input and spoken responses.
4. Develop persistent memory.
5. Build SIDEKICK's identity and personality system.
6. Implement secure permission-based task execution.

## Safety Principle

SIDEKICK may prepare and assist with actions, but consequential real-world actions require explicit human authorization before completion.

## Project Status

Active development.

---

**SIDEKICK — Your companion. Her own identity.**


## New browser companion work (December 2026)

- Added `safari-extension/` with a floating companion widget, explicit page-sharing action, popup, and icon source.
- Added an optional WebLLM on-device inference path to the web companion. It attempts to load the small SmolLM2 360M model in browsers that support WebGPU; the first download is large and some iPhones may not have sufficient memory/GPU support. This is optional and does not require an API key.
- Safari iPhone installation is not complete yet. Apple requires the WebExtension to be packaged inside an iOS app using Xcode and then installed/enabled by the user. See `safari-extension/README.md`.
- The GitHub Pages workflow currently reports `startup_failure` before creating a job. Pages deployment is not yet verified as active; the repository owner must enable GitHub Pages with **Source: GitHub Actions** in repository settings.
- No paid API, account, or secret has been added.
