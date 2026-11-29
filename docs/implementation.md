# Prototype implementation

- **Runtime** — the app runs in the browser and uses Svelte with shadcn-svelte controls.
- **Simulation** — one browser demonstrates one vault and its first two devices. Device key generation, encryption, cloud sign-in and cross-device transfer are outside the scope of the prototype. A provider-neutral demo account picker represents the storage connection. The prototype uses the same saved account label when demonstrating how the second device joins.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](../src/App.svelte)
- **Keyring view** — displays device slots, vault copies and the cloud connection. [Keyring.svelte](../src/Keyring.svelte)
- **Dialogs** — handle cloud account changes and workspace resets. [SetupDialog.svelte](../src/SetupDialog.svelte)
- **Persistence** — saves only the vault name, account label and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](../src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.
