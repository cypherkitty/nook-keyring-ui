# Nook local keyring

Nook is a local-first, decentralized password manager. A **vault** holds your passwords. A **keyring** is the group of your devices that share access to that vault. The app opens directly on the keyring and restores the saved setup stage on return.

## Product specification

For the device and cloud storage model, two-step setup contract, screen design and prototype implementation, see [Nook product, architecture and design](AGENTS.md).

Each device keeps its own encrypted offline copy. The user's cloud account holds the encrypted copy used to sync changes. The prototype simulates that flow in one browser and persists setup metadata locally.

## Development

To run locally, use `bun install --frozen-lockfile` followed by `bun --bun run dev`.

## GitHub Pages

GitHub Actions publishes the static app when changes merge into `main`. [Live prototype](https://cypherkitty.github.io/nook-keyring-ui/)

Each successful PR build publishes a preview at `/nook-keyring-ui/pr/<number>/`. Open **Pages preview** in the PR checks to see it. Closing or merging the PR removes its preview.
