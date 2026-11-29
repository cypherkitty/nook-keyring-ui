# Nook local keyring

Nook is a local-first, decentralized password manager. A **vault** holds your passwords. A **keyring** is the group of your devices that share access to that vault. The app opens directly on the keyring and restores the saved setup stage on return.

## Where the vault lives

**This device ↔ Your cloud account ↔ Another linked device**

Each linked device keeps an encrypted copy for offline use. Your own cloud storage account holds the only online sync copy. Devices encrypt changes locally and sync them in both directions through that account. If one device becomes unavailable, another linked device still has the vault.

## Two-step setup

**Step 1** creates a usable vault on this device before any cloud connection. **Step 2** links another device through your own cloud account. Only devices count as keyring members.

| Workspace state | Step shown | Devices | What changes on screen |
| --- | --- | ---: | --- |
| First visit | 1 of 2 | 0 | Name the local vault in the first device slot. The second slot shows the next gain. |
| Vault created | 2 of 2 | 1 | The local vault is ready offline. Setup advances to connecting the user’s cloud storage. |
| Cloud connected | 2 of 2 | 1 | Personal storage now holds an encrypted sync copy. Open Nook on the second device with the same account to join. |
| Second device linked | Complete | 2 | The named vault opens with its keyring, both offline devices and the cloud account holding the encrypted sync copy. |

## What the prototype implements

The Svelte 5 and shadcn-svelte app places each setup action beside the access it provides. Creating the vault fills the first device slot. Connecting storage prepares sync. The same keyring stays visible throughout setup. Its two devices share one keyring. Matching named tiles show the offline copies, with the shared cloud account beneath them. Linking the second device adds its offline copy. Returning users see their linked devices and storage account. The cloud account can be changed until the second device joins.

Encryption, cloud sign-in, and cross-device sync are simulated. `src/workspace.js` saves the vault name, account label, and device name in browser local storage, scoped to each deployment path. Reloading restores setup progress. Tabs on the same deployment share updates. If a save cannot persist, the app shows **This session only**.

To run locally, use `bun install --frozen-lockfile` followed by `bun --bun run dev`.

For guidance on the first screen and setup, see [UX guidance for Nook](AGENTS.md).

## GitHub Pages

GitHub Actions publishes the static app when changes merge into `main`. [Live prototype](https://cypherkitty.github.io/nook-keyring-ui/)

Each successful PR build publishes a preview at `/nook-keyring-ui/pr/<number>/`. Open **Pages preview** in the PR checks to see it. Closing or merging the PR removes its preview.
