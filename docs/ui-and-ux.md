# Nook UI and UX

Open directly on the keyring. Keep it visible as the first vault is created and the second device joins.

## Minimal UI text

**Filler UI copy is prohibited.** Use layout, icons and visible state changes first. Keep only the words needed to act or understand the result.

- Make the first device key the setup control. Attach it to the ring on success and label it **Offline copy**. Add a matching file mark to cloud storage once it holds the encrypted copy.
- Cut headings that repeat a button, paragraphs that narrate the interface and copy about later steps. In the setup example, remove **Start on this device** and its explanatory paragraph.
- Keep essential action labels, field labels, errors and handoff instructions short. Give icon-only controls accessible names and pair meaningful color changes with a shape or label.

## Two-step setup

1. **Generate the first device’s key pair.** Nook automatically creates the keyring and local vault in the same setup action.
   - On first open · **0 devices** — show the local vault and one action, **Set up this device**. It creates the keyring and names the first vault **Personal vault** automatically.
   - After creating the keyring · **1 device** — show this device as the first keyring member with its named offline copy.
2. **Link another device through the user’s cloud.**
   - Offer **Add a device via my cloud** below the local copy. The picker opens with **Choose demo storage**. Choosing a demo account connects it and reveals the handoff.
   - After connecting storage · **1 device** — stay in the local keyring. Show the connected account once beside its cloud icon. **Join on another device** opens the separate receiver demo.
   - On the second device, offer **Connect my cloud storage**. Show the discovered vault and **Join this keyring** only after the owner chooses the same account. A different account can be changed before joining.
   - After linking the second device · **2 devices** — confirm membership and offline access alongside the connected account.

## Main-screen design

- **Group by keyring.** Keep one vault record visible throughout setup. Keep the main screen focused on this device’s vault and personal cloud storage. Put account discovery and joining on a separate screen.
- **Show the gain before the click.** Pair each action with its outcome. The first makes passwords available offline here. The second gives another device an independent copy. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** List the devices that can open the vault offline. Setting up this device adds the first entry. Connecting storage reveals the handoff. The next entry appears when that device joins. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Say “This device” and “Your cloud account.” Keep provider names out of the UI. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Show a brief handoff after connecting storage. Keep phone mockups and side-by-side previews out of the workspace. Omit hero images, slogans, scenario pickers, topology diagrams and separate settings lists.

## Workspace actions and feedback

- Let the owner change the cloud account before the second device joins.
- Ask for confirmation before resetting the workspace.
- Show **This session only** if setup progress cannot be saved.

## Checks for setup changes

- Exercise all four states on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name.
