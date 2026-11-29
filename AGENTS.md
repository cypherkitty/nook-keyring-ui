# Nook product, architecture and design

Nook is a local-first password manager. A **vault** holds a user’s passwords. A **keyring** is the group of the user’s devices that can each open that same vault offline.

## Product model

- **Why group devices?** The keyring answers “Where can I still open my passwords?” If a laptop and phone belong to one keyring, losing the laptop still leaves the phone with its own encrypted copy of the same vault.
- **What changes membership?** Creating a vault on the laptop adds its first member. Connecting cloud storage gives the vault a sync path. The member count stays at one until the phone joins and gets its own offline copy.
- **What opens on launch?** A new user sees an empty keyring with the action to create a vault on this device. A returning user sees the same keyring with its saved members and any remaining setup action.
- **Prototype scope** — one vault and its first two devices. The product model supports more devices.

## Storage and sync

- **Devices** store the encrypted vault locally. Offline, each opens the last version it received.
- **The user’s own cloud account** holds the encrypted online sync copy. The user chooses and controls that storage.
- **Nook’s web host** serves the application files.
- **Changes flow both ways.** Either device encrypts a change locally and uploads it when online. The other device retrieves it through the same cloud account and updates its own copy.
- **Open production decisions** include key management, device authorization, revocation and conflict resolution.

## Two-step setup

1. **Create the vault on this device.**
   - `ready` · **0 devices** — show both device slots and the vault name field. **Create vault** is immediately available.
   - `local` · **1 device** — fill the first slot with the named offline copy. Keep the second slot outlined.
2. **Link another device through the user’s cloud.**
   - `cloud` · **1 device** — connecting storage identifies the encrypted sync copy. Prompt the user to open Nook on the second device with the same account.
   - `linked` · **2 devices** — fill the second slot with the device’s name and its offline copy from the cloud. Both copies carry the same vault name.

## Main-screen design

- **Group by keyring.** Keep the vault name and device count on one frame, both devices inside and the shared cloud account beneath them. Preserve that grouping on mobile.
- **Show the gain before the click.** The first slot offers offline access here. The second shows where access survives if this device is lost. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** Outline a future copy. Fill a saved copy with its lock, name and offline status. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Say “This device” and “Your cloud account.” Keep provider names out of the UI. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Use dark surfaces, square controls and orange action accents. Omit hero images, slogans, scenario pickers, topology diagrams and separate settings lists.

## Prototype implementation

- **Runtime** — static Svelte app on GitHub Pages, using shadcn-svelte controls.
- **Simulation** — one browser demonstrates both devices. Encryption, password storage, cloud sign-in and cross-device transfer are simulated. The email field identifies the storage account.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](src/App.svelte)
- **Keyring view** — renders device slots, offline copies and the shared cloud connection. [Keyring.svelte](src/Keyring.svelte)
- **Persistence** — saves only the vault name, account label and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.
- **Workspace actions** — allow account changes before the second device joins and require confirmation for reset. [SetupDialog.svelte](src/SetupDialog.svelte)
- **Save failure** — show **This session only** when setup cannot persist.

## Checks for setup changes

- Exercise all four states on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name.
