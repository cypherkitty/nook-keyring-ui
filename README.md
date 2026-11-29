# Nook local keyring

Nook is a local-first password manager. A **personal cluster** is a group of devices that belong to one person. A **keyring** links those devices. Each device keeps an encrypted copy of the same vault and can open it offline.

The first device can create a vault locally. To link another device, the owner connects their **personal cloud storage** account. The account stores the keyring and an encrypted copy of the vault. Linked devices sync changes through that account when they’re online.

Each device generates its own key pair. A **keyring** is a Nook account. It lists the public keys of all devices in the cluster. Each **vault** is an encrypted YAML file containing password records encrypted with a data encryption key (DEK) and a copy of that DEK encrypted for each member’s public key. The app opens directly on the keyring and restores the saved setup stage on return.

## Product specification

For the device and cloud storage model, two-step setup contract, screen design and prototype implementation, see [Nook product, architecture and design](AGENTS.md).

The prototype simulates that flow in one browser and persists setup metadata locally.

## Development

To run locally, use `bun install --frozen-lockfile` followed by `bun --bun run dev`.

## GitHub Pages

GitHub Actions publishes the static app when changes merge into `main`. [Live prototype](https://cypherkitty.github.io/nook-keyring-ui/)

Each successful PR build publishes a preview at `/nook-keyring-ui/pr/<number>/`. Open **Pages preview** in the PR checks to see it. Closing or merging the PR removes its preview.
