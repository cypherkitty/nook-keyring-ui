# Nook local keyring

Nook is a local-first password manager. A **personal cluster** is a group of devices that belong to one person. A **keyring** links those devices. Each device keeps an encrypted copy of the same vault and can open it offline.

During local setup, the first device generates its own key pair. Nook automatically creates the keyring and the first vault. To link another device, the owner connects their **personal cloud storage** account. The account stores the keyring and an encrypted copy of the vault. Linked devices sync changes through that account when they’re online.

Each device generates its own key pair. A **keyring** is a Nook account. It lists the public keys of all devices in the cluster. Each **vault** is an encrypted YAML file containing password records encrypted with a data encryption key (DEK) and a copy of that DEK encrypted for each member’s public key. The app opens directly on the keyring and restores the saved setup stage on return.

## Documentation

- [Product and architecture](docs/product-and-architecture.md)
- [UI and UX](docs/ui-and-ux.md)
- [GitHub Pages deployments and PR previews](docs/github-pages.md)

## Prototype implementation

- **Runtime** — the app runs in the browser and uses Svelte with shadcn-svelte controls.
- **Simulation** — one browser demonstrates one vault and its first two devices. Device key generation, encryption, cloud sign-in and cross-device transfer are outside the scope of the prototype. The email field identifies the storage account.
- **Setup** — derives the stage from saved fields and handles user actions. [App.svelte](src/App.svelte)
- **Keyring view** — displays device slots, vault copies and the cloud connection. [Keyring.svelte](src/Keyring.svelte)
- **Dialogs** — handle cloud account changes and workspace resets. [SetupDialog.svelte](src/SetupDialog.svelte)
- **Persistence** — saves only the vault name, account label and second device name in browser local storage. Each deployment path has its own workspace. [workspace.js](src/workspace.js)
- **Resume** — reload restores the saved stage. Storage events update other tabs on the same deployment.

[Open the live prototype](https://cypherkitty.github.io/nook-keyring-ui/)

## Development

To run locally, use `bun install --frozen-lockfile` followed by `bun --bun run dev`.
