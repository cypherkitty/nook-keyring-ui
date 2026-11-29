# Nook UI and UX

Open directly on the keyring. Keep it visible as the first vault is created and the second device joins.

## Two-step setup

1. **Generate the first device’s key pair.** Nook automatically creates the keyring and local vault in the same setup action.
   - On first open · **0 devices** — show the first device selected, the phone pending and one action, **Set up this device**. It creates the keyring and names the first vault **Personal vault** automatically.
   - After creating the keyring · **1 device** — show this device as the first keyring member with its named offline copy. Keep the second device pending.
2. **Link another device through the user’s cloud.**
   - Offer **Connect my cloud storage** on the first device. The prototype presents a demo account picker.
   - After connecting storage · **1 device** — switch to the phone view inside the same keyring. Identify the storage account the phone needs to connect. Keep the first device accessible in the device switcher.
   - On the second device, offer **Connect my cloud storage**. Show the discovered vault and **Join this keyring** only after the owner chooses the same account. A different account can be changed before joining.
   - After linking the second device · **2 devices** — name the phone in the device switcher. Switching between devices shows the same named vault stored offline on each.

## Main-screen design

- **Group by keyring.** Keep one vault record visible throughout setup. Use one workspace with a device switcher. Show the vault on the selected device and put its current action beside it.
- **Show the gain before the click.** Pair each action with its outcome. The first makes passwords available offline here. The second gives another device an independent copy. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** Show the same named vault on the first device, in cloud storage and on the receiving phone. Joining adds an offline copy while the first device keeps its own. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Say “This device” and “Your cloud account.” Keep provider names out of the UI. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Use a compact transfer tray. Keep device switching in its toolbar, show the vault and storage locations together, and put the current action directly below. Omit hero images, slogans, scenario pickers, topology diagrams and separate settings lists.

## Workspace actions and feedback

- Let the owner change the cloud account before the second device joins.
- Ask for confirmation before resetting the workspace.
- Show **This session only** if setup progress cannot be saved.

## Checks for setup changes

- Exercise all four states on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name.
