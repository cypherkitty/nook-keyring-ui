# Nook UI and UX

Lead with **Open the same vault offline on either device** and the device–cloud illustration. Put the setup actions directly below. Show the linked-device count once the first device is set up.

## Minimal UI text

**Filler UI copy is prohibited.** Use layout, icons and visible state changes first. Keep only the words needed to act or understand the result.

- Show the purpose before the steps. Group the two offline copies under one vault and place an equally prominent cloud icon between the devices. Label it **Encrypted sync** and fill its file mark when storage is connected. Use a dashed file mark for a future copy and a filled mark with **Available offline** once the device joins. Keep setup actions in the stepper area.
- Keep the architecture illustration above a separate three-column setup panel. Align each icon with its step and connect them with a downward arrow. Accent the current icon, arrow and progress bar together. Use a check and solid bar for completed steps and hatching for upcoming steps. Return the highlight to the cloud when changing providers and keep the invited device pending until it saves its copy.
- Connect each device icon to the cloud with a two-way arrow. Use a dashed line for a future connection. Fill in the first line when cloud storage is connected and the second when the invited device joins.
- Cut headings that repeat a button, paragraphs that narrate the interface and copy about later steps. In the setup example, remove **Start on this device** and its explanatory paragraph.
- Keep essential action labels, field labels, errors and handoff instructions short. Give icon-only controls accessible names and pair meaningful color changes with a shape or label.

## Device setup

Use the device name and a familiar device icon. Reserve the keyring metaphor for technical documentation.

1. **Set up this device.** Create the default vault and show the device’s offline copy.
2. **Add your cloud.** Offer Google Drive and Dropbox. Show the selected provider beside the encrypted sync copy.
3. **Generate join link.** Show a link to copy and open on the other device. Generating the link leaves the device count at one.

On the receiving device, prompt for the same cloud account. Offer **Save offline copy** once the vault is found. Show the joined device’s name and offline copy in the vault overview.

## Main-screen design

- **Group by keyring.** Keep one vault record visible throughout setup. Keep the main screen focused on this device’s vault and personal cloud storage. Put account discovery and joining on a separate screen.
- **Show the gain before the click.** Pair each action with its outcome. The first makes passwords available offline here. The second gives another device an independent copy. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** List the devices that can open the vault offline. Setting up this device adds the first entry. Generating a join link reveals the handoff. The next entry appears when that device joins. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Name the chosen service wherever the owner needs to recognize it. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Show a brief handoff after generating the join link. Keep phone mockups and side-by-side previews out of the workspace. Omit hero images, slogans, scenario pickers, topology diagrams and separate settings lists.

## Workspace actions and feedback

- Let the owner change the cloud account before the second device joins.
- Ask for confirmation before resetting the workspace.
- Show **This session only** if setup progress cannot be saved.

## Checks for setup changes

- Exercise setup, cloud selection, link generation and joining on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name.
