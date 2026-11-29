# Nook local keyring

Nook is a local-first password manager built around your personal cluster of devices. Each device generates its own key pair. Your **keyring** is your Nook account and lists the public keys of the devices you’ve added. Each **vault** is an encrypted YAML file containing password records encrypted with a data encryption key (DEK) and a copy of that DEK encrypted for each member’s public key. The app opens directly on the keyring and restores the saved setup stage on return.

## Product specification

For the device and cloud storage model, two-step setup contract, screen design and prototype implementation, see [Nook product, architecture and design](AGENTS.md).

Each linked device keeps an encrypted offline vault copy. Your own cloud storage holds the shared keyring and encrypted vaults used for sync. The prototype simulates that flow in one browser and persists setup metadata locally.

## Development

To run locally, use `bun install --frozen-lockfile` followed by `bun --bun run dev`.

## GitHub Pages

GitHub Actions publishes the static app when changes merge into `main`. [Live prototype](https://cypherkitty.github.io/nook-keyring-ui/)

Each successful PR build publishes a preview at `/nook-keyring-ui/pr/<number>/`. Open **Pages preview** in the PR checks to see it. Closing or merging the PR removes its preview.
