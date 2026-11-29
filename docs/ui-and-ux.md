# Nook UI and UX

Open directly on the keyring. Keep it visible as the first vault is created and the second device joins.

## Two-step setup

1. **Generate the first device’s key pair.** Nook automatically creates the keyring and local vault in the same setup action.
   - `ready` · **0 devices** — show both device slots and the vault name field. Offer one action to set up this device.
   - `local` · **1 device** — show this device as the first keyring member with its named offline copy. Keep the second slot outlined.
2. **Link another device through the user’s cloud.**
   - `cloud` · **1 device** — connecting storage identifies the encrypted sync copy. Prompt the user to open Nook on the second device with the same account.
   - `linked` · **2 devices** — fill the second slot with the device’s name and its offline copy from the cloud. Both copies carry the same vault name.

## Main-screen design

- **Group by keyring.** Keep the vault name and device count on one frame, both devices inside and the owner’s cloud account beneath them. Preserve that grouping on mobile.
- **Show the gain before the click.** The first slot offers offline access here. The second shows where access survives if this device is lost. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** Outline a future copy. Fill a saved copy with its lock, name and offline status. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Say “This device” and “Your cloud account.” Keep provider names out of the UI. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Use dark surfaces, square controls and orange action accents. Omit hero images, slogans, scenario pickers, topology diagrams and separate settings lists.

## Interface implementation

- **Components.** Use Svelte and shadcn-svelte. The keyring view renders device slots, offline copies and the connection to personal cloud storage. [Keyring.svelte](../src/Keyring.svelte)
- **Workspace actions.** Allow account changes before the second device joins. Ask for confirmation before resetting the workspace. [SetupDialog.svelte](../src/SetupDialog.svelte)
- **Save failure.** Show **This session only** when setup cannot persist.

## Checks for setup changes

- Exercise all four states on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name.
