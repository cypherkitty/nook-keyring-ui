# Nook product, architecture and design

## What is Nook?

Nook is a local-first password manager. A **personal cluster** is a group of devices that belong to one person. A **keyring** links those devices. Each device keeps an encrypted copy of the same vault and can open it offline.

The first device can create a vault locally. To link another device, the owner connects their **personal cloud storage** account. The account stores the keyring and an encrypted copy of the vault. Linked devices sync changes through that account when they’re online.

- **Device keys.** Each device generates its own key pair and keeps its private key.
- **Keyring.** A keyring is a Nook account. It lists the public key of each device in the cluster. When a phone joins a laptop’s cluster, the keyring holds both public keys.
- **Vaults.** Each vault is an encrypted YAML file. If a laptop is lost, a linked phone can still open its own copy.
- **Personal cloud storage.** Examples include Dropbox, Google Drive and iCloud Drive.

## Vault file format

The YAML file contains two kinds of data.

1. **An encrypted copy of the data encryption key (DEK) for each keyring member.** Each copy contains the same vault DEK encrypted with that device’s public key.
2. **Encrypted password records.** The vault’s DEK encrypts the password records. All members use the same encrypted records.

To open its local vault, a device uses its private key to decrypt its copy of the DEK, then uses the DEK to decrypt the records.

## Storage and sync

- **Devices** store the encrypted vault locally. Offline, each opens the last version it received.
- **Changes flow both ways.** Either device encrypts a change locally and uploads it when online. The other device retrieves it through the same cloud account and updates its own copy.
- **Open production decisions** include how to authorize a new device, revoke a device and resolve conflicting vault edits.

## Two-step setup

1. **Create the vault on this device.**
   - `ready` · **0 devices** — show both device slots and the vault name field. **Create vault** is immediately available.
   - `local` · **1 device** — fill the first slot with the named offline copy. Keep the second slot outlined.
2. **Link another device through the user’s cloud.**
   - `cloud` · **1 device** — connecting storage identifies the encrypted sync copy. Prompt the user to open Nook on the second device with the same account.
   - `linked` · **2 devices** — fill the second slot with the device’s name and its offline copy from the cloud. Both copies carry the same vault name.

## Main-screen design

- **Group by keyring.** Keep the vault name and device count on one frame, both devices inside and the owner’s cloud account beneath them. Preserve that grouping on mobile.
- **Show the gain before the click.** The first slot offers offline access here. The second shows where access survives if this device is lost. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** Outline a future copy. Fill a saved copy with its lock, name and offline status. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Say “This device” and “Your cloud account.” Keep provider names out of the UI. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Use dark surfaces, square controls and orange action accents. Omit hero images, slogans, scenario pickers, topology diagrams and separate settings lists.

## Prototype implementation

- **Loading the app.** When someone opens Nook, the browser downloads the app from GitHub Pages and runs it on the device. The interface uses Svelte and shadcn-svelte.
- **Simulation** — one browser demonstrates one vault and its first two devices. Device key generation, encryption, cloud sign-in and cross-device transfer are outside the implemented UI. The email field identifies the storage account.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](src/App.svelte)
- **Keyring view** — renders device slots, offline copies and the connection to personal cloud storage. [Keyring.svelte](src/Keyring.svelte)
- **Persistence** — saves only the vault name, account label and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.
- **Workspace actions** — allow account changes before the second device joins and require confirmation for reset. [SetupDialog.svelte](src/SetupDialog.svelte)
- **Save failure** — show **This session only** when setup cannot persist.

## Checks for setup changes

- Exercise all four states on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name.
