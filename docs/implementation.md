# Prototype implementation

- **Runtime** — the app runs in the browser and uses Svelte with shadcn-svelte controls.
- **Simulation** — one browser demonstrates one vault and its first two devices. Device key generation, encryption, cloud sign-in and cross-device transfer are outside the scope of the prototype. Google Drive and Dropbox are simulated choices. Matching the first device’s provider stands in for connecting the same account.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](../src/App.svelte)
- **Keyring view** — shows the vault’s offline access list. The setup button creates the first device entry. Each member has a device icon and an offline-copy label. The cloud control gains a locked-file mark after an account is connected. [Keyring.svelte](../src/Keyring.svelte)
- **Join links** — generating a link saves an invitation ID with the selected provider. The URL fragment carries those two values. Opening it in the same browser exercises the full handoff. In a fresh browser it opens a standalone demo of receiving the default vault. Separate browsers maintain independent demo state. [SecondDevice.svelte](../src/SecondDevice.svelte)
- **Vault copies** — the receiver shows the discovered vault by name, then confirms the copy is available offline once the device joins. [VaultCopy.svelte](../src/VaultCopy.svelte)
- **Dialogs** — confirm workspace resets. [SetupDialog.svelte](../src/SetupDialog.svelte)
- **Persistence** — saves the vault name, account label, invitation ID and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](../src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.
