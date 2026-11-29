# Nook local keyring

Nook is a local-first password manager. A **personal cluster** is a group of devices that belong to one person. A **keyring** links those devices. Each device keeps an encrypted copy of the same vault and can open it offline.

During local setup, the first device generates its own key pair. Nook automatically creates the keyring and the first vault. To link another device, the owner connects their **personal cloud storage** account. The account stores the keyring and an encrypted copy of the vault. Linked devices sync changes through that account when they’re online.

Each device generates its own key pair. A **keyring** is a Nook account. It lists the public keys of all devices in the cluster. Each **vault** is an encrypted YAML file containing password records encrypted with a data encryption key (DEK) and a copy of that DEK encrypted for each member’s public key. The app opens directly on the keyring and restores the saved setup stage on return.

## Documentation

- [Product and architecture](docs/product-and-architecture.md)
- [UI and UX](docs/ui-and-ux.md)
- [GitHub Pages deployments and PR previews](docs/github-pages.md)

The prototype demonstrates setup in one browser and saves its progress locally. [Open the live prototype](https://cypherkitty.github.io/nook-keyring-ui/)

## Development

To run locally, use `bun install --frozen-lockfile` followed by `bun --bun run dev`.
