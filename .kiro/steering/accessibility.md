# Steering — Accessibility
- Semantic HTML, one H1, logical heading order, labels on every form control.
- Keyboard-only operation for the whole flow; visible focus indicator; no keyboard traps; logical tab order.
- Large base text (≥18px), high contrast (dark text on light, or light on dark, WCAG AA or better), no information conveyed by colour alone.
- Plain language; error/uncertainty states stated in words, not colour/icons alone.
- Print stylesheet: prints ONLY the complete export at 14pt, hiding intake, diagnosis, plan, and checklist sections, header, footer, nav, and buttons; a hidden export (no diagnosis yet) stays hidden.
- Focus outline: black (#000000), 4px, 3px offset, with a white ring on buttons so the outline sits against white (21.00:1 on white) and never directly against the blue button background.
- Skip link to the intake; result nav links start disabled until sections render, then focus their target section on click; every required select starts with a blank "Choose…" option so required validation fires; makeModel warning is aria-associated with the input.
