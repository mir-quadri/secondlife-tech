/* SecondLife Tech tests — plain node, no dependencies.
   Run: node tests/test-app.js  (from the project root)
   The forbidden phrases are built by concatenation on purpose, so the
   phrases themselves never appear as literals anywhere in this repo. */
"use strict";
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const engine = require(path.join(root, "src", "app.js"));
const kb = JSON.parse(fs.readFileSync(path.join(root, "data", "knowledge-base.json"), "utf8"));

let passed = 0;
let failed = 0;
function check(name, fn) {
  try {
    fn();
    passed++;
    console.log("PASS: " + name);
  } catch (err) {
    failed++;
    console.log("FAIL: " + name + " — " + err.message);
  }
}

const BASE = {
  battery: "works", screen: "works", storage: "works", connectivity: "works",
  powersOn: "yes", osSupport: "supported", osFamily: "android",
  goal: "keep in family", recipient: "myself", makeModel: ""
};
function input(over) { return Object.assign({}, BASE, over); }

const VALID_BASES = ["You told us", "Not verified"]; // "Model lookup" is no longer a valid label: no lookup happens.
function everyFactorLabelled(d) {
  assert.ok(Array.isArray(d.factors) && d.factors.length > 0, "factors present");
  for (const f of d.factors) {
    assert.ok(typeof f.basis === "string" && f.basis.length > 0, "factor " + f.factor + " has a basis");
    assert.ok(VALID_BASES.some((b) => f.basis.startsWith(b)), "factor " + f.factor + " basis is a known label, got: " + f.basis);
  }
}

/* --- Scenario 1: old phone -> home camera --- */
check("scenario 1: phone to camera is Reuse with camera plan", () => {
  const d = engine.diagnose(input({ deviceType: "phone" }), kb);
  assert.strictEqual(d.band, "Reuse");
  const p = engine.selectPlan(d, kb);
  assert.ok(p.primary.title.toLowerCase().includes("camera"), "primary plan is the camera plan, got: " + p.primary.title);
  assert.strictEqual(p.primary.sensitive, true);
  everyFactorLabelled(d);
});

/* --- Scenario 2: old laptop -> homework station --- */
check("scenario 2: laptop to homework station is Reuse", () => {
  const d = engine.diagnose(input({ deviceType: "laptop", osFamily: "windows" }), kb);
  assert.strictEqual(d.band, "Reuse");
  const p = engine.selectPlan(d, kb);
  assert.ok(p.primary.title.toLowerCase().includes("homework"), "primary plan is homework station, got: " + p.primary.title);
  everyFactorLabelled(d);
});

/* --- Scenario 3: old tablet -> kitchen display --- */
check("scenario 3: tablet to kitchen display is Reuse", () => {
  const d = engine.diagnose(input({ deviceType: "tablet", osFamily: "android" }), kb);
  assert.strictEqual(d.band, "Reuse");
  const p = engine.selectPlan(d, kb);
  assert.ok(p.primary.title.toLowerCase().includes("kitchen"), "primary plan is kitchen display, got: " + p.primary.title);
  everyFactorLabelled(d);
});

/* --- Scenario 4: unsupported router -> fail-safe, never a network device --- */
check("scenario 4: unsupported router fails safe, no network role", () => {
  const d = engine.diagnose(input({ deviceType: "router", osFamily: "router-firmware", osSupport: "unsupported" }), kb);
  assert.strictEqual(d.failSafe, true);
  assert.ok(d.band === "Recycle" || d.band === "Reuse with limits", "fail-safe band, got: " + d.band);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.primary.networkRole, false);
  assert.strictEqual(p.alternative.networkRole, false);
  assert.ok(p.primary.title.toLowerCase().includes("do not reuse as a network device"), "fail-safe title, got: " + p.primary.title);
  assert.ok(p.recycleRoute, "recycle route present");
  const text = JSON.stringify(p).toLowerCase();
  assert.ok(!text.includes("guest network") || text.includes("do not reuse"), "no guest-network recommendation for unsupported router");
  everyFactorLabelled(d);
});

/* Supported router may be a guest network / extender (with warnings). */
check("supported router may be a guest network, with warnings", () => {
  const d = engine.diagnose(input({ deviceType: "router", osFamily: "router-firmware", osSupport: "supported" }), kb);
  assert.strictEqual(d.band, "Reuse");
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.primary.networkRole, true);
  assert.ok(p.primary.title.toLowerCase().includes("guest network"), "guest network plan, got: " + p.primary.title);
});

/* Router with unknown support: capped, no network role. */
check("router with unknown support is capped and gets no network role", () => {
  const d = engine.diagnose(input({ deviceType: "router", osFamily: "router-firmware", osSupport: "unknown" }), kb);
  assert.strictEqual(d.failSafe, true);
  assert.strictEqual(d.band, "Reuse with limits");
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.primary.networkRole, false);
});

/* --- Scenario 5: nothing viable -> recycle --- */
check("scenario 5: device that does not power on is Recycle", () => {
  const d = engine.diagnose(input({ deviceType: "phone", powersOn: "no", battery: "not-working", screen: "not-working", connectivity: "not-working" }), kb);
  assert.strictEqual(d.band, "Recycle");
  const p = engine.selectPlan(d, kb);
  assert.ok(p.recycleRoute, "recycle route present");
  assert.ok(p.primary.steps.join(" ").toLowerCase().includes("wipe checklist"), "wipe-first steps present");
  everyFactorLabelled(d);
});
check("scenario 5b: all core factors failing is Recycle", () => {
  const d = engine.diagnose(input({ deviceType: "laptop", battery: "not-working", screen: "not-working", connectivity: "not-working" }), kb);
  assert.strictEqual(d.band, "Recycle");
});

/* --- Unknown model fallback --- */
check("unknown model falls back to generic cautious templates only", () => {
  const d = engine.diagnose(input({ deviceType: "tablet", makeModel: "Some brand I have never heard of, model ZXQ-9999" }), kb);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.genericFallback, true);
  assert.ok(p.genericNote && p.genericNote.length > 0, "generic note present");
  assert.ok(p.primary.basisNote.toLowerCase().includes("generic"), "plan basis notes generic guidance");
});

/* --- Unknown factor caps band --- */
check("unknown factor caps band at Reuse with limits", () => {
  const d = engine.diagnose(input({ deviceType: "phone", battery: "unknown" }), kb);
  assert.strictEqual(d.band, "Reuse with limits");
  const battery = d.factors.find((f) => f.factor === "battery");
  assert.ok(battery.basis.startsWith("Not verified"), "battery basis is Not verified, got: " + battery.basis);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.primary.sensitive, false, "capped plan offers no sensitive use");
});
check("unsupported OS caps band at Reuse with limits and offers no sensitive plan", () => {
  const d = engine.diagnose(input({ deviceType: "phone", osSupport: "unsupported" }), kb);
  assert.strictEqual(d.band, "Reuse with limits");
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.primary.sensitive, false);
});

/* --- Checklist order --- */
check("wipe checklist order is backup, sign-out, SIM/SD, encrypt, reset", () => {
  for (const family of Object.keys(kb.wipeSteps)) {
    const w = engine.getWipeSteps(family, kb);
    const ids = w.steps.map((s) => s.id);
    assert.deepStrictEqual(ids, ["backup", "signout", "simsd", "encrypt", "reset"], "order for " + family);
    assert.deepStrictEqual(w.steps.map((s) => s.order), [1, 2, 3, 4, 5], "order numbers for " + family);
  }
});
check("checklist starts with backup and sign-out", () => {
  const w = engine.getWipeSteps("ios", kb);
  assert.strictEqual(w.steps[0].id, "backup");
  assert.strictEqual(w.steps[1].id, "signout");
});

/* --- Child / third-party plan requires checklist complete first --- */
check("child plan requires the wipe checklist complete first", () => {
  const d = engine.diagnose(input({ deviceType: "tablet", recipient: "child" }), kb);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.thirdParty, true);
  const steps = engine.getWipeSteps("android", kb).steps;
  assert.strictEqual(engine.handoverReady(p, [], steps), false, "not ready with empty checklist");
  assert.strictEqual(engine.handoverReady(p, ["backup", "signout", "simsd", "encrypt"], steps), false, "not ready with one step missing");
  assert.strictEqual(engine.handoverReady(p, ["backup", "signout", "simsd", "encrypt", "reset"], steps), true, "ready when complete");
  assert.strictEqual(engine.checklistComplete(["backup"], steps), false);
  assert.strictEqual(engine.checklistComplete(["backup", "signout", "simsd", "encrypt", "reset"], steps), true);
});

/* --- Every diagnosis result carries a basis label, across bands --- */
check("every diagnosis result carries a basis label in all bands", () => {
  const cases = [
    input({ deviceType: "phone" }),
    input({ deviceType: "phone", osSupport: "unsupported" }),
    input({ deviceType: "phone", powersOn: "no" }),
    input({ deviceType: "router", osSupport: "unsupported" }),
    input({ deviceType: "tablet", storage: "unknown" })
  ];
  for (const c of cases) everyFactorLabelled(engine.diagnose(c, kb));
});

/* --- Knowledge base: versioned, source-noted, dated --- */
/* Why last_checked is still the field name: it is retained as the
   machine-checkable preparation date (2026-10-30) for these
   self-prepared generic templates, NOT as a claim of external
   verification. Human-facing wording now says "prepared 2026-10-30"
   (top KB note + footer rendering), so the date does not read as an
   outside check of a specific model. */
check("knowledge base is versioned, source-noted, and prepared (not externally verified) 2026-10-30", () => {
  assert.ok(kb.version, "version present");
  assert.strictEqual(kb.last_checked, "2026-10-30");
  assert.ok(kb.note.includes("prepared 2026-10-30"), "top KB note says prepared 2026-10-30, got: " + kb.note);
  for (const type of Object.keys(kb.plans)) {
    for (const band of Object.keys(kb.plans[type])) {
      const entry = kb.plans[type][band];
      assert.ok(entry.source, "plan source for " + type + "/" + band);
      assert.strictEqual(entry.last_checked, "2026-10-30", "plan date for " + type + "/" + band);
      assert.ok(entry.primary && entry.alternative, "primary + alternative for " + type + "/" + band);
    }
  }
  for (const family of Object.keys(kb.wipeSteps)) {
    const w = kb.wipeSteps[family];
    assert.ok(w.source, "wipe source for " + family);
    assert.strictEqual(w.last_checked, "2026-10-30", "wipe date for " + family);
  }
  assert.ok(kb.recycleRoute.source && kb.recycleRoute.last_checked === "2026-10-30", "recycle route sourced and dated");
});


/* --- KB parity: embedded copy deep-equals the JSON file --- */
check("embedded KB in app.js deep-equals data/knowledge-base.json", () => {
  assert.ok(engine.EMBEDDED_KB, "EMBEDDED_KB exported");
  assert.deepStrictEqual(engine.EMBEDDED_KB, kb);
});

/* --- Single-known-failure plans (HIGH 1) --- */
check("single failure: screen-dead tablet does NOT get the kitchen display plan", () => {
  const d = engine.diagnose(input({ deviceType: "tablet", osFamily: "android", screen: "not-working" }), kb);
  assert.strictEqual(d.band, "Recycle");
  const p = engine.selectPlan(d, kb);
  assert.ok(!p.primary.title.toLowerCase().includes("kitchen"), "no kitchen plan, got: " + p.primary.title);
  assert.ok(p.primary.cannotDo.join(" ").toLowerCase().includes("screen does not work"), "cannotDo names the screen failure");
});
check("single failure: connectivity-dead phone does NOT get the home-camera plan", () => {
  const d = engine.diagnose(input({ deviceType: "phone", connectivity: "not-working" }), kb);
  assert.strictEqual(d.band, "Reuse");
  const p = engine.selectPlan(d, kb);
  assert.ok(!p.primary.title.toLowerCase().includes("camera"), "no camera plan, got: " + p.primary.title);
  assert.ok(p.primary.title.toLowerCase().includes("offline media player"), "switched to offline plan, got: " + p.primary.title);
  assert.ok(p.primary.cannotDo.join(" ").toLowerCase().includes("connectivity does not work"), "cannotDo names connectivity");
  assert.ok(!kb.plans.phone.Reuse.primary.cannotDo.join(" ").includes("connectivity does not work"), "KB not mutated by the switch");
});
check("single failure: storage-dead laptop does NOT get the homework-and-media plan", () => {
  const d = engine.diagnose(input({ deviceType: "laptop", osFamily: "windows", storage: "not-working" }), kb);
  assert.strictEqual(d.band, "Reuse with limits");
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.primary.title, "Offline homework station");
  assert.ok(p.primary.cannotDo.join(" ").toLowerCase().includes("storage does not work"), "cannotDo names storage");
});

/* --- Checklist Does-not-apply completion (HIGH 2) --- */
check("checklist completion counts Done OR Does-not-apply, and gates handover", () => {
  const steps = engine.getWipeSteps("android", kb).steps;
  assert.strictEqual(engine.checklistComplete(["backup", "signout"], steps, ["simsd", "encrypt", "reset"]), true, "N/A steps complete the checklist");
  assert.strictEqual(engine.checklistComplete(["backup", "signout"], steps), false, "without N/A the same ticks are incomplete");
  const d = engine.diagnose(input({ deviceType: "tablet", recipient: "child" }), kb);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(engine.handoverReady(p, ["backup", "signout"], steps, ["simsd", "encrypt", "reset"]), true, "handover ready with N/A");
  assert.strictEqual(engine.handoverReady(p, ["backup", "signout"], steps), false, "handover not ready without N/A");
});

/* --- Router: reason-aware basis + dead + unknown = Recycle (MEDIUM 3) --- */
check("router unknown support + not powering on is Recycle, no network role", () => {
  const d = engine.diagnose(input({ deviceType: "router", osFamily: "router-firmware", osSupport: "unknown", powersOn: "no" }), kb);
  assert.strictEqual(d.band, "Recycle");
  assert.strictEqual(d.failSafe, true);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.primary.networkRole, false);
  assert.strictEqual(p.alternative.networkRole, false);
  assert.ok(!p.primary.basisNote.includes("support has ended"), "Recycle note must not claim support ended for an unconfirmed router, got: " + p.primary.basisNote);
});
check("router capped for another unknown factor does not blame firmware", () => {
  const d = engine.diagnose(input({ deviceType: "router", osFamily: "router-firmware", osSupport: "supported", battery: "unknown" }), kb);
  assert.strictEqual(d.band, "Reuse with limits");
  const p = engine.selectPlan(d, kb);
  assert.ok(p.primary.basisNote.includes("not a firmware fail-safe"), "cap note is reason-aware, got: " + p.primary.basisNote);
  assert.strictEqual(p.primary.networkRole, false);
});

/* --- Clear behaviour (MEDIUM 5) --- */
check("clearState drops diagnosis/plan/steps and empties checklist state", () => {
  const s = engine.createEmptyState();
  s.diagnosis = engine.diagnose(input({ deviceType: "phone" }), kb);
  s.plan = engine.selectPlan(s.diagnosis, kb);
  s.steps = engine.getWipeSteps("android", kb);
  s.checked = ["backup"];
  s.notApplicable = ["simsd"];
  engine.clearState(s);
  assert.strictEqual(s.diagnosis, null);
  assert.strictEqual(s.plan, null);
  assert.strictEqual(s.steps, null);
  assert.deepStrictEqual(s.checked, []);
  assert.deepStrictEqual(s.notApplicable, []);
});

/* --- Family-adult handover, tailored wording (MEDIUM 6) --- */
check("family adult is a third-party recipient, with adult (not parental) wording", () => {
  const d = engine.diagnose(input({ deviceType: "tablet", recipient: "family adult" }), kb);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.thirdParty, true);
  assert.ok(p.handoverNote.includes("access controls"), "adult wording has access controls");
  assert.ok(!p.handoverNote.toLowerCase().includes("parental"), "adult wording has no parental wording, got: " + p.handoverNote);
  assert.ok(!p.handoverNote.toLowerCase().includes("content filtering"), "adult wording has no content-filtering wording");
  const steps = engine.getWipeSteps("android", kb).steps;
  assert.strictEqual(engine.handoverReady(p, [], steps), false);
});
check("child handover wording keeps parental + content filtering", () => {
  const d = engine.diagnose(input({ deviceType: "tablet", recipient: "child" }), kb);
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.thirdParty, true);
  assert.ok(p.handoverNote.toLowerCase().includes("parental"), "child wording has parental controls");
  assert.ok(p.handoverNote.toLowerCase().includes("content filtering"), "child wording has content filtering");
});
check("keep-in-family goal note no longer promises unrendered reminders", () => {
  assert.ok(!kb.goalNotes["keep in family"].note.includes("handover reminders"), "goal note fixed, got: " + kb.goalNotes["keep in family"].note);
  assert.ok(kb.goalNotes["save money"].note.includes("no new device purchase is needed"), "save-money note fixed, got: " + kb.goalNotes["save money"].note);
});

/* --- Wording / honesty (7, 8, 9) --- */
check("plan basisLabel is Generic guidance in both KB copies", () => {
  for (const type of Object.keys(kb.plans)) {
    for (const band of Object.keys(kb.plans[type])) {
      const e = kb.plans[type][band];
      assert.strictEqual(e.primary.basisLabel, "Generic guidance", type + "/" + band + " primary");
      assert.strictEqual(e.alternative.basisLabel, "Generic guidance", type + "/" + band + " alternative");
    }
  }
  assert.ok(!JSON.stringify(engine.EMBEDDED_KB).includes("Model lookup"), "no Model lookup in embedded copy");
});
check("wipe steps use generic-sequence wording, not a manufacturer-recommended claim", () => {
  for (const family of Object.keys(kb.wipeSteps)) {
    const w = kb.wipeSteps[family];
    assert.ok(w.source.includes("Generic sequence in the order manufacturers commonly describe"), "generic source for " + family);
    assert.ok(!w.source.toLowerCase().includes("manufacturer-recommended"), "no manufacturer-recommended source for " + family);
    assert.ok(!JSON.stringify(w.steps).includes("secure-erase"), "no secure-erase wording for " + family);
  }
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(!html.includes("manufacturer's recommended steps"), "footer no longer claims manufacturer-recommended steps");
  assert.ok(!html.includes(", safely</title>"), "page title no longer promises safely");
});

/* --- Input hardening (14) --- */
check("diagnose(null) does not throw and yields generic capped guidance", () => {
  const d = engine.diagnose(null, kb);
  assert.strictEqual(d.deviceType, "unknown");
  assert.strictEqual(d.band, "Reuse with limits");
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.fallbackDeviceType, true);
});
check("bogus engine values normalise to unknown, never to a confirmed failure", () => {
  const d = engine.diagnose(input({ battery: "bogus", deviceType: "toaster", osSupport: "maybe" }), kb);
  assert.strictEqual(d.deviceType, "unknown");
  const battery = d.factors.find((f) => f.factor === "battery");
  assert.strictEqual(battery.result, "Not checked");
  assert.ok(battery.basis.startsWith("Not verified"));
  const p = engine.selectPlan(d, kb);
  assert.strictEqual(p.fallbackDeviceType, true, "unknown device type gets the labelled generic fallback, not phone plans");
  assert.ok(!p.primary.title.toLowerCase().includes("camera"), "fallback is not the phone camera plan");
});

/* --- Accessibility / UI static checks (11, 12, 13, 15) --- */
check("HTML accessibility: skip link, blank selects, maxlength, aria-describedby, disabled nav", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(html.includes('class="skip-link"'), "skip link present");
  const requiredSelects = (html.match(/<select [^>]*required>/g) || []).length;
  assert.strictEqual(requiredSelects, 10, "10 required selects, got " + requiredSelects);
  const blankOptions = (html.match(/<option value="">Choose/g) || []).length;
  assert.strictEqual(blankOptions, 10, "blank Choose option on every required select, got " + blankOptions);
  assert.ok(html.includes('maxlength="80"'), "makeModel maxlength 80");
  assert.ok(html.includes('aria-describedby="makeModel-warning"'), "makeModel warning associated");
  assert.ok(html.includes('id="makeModel-warning"'), "makeModel warning id present");
  assert.ok(html.includes('aria-disabled="true"'), "result nav links start disabled");
});
check("app.js rendering: labelled headings, nav focus, order enforcement, export handover banner", () => {
  const js = fs.readFileSync(path.join(root, "src", "app.js"), "utf8");
  for (const id of ["diagnosis-heading", "plan-heading", "checklist-heading", "export-heading"]) {
    assert.ok(js.includes(id), "injected heading id present: " + id);
  }
  assert.ok(js.includes("initNav") && js.includes("target.focus()"), "nav click handling focuses the target section");
  assert.ok(js.includes("updateChecklistOrder") && js.includes("box.disabled"), "checklist order enforced by disabling later steps");
  assert.ok(js.includes("Does not apply"), "Does-not-apply control rendered");
  assert.ok(js.includes("checklist-intro"), "checklist intro associated with controls");
  assert.ok(js.includes("NOT READY TO HAND OVER"), "export carries the NOT READY banner");
  assert.ok(js.includes("Fail-safe: do not reuse this router"), "export carries the fail-safe warning");
  assert.ok(js.includes("if (!state.diagnosis) return;"), "print guarded when no diagnosis exists");
});
check("print CSS prints only the export at 14pt and never forces a hidden export visible", () => {
  const css = fs.readFileSync(path.join(root, "src", "style.css"), "utf8");
  assert.ok(css.includes("@media print"), "print block present");
  assert.ok(css.includes("font-size: 14pt"), "print font size is 14pt");
  for (const sec of ["#section-intake", "#section-diagnosis", "#section-plan", "#section-checklist"]) {
    assert.ok(css.includes(sec), "print hides " + sec);
  }
  assert.ok(!css.includes("#section-export[hidden] { display: block"), "hidden export is not forced visible in print");
  assert.ok(css.includes("outline: 4px solid #000000"), "focus outline is black");
});

/* --- App files exist and are referenced --- */
check("index.html references existing app files and carries the honesty line", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(html.includes("src/app.js"), "references app.js");
  assert.ok(html.includes("src/style.css"), "references style.css");
  assert.ok(html.includes("Guidance only"), "honesty line present");
  assert.ok(fs.existsSync(path.join(root, "src", "app.js")), "app.js exists");
  assert.ok(fs.existsSync(path.join(root, "src", "style.css")), "style.css exists");
  assert.ok(fs.existsSync(path.join(root, "data", "knowledge-base.json")), "knowledge base exists");
});
check("no forbidden phrases in src, data, or index.html", () => {
  const parts = [
    ["un", "recoverable"],
    ["cannot be ", "recovered"],
    ["completely ", "erased"],
    ["100% ", "secure"],
    ["guaranteed ", "safe"]
  ];
  const phrases = parts.map((p) => p.join("").toLowerCase());
  const targets = [
    path.join(root, "src", "app.js"),
    path.join(root, "src", "style.css"),
    path.join(root, "data", "knowledge-base.json"),
    path.join(root, "index.html")
  ];
  for (const t of targets) {
    const text = fs.readFileSync(t, "utf8").toLowerCase();
    for (const phrase of phrases) {
      assert.ok(!text.includes(phrase), "forbidden phrase found in " + path.basename(t) + ": " + phrase);
    }
  }
});
check("no credential, serial, or IMEI request in the intake form", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8").toLowerCase();
  assert.ok(!html.includes('name="serial'), "no serial field");
  assert.ok(!html.includes('name="imei'), "no IMEI field");
  assert.ok(!html.includes('type="password'), "no password field");
  assert.ok(!html.includes('type="file'), "no photo upload field");
});

console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed === 0 ? 0 : 1);
