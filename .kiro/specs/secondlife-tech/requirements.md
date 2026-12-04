# SecondLife Tech — Requirements (Kiro spec-first, written Oct 30, 2026, inside the submission window)

Category: Resurrection (single category). Source design: ~/workspace/kiroween-secondlife/DESIGN.md (corrected Oct 30 against the full 2026 Official Rules).

## Users
- Households/families with old phones, tablets, laptops, routers.
- Older and less-technical owners; plain language, large text, keyboard-only use.

## Functional requirements
1. FR1 Intake: user enters device type (phone / laptop / tablet / router), make/model free text + guided list, condition answers (powers on, battery, screen, storage, connectivity, OS support known/unknown), and goal (keep in family / donate / save money / reduce waste). The app MUST NOT request serial numbers, IMEI, account credentials, or photos.
2. FR2 Diagnosis (rule-based, deterministic): from intake answers + knowledge base, output a band — Reuse / Reuse with limits / Recycle — with per-factor results (battery, storage, screen, connectivity, OS support). EVERY result labelled with its basis: "You told us…", "Generic guidance", or "Not verified — check on the device". Nothing unverified presented as measured. The app does NOT claim to run hardware diagnostics.
3. FR3 Reuse plan: one primary + one alternative plan per device, each with what it needs, what it cannot do, setup steps, plain-language effort. Plans come only from the curated knowledge base (data/knowledge-base.json); unknown models use the generic cautious fallback.
4. FR4 Backup + wipe checklist (safety core): per-device/per-OS steps in order — back up, sign out of accounts, remove SIM/SD where applicable, encrypt where the OS offers it, then factory reset. Each step requires an explicit user tick. The app NEVER wipes a device, signs into accounts, or touches a real device. Wipe steps are described as a generic sequence in the order manufacturers commonly describe (no manufacturer page cited, none verified for a specific model), NEVER as a guarantee of unrecoverability.
5. FR5 Recycle route (last resort): when reuse is not viable or the user chooses it, show wipe-first steps and a route to check (manufacturer take-back / local programme). No recycler named without a verified source at build time.
6. FR6 Export: one printable page per device — diagnosis, chosen plan, checklist state (Done / Does not apply / Not done per step, with step details), recycle route if applicable, plus the fail-safe warning where applicable and the handover block with its current ready / NOT READY status. Print prints only this export, at 14pt. No account required. Works offline as a static page (localStorage only, optional).
7. FR7 Fail-safe: out-of-support OS, unpatched/unsupported router, or unknown battery condition MUST produce a cautious plan ("do not reuse for sensitive/security purposes"), never an optimistic one. An unsupported router MUST NOT be recommended as a security/network device.
8. FR8 Accessibility: keyboard-only navigation, visible focus, large text, high contrast, plain language, semantic HTML, no keyboard traps.

## Non-functional requirements
- Static web app: plain HTML/CSS/JS, zero runtime dependencies, no build step, no server, no tracking, no external calls in the MVP.
- All user data stays in the browser (localStorage, optional, clearable). No personal data sent anywhere.
- English only. No religious items/symbols/texts/figures anywhere.
- No invented statistics, testimonials, traction, or claims. Any statistic must be sourced and cited or omitted.
- Demo honesty line on screen: "Guidance only — follow your manufacturer's steps for your exact model."

## Acceptance criteria (per slice)
- Slice 1 (intake + diagnosis): all five DESIGN.md §5 scenarios produce a labelled diagnosis; unknown model falls back to generic cautious guidance; keyboard-only pass.
- Slice 2 (plan + checklist): primary + alternative render; checklist order is backup → sign-out → SIM/SD → encrypt → reset; unsupported router shows fail-safe, not a network plan.
- Slice 3 (export): printable page contains diagnosis + plan + checklist state; print stylesheet hides navigation.
- Full: automated tests pass; safety-language review passes every wipe/recycle sentence; accessibility pass passes.
