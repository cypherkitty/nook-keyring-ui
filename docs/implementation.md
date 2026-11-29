# Prototype implementation

- **Runtime** — the app runs in the browser and uses Svelte with shadcn-svelte controls.
- **Simulation** — one browser demonstrates one vault and its first two devices. Device key generation, encryption, cloud sign-in and cross-device transfer are outside the scope of the prototype. Google Drive and Dropbox are simulated choices. Matching the first device’s provider stands in for connecting the same account.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](../src/App.svelte)
- **Keyring view** — shows the vault’s offline access list. Each linked device appears as a key on one ring. The first key is the setup control. The cloud control gains a locked-file mark after an account is connected. [Keyring.svelte](../src/Keyring.svelte)
- **Joining** — the demo link opens a separate receiver at `#second-device`. Existing links to `#keyring/phone-preview` open the same screen. Connecting storage and reloading the main workspace keep the local vault in view. [SecondDevice.svelte](../src/SecondDevice.svelte)
- **Vault copies** — the receiver shows the discovered vault by name, then confirms the copy is available offline once the device joins. [VaultCopy.svelte](../src/VaultCopy.svelte)
- **Dialogs** — confirm workspace resets. [SetupDialog.svelte](../src/SetupDialog.svelte)
- **Persistence** — saves only the vault name, account label and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](../src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.
