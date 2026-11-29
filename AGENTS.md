# Nook product, architecture and design

Nook is a local-first password manager. Opening the app opens the user’s keyring. A person starts with passwords on one device and adds another device so they can still open the same vault if the first device is unavailable or lost. The first vault is usable before the person connects any cloud account.

## Where passwords live

A **vault** holds the passwords. A **keyring** groups the user’s devices that can open that vault. The product model supports multiple devices. This prototype covers one vault and onboarding its first two devices.

| Location | What it holds in the intended product | What the user gains |
| --- | --- | --- |
| Each linked device | Its own encrypted, locally stored copy of the same vault | The user can open that device’s copy offline. Another linked device retains its copy if one is lost. |
| The user’s own cloud storage account | The encrypted online sync copy, in an account the user chooses and controls | Devices exchange vault changes through storage the user already owns. |
| Nook’s web host | The application files | The user can load the app. Vault storage belongs to the devices and the user’s cloud account. |

A change made on either device is encrypted locally. When online, the device syncs it to the user’s storage account. The other device retrieves the change from that account and updates its local copy. An offline device can open the version it last received. The cloud account supplies the sync path and contributes **zero** devices to keyring membership.

Key management, authorization of a joining device, revocation and conflict resolution remain open production design decisions. The email field in the prototype records only the selected storage account.

## Setup contract

**Step 1** creates the vault here. **Step 2** links another device. Connecting storage is part of the second goal. Open directly on the creation form with both device slots visible. The destination is always this device and another.

| After this action | Saved stage | Members | Visible result and next action |
| --- | --- | ---: | --- |
| First visit | `ready` | 0 | Show one keyring with two empty places. Name the vault on this device. |
| Create vault | `local` | 1 | This device joins and its named offline copy becomes solid. The second copy stays outlined. Connect the user’s own cloud account. |
| Connect storage | `cloud` | 1 | Show which account holds the encrypted sync copy. Prompt the user to open Nook on the second device with that same account and link it. |
| Link device | `linked` | 2 | The second slot takes the device’s name and shows its own offline copy from the cloud. Both copies carry the same vault name. Setup is complete. |

## Main-screen design

- **One working keyring from start to finish.** Put the vault name and membership count on one shared frame. Place both devices inside it. Place their shared cloud account beneath them. Keep this grouping on narrow screens.
- **Make the next gain visible before the action.** On first open, a newcomer should see where their passwords will live and why they would link a second device. Someone familiar with Nook can immediately choose **Create vault**. Use the actual controls and device slots for this explanation. [GOV.UK Design System — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress on the thing that changed.** Use an outline for a future copy and a filled tile with a lock, vault name and offline status for a saved copy. Advance the count only when a device joins. Restore the same keyring and current action on return.
- **Keep the application compact.** Use Svelte and shadcn-svelte, squared controls, dark surfaces and restrained orange focus or action accents. Omit hero pictures, marketing slogans, scenario pickers, topology diagrams and separate settings lists. Keep provider names out of the UI.

Use familiar device and storage-account terms, and give immediate feedback after each saved action. [Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/) · [Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)

## What runs in this repository

This is a UI prototype. GitHub Pages serves a static Svelte app. Vault encryption, provider sign-in, password storage and transfer between physical devices are simulated. Both device actions can be exercised in one browser.

- [App.svelte](src/App.svelte) owns setup actions and derives the current stage from saved fields. [Keyring.svelte](src/Keyring.svelte) renders the shared frame, device copies and cloud connection.
- [workspace.js](src/workspace.js) persists only the vault name, cloud account label and second device name in browser local storage. The key includes the deployment path so a PR preview has its own workspace. Reload restores progress, and storage events update other tabs on that deployment.
- [SetupDialog.svelte](src/SetupDialog.svelte) handles changing the account before the second device joins and confirming a workspace reset. If persistence fails, the app shows **This session only**.

For setup changes, exercise all four states on mobile and desktop. Reload after creating the vault and again after connecting the cloud. Confirm the count advances **0 → 1 → 1 → 2** and that the two devices end with the same named vault.
