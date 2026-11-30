# UI alignment requirements

Use one content width and one pair of side gutters for related components. Measure the visible icons, controls and rules as well as their containers. Two full-width containers can still look mismatched when their contents have different insets.

## Vault setup

| Element | Required alignment |
| --- | --- |
| Outside edges | The left device outline, step 01 circle and action divider start on the same edge. The rightmost device outline, step 05 circle and divider end on the same edge. |
| Cloud connectors | Reserve the actual widths of the device symbols, including the additional-device pictogram. Split the remaining connector space equally. Center each sync arrow on its line and keep both lines on the symbols’ horizontal midline. |
| Stepper | Use one scale for all five circles. All four center-to-center distances must match across the boundary between the two device groups. Keep ticks between the first and last circles. |
| Active step | Center the downward arrow and the short action-divider highlight on the active circle. Keep that alignment as progress advances and labels wrap. |
| Captions | Align diagram labels to a common bottom edge and start step captions on the same row. Keep outer captions inside the content gutters. |

## Checking a layout change

Check the inviting and joining screens at 320px, 390px and a desktop width. Inspect the rendered layout with the first, middle and last steps active and with setup complete. Compare the edges, centerlines and gaps above using browser element bounds. Allow 1 CSS pixel for rounding. Check that captions and controls fit without overlap, clipping or horizontal scrolling.
