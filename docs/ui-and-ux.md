# Nook UI and UX

Lead with **Keys, not accounts** and the device–cloud illustration. Place a small question-mark icon immediately to the right of the headline. Give it a 44px tap target and the accessible name **How Nook works**. Expand its description below, aligned with the headline’s left edge. Keep the introduction, divider and three icon-led lines together on the page background. Use spacing between the headline and the device–cloud illustration. Let the shading behind the devices fade into the page on all sides. Place the progress stepper below the illustration, then the current setup action in an action area spanning the two vaults. Show the linked-device count once the first device is set up.

## Minimal UI text

**Filler UI copy is prohibited.** Use layout, icons and visible state changes first. Keep only the words needed to act or understand the result.

- Carry three charcoal tones across the viewport. Give the architecture the darkest tone, the stepper the page tone and the current action the lightest tone. Fade the outer edges into the page. Use one dotted portrait icon for every device, with a solid padlock centered between the short top and bottom marks. Scale the same artwork down beside labels. Draw the cloud on the same dot grid. Connect the devices through the cloud with thin solid lines. Center two opposing solid-stroke arrows on each line, a shade dimmer than the devices. Align all three labels in one row above their symbols. The workspace header identifies the vault. Label the cloud **My cloud** throughout setup. Use provider branding in the storage picker.
- Start setup below the illustration with the numbered steps. On the inviting device, align the arrow with the relevant diagram symbol. On the joining device, start it at the center of the **My device** group and point to the current step, 04 or 05. Place the device labels above the five-step scale, with room for the arrow to reach its marker. Use the same three equal columns for the diagram and stepper. On the inviting device, **My device** spans the device and cloud columns for steps 01–03. **My other device** occupies the final column for steps 04–05. When the link opens, label the source **Device that created the link** in both the diagram and steps 01–03. Label the joining device **My device**. Keep the numerals visible as steps earn checkmarks. Align the outer edges of the diagram symbols, the step-group rules and the action area. Keep the inviting diagram’s cloud centered between the two outer edges. Center the ticks on the markers’ midline and make every sixth tick twice as long. Fade the ticks with distance from the active marker. Once setup finishes, give the whole scale an even, muted tone. Start the action area with one divider. Reserve orange for a thin outline around the active step circle. Align the short neutral divider segment beneath it. Keep the vault visible beside the controls. Name the stage in the stepper and use the action verb on the button. Show the provider choices as soon as local setup finishes.
- Cut headings that repeat a button, paragraphs that narrate the interface and copy about later steps. In the setup example, remove **Start on this device** and its explanatory paragraph.
- Keep essential action labels, field labels, errors and handoff instructions short. Give icon-only controls accessible names and pair meaningful color changes with a shape or label.

## Device setup

Use **My device** for the device in hand. In the architecture illustration, the sync line reaches a bright device icon under **My other devices**. Three horizontal dots lead to a muted copy of that icon, suggesting that more devices can join. On the receiving screen, **My device** refers to the device opening the link. Use saved names to distinguish devices in the cluster. Reserve the keyring metaphor for technical documentation.

1. **Set up my device.** Setting up the device creates the default vault and its first offline copy. Once setup succeeds, check step 01.
2. **Cloud sync.** Offer Google Drive and Dropbox. Show the selected provider in setup.
3. **Generate join link.** Point the arrow from **My device** to step 03 while creating or displaying the invitation. Once the link is ready, group back navigation and vault identity in an invitation header. Pair the QR code with the scan instruction, the selected provider and the secondary copy and preview actions. Show the URL for manual copying if clipboard access fails. Keep the first device on step 03 with its QR code and a checkmark for the generated link. Steps 04–05 stay pending until the join is confirmed. Open the second-device preview in a separate tab so the QR stays visible. Show “Waiting for my other device to join” beside the QR code. Confirm both steps together when the device joins.
4. **Set up my device.** The link lands on step 04. Enter a device name and choose **Set up my device** to advance. Use the same vault header, progress markers and action area. Show the inviting device on the left, the shared cloud in the middle and the receiving device centered above its own step group on the right.
5. **Sign in to my cloud.** Use the step 02 provider picker and name the account to reuse. When the vault is found, offer **Join vault**. Confirm with **Device linked**. Keep storage mechanics out of setup labels.

The architecture illustration stays the same as devices join. After pairing, group the linked-device count and **Add device** beside the vault. On narrow screens, place both actions together below its name and sync provider. The linked-device count opens **My devices**, where each confirmed device appears by name. Center the cloud above the devices. Branch to two devices per row, with each saved name below its icon. Center a lone device on the final branch. **Back to vault** returns to the current setup action. Each invitation reuses step 03 on the inviting device and steps 04–05 on the joining device. Keep the count at the confirmed membership until the join finishes.

## Main-screen design

- Use square corners for panels, controls and icon frames throughout setup.
- **Group by keyring.** Keep one vault record visible throughout setup. Keep the main screen focused on this device’s vault and personal cloud storage. Put account discovery and joining on a separate screen.
- **Show the gain before the click.** Pair each action with its outcome. The first makes passwords available offline here. The second gives another device an independent copy. [GOV.UK — Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- **Show progress in place.** List the devices that can open the vault offline. Setting up this device adds the first entry. Generating a join link reveals the handoff. The next entry appears when that device joins. [NN/g — Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/)
- **Use familiar labels.** Name the chosen service wherever the owner needs to recognize it. [NN/g — Match Between the System and the Real World](https://www.nngroup.com/articles/match-system-real-world/)
- **Keep the app compact.** Show a brief handoff after generating the join link. Keep phone mockups and side-by-side previews out of the workspace. Omit hero images, promotional taglines, scenario pickers, topology diagrams and separate settings lists.

## Workspace actions and feedback

- Before the second device joins, place a square, thinly outlined back button in the upper-left corner of the action panel with a left arrow, step 02 and “Back to cloud sync.” Show the two provider logos side by side with their names underneath. When revisiting storage, focus the current provider and attach a small check to its logo. Keeping the provider returns to step 03 with its existing join link.
- Once setup begins, show **Reset workspace** in the first device’s header. One click clears saved setup progress and returns focus to **Set up my device**.
- Show **This session only** if setup progress cannot be saved.

## Checks for setup changes

- Exercise setup, cloud selection, link generation and joining on mobile and desktop.
- Reload after vault creation and after connecting storage. Each reload should restore the current action.
- Verify the member count advances **0 → 1 → 1 → 2** and both linked devices show the same vault name. Verify step 04 opens from both the QR destination and the preview. Exercise step 05 with the matching provider and a mismatched one.
