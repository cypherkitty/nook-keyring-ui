# Prototype implementation

- **Runtime** — the app runs in the browser and uses Svelte with shadcn-svelte controls.
- **Simulation** — one browser demonstrates one vault and its first two devices. Device key generation, encryption, cloud sign-in and cross-device transfer are outside the scope of the prototype. A provider-neutral demo account picker represents the storage connection.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](../src/App.svelte)
- **Keyring view** — displays device slots, vault copies and the cloud connection. [Keyring.svelte](../src/Keyring.svelte)
- **Phone preview** — connecting storage switches the active device to the receiver at `#keyring/phone-preview`. It also supports the existing `#second-device` route. Both use the same account check and join action. [SecondDevice.svelte](../src/SecondDevice.svelte)
- **Vault copies** — local, cloud and phone copies share one visual component and vault name. [VaultCopy.svelte](../src/VaultCopy.svelte)
- **Dialogs** — handle cloud account changes and workspace resets. [SetupDialog.svelte](../src/SetupDialog.svelte)
- **Persistence** — saves only the vault name, account label and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](../src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.
