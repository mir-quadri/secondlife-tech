# SecondLife Tech — Design (written Oct 30, 2026, inside the submission window)

## Architecture
Single static web app. Files:
- `index.html` — one flow: intake → diagnosis → plan → wipe checklist → export.
- `src/app.js` — deterministic decision engine + rendering. No AI calls in MVP.
- `src/style.css` — large text, high contrast, visible focus, print stylesheet.
 - `data/knowledge-base.json` — versioned, source-noted entries: device types, plan templates, per-OS wipe step templates. Every entry: `source` + `last_checked`. `last_checked` (2026-10-30) is retained as the machine-checkable PREPARATION date of these self-prepared generic templates, not as a claim of external verification; human-facing wording says "prepared 2026-10-30".
- `tests/` — Node-based tests (no dependencies) for the decision engine, run with `node --test` or plain node scripts.

## Decision engine (deterministic)
Inputs: device type, condition answers, OS support status (supported / unsupported / unknown), goal, recipient. The intake asks SIX condition/support questions, not four: powers on, battery, screen, storage, connectivity, and OS support. There is NO age field in the app (do not add one); recipient is "myself / family adult / child / another person or organisation", and handover wording is tailored by recipient, not by age.

Rule precedence, as implemented in `src/app.js` (this order is normative):
1. Router fail-safe gate: device type router AND firmware support unsupported or unknown → fail-safe is true and NO network or security role is ever offered. Within this gate: unsupported → band Recycle; unknown → band Reuse with limits — EXCEPT that a router that does not power on (or has all core factors failing) goes to Recycle, not to capped reuse, preserving networkRole=false in both plans.
2. Dead / all-core-fail → band Recycle (wipe-first steps + recycle route). Dead precedes the unsupported-OS cap: a device that does not power on cannot be reused even with limits, while unsupported support alone only caps reuse — so dead must win, otherwise a dead device would land on a reuse band.
3. Unsupported-OS cap → band Reuse with limits at best; no sensitive/security plan.
4. Any unknown factor → that factor is "Not verified — check on the device" and the band is capped at Reuse with limits.
5. Otherwise → band Reuse.
Router bands, pinned: unsupported → Recycle; unknown (and powering on) → Reuse with limits with no network role; unknown + not powering on → Recycle (see rule 1); supported → Reuse when every factor is confirmed, otherwise capped by rules 3–4, with a reason-aware basis note (see below).

Plan selection: plans are selected by (device type, band) only — NOT by (device type, band, goal). The goal supplies only a per-goal note (e.g. keep-in-family, save-money) attached to the plan; there is no 48-entry device × band × goal matrix. Primary + one alternative; unknown model → generic cautious plan templates only. Unknown device type → no silent phone fallback: a labelled generic fallback plan ("Generic safe reuse — no device-specific plan", capped at Reuse with limits) is offered instead.

Single-known-failure rule (applied at plan selection, after banding): a plan must NEVER assume a component the user said fails. If the primary needs that component and the alternative does not, the alternative becomes the primary and the failure is named in cannotDo; if neither reuse plan works without it, the plan falls to Recycle. Implemented cases:
- Tablet + screen not-working → Recycle (no display-based reuse plan exists without a screen); cannotDo names the screen failure.
- Phone + connectivity not-working → within Reuse, primary switches from the home-camera plan (needs Wi-Fi) to the offline media-player alternative; cannotDo names the connectivity failure.
- Laptop + storage not-working → capped from Reuse to Reuse with limits, primary becomes the offline homework station that carries files on a USB drive or memory card; cannotDo names the storage failure.
Plans are cloned before cannotDo is augmented, so the knowledge base is never mutated by a single-failure adjustment.

Router basis notes are reason-aware: the firmware fail-safe note is used only when the cap really is firmware (unsupported → "support has ended"; unknown → "not confirmed"). A router capped because some OTHER factor is not checked gets a generic cap note that says it is not a firmware fail-safe. A router that is both unconfirmed and dead gets a Recycle note saying support is not confirmed and the device does not power on — never a claim that support has ended.

Family-adult handover gate: thirdParty is true for recipient child, family adult, or another person or organisation, and for any device whose goal is donate (and, cautiously, for an unrecognised recipient). The handover gate (wipe checklist complete, counting Done OR Does-not-apply, before handover) applies to all of them. Wording is tailored: child → fresh account + parental/access controls + content filtering; adult or organisation → fresh account + access controls only (no parental wording for adults).

Checklist completion: every step must be Done OR marked "Does not apply" (for steps that genuinely do not apply, e.g. no SIM/memory card, or no encrypt step offered). Checklist order is enforced in the UI: later steps stay disabled until earlier steps are Done or Does not apply. The export (printable page) carries the complete plan: diagnosis, reasons, primary + alternative, goal note, fail-safe warning where applicable, the handover block with its current ready / NOT READY TO HAND OVER status, wipe-step details with Done / N/A / Not done per step, and the recycle route where applicable. Print CSS prints only that export, at 14pt, hiding intake, diagnosis, plan, and checklist sections, header, footer, nav, and buttons; a hidden export (no diagnosis yet) is never forced visible in print.

Input hardening: every enum answer is normalised — an unrecognised value becomes "unknown", never a user-confirmed failure. diagnose(null) / diagnose({}) is safe and yields a capped generic result. makeModel is capped at 80 characters in the form.

## Demo-script alignment (correction, Oct 30 fix pass)
- The pre-window demo script said "four condition questions". The app asks SIX: powers on, battery, screen, storage, connectivity, OS support. The demo must say six.
- The pre-window design mentioned an age field. The app has NO age field, and none is to be added: recipient (myself / family adult / child / another person or organisation) is the handover signal, with wording tailored by recipient as above.
- The word "irreversible" in steering/safety-language.md describes wiping in internal docs only; it is NOT copied into user-facing text.

## Knowledge base honesty
 - No device specification is asserted for a specific model unless sourced. There is NO model lookup in MVP: the plan basis label is "Generic guidance", and the knowledge base is a small curated list of device TYPES and OS families with generic guidance; specific-model entries are added only with a manufacturer source + date.
 - Wipe steps are a generic sequence in the order manufacturers commonly describe, per OS family (iOS, Android, Windows, macOS, ChromeOS, router firmware), worded per steering/safety-language.md. No manufacturer page is cited, because none was verified for a specific model — so no "manufacturer-recommended" claim is made. Exact model steps are always deferred to the manufacturer: "follow your manufacturer's steps for your exact model".

## Kiro evidence (honest)
- Kiro IDE/CLI was NOT available in this build VM (no `kiro` binary, checked Oct 30, 2026). No Kiro IDE/CLI use is claimed.
- What IS real: this spec-driven workflow — written spec, requirements, design, steering docs, and hooks under `.kiro/` at the repo root, driving implementation and review. The submission Kiro write-up must describe exactly this, plus any genuine Kiro use on Mir's own machine if he adds it later. It must never claim IDE use that did not happen.
- `.kiro/` must NEVER be added to `.gitignore` (rules: could disqualify).
