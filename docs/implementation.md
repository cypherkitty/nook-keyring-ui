# Prototype implementation

- **Runtime** — the app runs in the browser and uses Svelte with shadcn-svelte controls.
- **Simulation** — one browser demonstrates one vault and its first two devices. Device key generation, encryption, cloud sign-in and cross-device transfer are outside the scope of the prototype. Google Drive and Dropbox are simulated choices. Matching the first device’s provider stands in for connecting the same account.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](../src/App.svelte)
- **Setup screens** — both devices share the same diagram, numbered stepper and action layout. Both screens show all five steps grouped by device. Generating an invitation keeps the sender on 03 with its QR code until the workspace records a new member. The link opens local setup at 04. The receiver keeps the prepared device name in session storage for that invitation and advances to cloud sign-in at 05. Only joining writes membership to the workspace. [SetupWorkspace.svelte](../src/SetupWorkspace.svelte)
- **Vault locations** — the diagram illustrates offline copies and encrypted sync. The separate setup panel reads saved workspace state. [VaultLocations.svelte](../src/VaultLocations.svelte)
- **Join links** — generating a link saves an invitation ID with the selected provider. The URL fragment carries those two values. The QR code is generated in the browser and encodes the same URL as the copy button. On loopback hosts, both use the live prototype so a phone can reach it. The preview opens on the current deployment. Opening it in the same browser exercises the full handoff. In a fresh browser it opens a standalone demo of receiving the default vault. Separate browsers maintain independent demo state. [SecondDevice.svelte](../src/SecondDevice.svelte)
- **Vault copies** — the receiver shows the discovered vault by name, then confirms the copy is available offline once the device joins. [VaultCopy.svelte](../src/VaultCopy.svelte)
- **Dialogs** — confirm workspace resets. [SetupDialog.svelte](../src/SetupDialog.svelte)
- **Persistence** — saves the vault name, account label, invitation ID and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](../src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.
