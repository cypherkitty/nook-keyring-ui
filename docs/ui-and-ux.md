# Nook UI and UX

Lead with **Keys, not accounts** and the device–cloud illustration. Place a small question-mark icon immediately to the right of the headline. Give it a 44px tap target and the accessible name **How Nook works**. Expand its description below, aligned with the headline’s left edge. Keep the introduction, divider and three icon-led lines together on the page background. Use spacing between the headline and the device–cloud illustration. Let the shading behind the devices fade into the page on all sides. Place the progress stepper below the illustration, then the current setup action in an action area spanning the two vaults. Show the linked-device count once the first device is set up.

## Minimal UI text

**Filler UI copy is prohibited.** Use layout, icons and visible state changes first. Keep only the words needed to act or understand the result.

- Carry three charcoal tones across the viewport. Give the architecture the darkest tone, the stepper the page tone and the current action the lightest tone. Fade the outer edges into the page. Draw the laptop, cloud and phone on a common dot grid with equal dot size and brightness. Use the same solid padlock inside both device screens to identify their offline copies. Connect the devices through the cloud with thin solid lines. Center two opposing solid-stroke arrows on each line, a shade dimmer than the devices. Align all three labels in one row above their symbols. The workspace header identifies the vault. Label the cloud **My cloud** throughout setup. Use provider branding in the storage picker.
- Start setup below the illustration with the numbered steps. Leave clear space between the diagram and the borderless stepper. Use one downward arrow from the diagram’s lower edge to the current step. Remove it when all devices have joined. Align the action area’s left and right edges with the laptop’s left edge and the phone’s right edge. Center each outer step marker beneath its device. Center the cloud over the middle marker. Run a horizontal scale between the outer markers. Center the ticks on the markers’ midline and make every sixth tick twice as long. Fade the ticks with distance from the active marker. Once setup finishes, give the whole scale an even, muted tone. Start the action area with one divider. Reserve orange for a thin outline around the active step circle. Align the short neutral divider segment beneath it. Keep the vault visible beside the controls. Name the stage in the stepper and use the action verb on the button. Show the provider choices as soon as local setup finishes.
- Cut headings that repeat a button, paragraphs that narrate the interface and copy about later steps. In the setup example, remove **Start on this device** and its explanatory paragraph.
- Keep essential action labels, field labels, errors and handoff instructions short. Give icon-only controls accessible names and pair meaningful color changes with a shape or label.

## Device setup

Use **My device** for the device in hand and **My other device** for the one receiving the invitation. On the receiving screen, **My device** refers to the device opening the link. Pair device labels with familiar icons. Reserve the keyring metaphor for technical documentation.

1. **Set up my device.** Setting up the device creates the default vault and its first offline copy. Once setup succeeds, the step reads “My device is ready.”
2. **Cloud sync.** Offer Google Drive and Dropbox. Show the selected provider in setup.
3. **Generate join link.** Once the link is ready, group back navigation and vault identity in an invitation header. Pair the QR code with the scan instruction, the selected provider and the secondary copy and preview actions. Show the URL for manual copying if clipboard access fails. Mark step 03 complete and show steps 04 and 05 beside the QR code. The device count stays at one.
4. **Open the link on the other device.** A valid invitation completes step 04 on arrival. Use the same vault header, progress markers and action area. Show the receiving device and its cloud in the diagram.
5. **Sign in to my cloud.** Use the step 02 provider picker and name the account to reuse. When the vault is found, offer **Save offline copy**. Show the device name and the completed step once its copy is saved.

## Main-screen design

- Use square corners for panels, controls and icon frames throughout setup.
- **Group by keyring.** Keep one vault record visible throughout setup. Keep the main screen focused on this device’s vault and personal cloud storage. Put account discovery and joining on a separate screen.
- **Show the gain before the click.** Pair each action with its outcome. The first makes passwords available offline here. The second gives another device an independent copy. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** List the devices that can open the vault offline. Setting up this device adds the first entry. Generating a join link reveals the handoff. The next entry appears when that device joins. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Name the chosen service wherever the owner needs to recognize it. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Show a brief handoff after generating the join link. Keep phone mockups and side-by-side previews out of the workspace. Omit hero images, promotional taglines, scenario pickers, topology diagrams and separate settings lists.

## Workspace actions and feedback

- Before the second device joins, place a square, thinly outlined back button in the upper-left corner of the action panel with a left arrow, step 02 and “Back to cloud sync.” Show the two provider logos side by side with their names underneath. When revisiting storage, focus the current provider and attach a small check to its logo. Keeping the provider returns to step 03 with its existing join link.
- Ask for confirmation before resetting the workspace.
- Show **This session only** if setup progress cannot be saved.

## Checks for setup changes

- Exercise setup, cloud selection, link generation and joining on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name. Verify step 04 opens from both the QR destination and the preview. Exercise step 05 with the matching provider and a mismatched one.
