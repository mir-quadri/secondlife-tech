/* SecondLife Tech — deterministic decision engine + rendering.
   Plain JavaScript, no dependencies, no network calls, no tracking.
   The knowledge base below is a copy of data/knowledge-base.json, embedded
   so the page works when opened directly from a file, with no server.
   The JSON file is the authoritative copy; this embedded copy matches it.
   This app never wipes a device, never signs into accounts, and never runs
   hardware diagnostics. Results come from the user's answers plus generic
   guidance, and every result carries a basis label. */

var EMBEDDED_KB = {"deviceTypes":{"laptop":{"label":"Laptop","last_checked":"2026-10-30","source":"Generic device-type guidance prepared for SecondLife Tech"},"phone":{"label":"Phone","last_checked":"2026-10-30","source":"Generic device-type guidance prepared for SecondLife Tech"},"router":{"label":"Router","last_checked":"2026-10-30","source":"Generic device-type guidance prepared for SecondLife Tech"},"tablet":{"label":"Tablet","last_checked":"2026-10-30","source":"Generic device-type guidance prepared for SecondLife Tech"}},"goalNotes":{"donate":{"last_checked":"2026-10-30","note":"Donating: the wipe checklist must be complete before the device leaves your hands.","source":"Generic plan template prepared for SecondLife Tech"},"keep in family":{"last_checked":"2026-10-30","note":"Kept in the family: set it up with a fresh account for the new user before handing it over.","source":"Generic plan template prepared for SecondLife Tech"},"reduce waste":{"last_checked":"2026-10-30","note":"Reducing waste: reuse comes first; recycling is the last resort, only after the wipe-first steps.","source":"Generic plan template prepared for SecondLife Tech"},"save money":{"last_checked":"2026-10-30","note":"Saving money: the primary plan uses the device you already own, so no new device purchase is needed for it.","source":"Generic plan template prepared for SecondLife Tech"}},"last_checked":"2026-10-30","note":"Generic guidance only, prepared 2026-10-30. No entry asserts a specification for a specific model. Specific-model entries are added only with a manufacturer source and date. Follow your manufacturer's steps for your exact model.","osFamilies":{"android":{"label":"Android","last_checked":"2026-10-30","source":"Generic OS-family guidance prepared for SecondLife Tech"},"chromeos":{"label":"ChromeOS","last_checked":"2026-10-30","source":"Generic OS-family guidance prepared for SecondLife Tech"},"ios":{"label":"iOS (Apple phone or tablet)","last_checked":"2026-10-30","source":"Generic OS-family guidance prepared for SecondLife Tech"},"macos":{"label":"macOS","last_checked":"2026-10-30","source":"Generic OS-family guidance prepared for SecondLife Tech"},"router-firmware":{"label":"Router firmware","last_checked":"2026-10-30","source":"Generic OS-family guidance prepared for SecondLife Tech"},"unknown":{"label":"Not sure","last_checked":"2026-10-30","source":"Generic OS-family guidance prepared for SecondLife Tech"},"windows":{"label":"Windows","last_checked":"2026-10-30","source":"Generic OS-family guidance prepared for SecondLife Tech"}},"plans":{"laptop":{"Recycle":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be given a new everyday use in its current condition."],"effort":"Low effort.","needs":["A repairer or programme that accepts the device"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Hand it only to a programme that accepts it."],"title":"Keep as a spare part donor only if a repairer asks for it"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be given a new everyday use in its current condition."],"effort":"Low effort: the checklist, then drop-off.","needs":["The wipe checklist below, completed first"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Check the recycle route in the export section."],"title":"Recycle after wipe-first steps"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot run software that needs more storage or current software support than it has."],"effort":"Medium effort.","needs":["A charger"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Set it up with a fresh account for its new user.","Keep the apps to writing and reading only."],"title":"Writing and reading station (offline)"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot run software that needs more storage, memory, or current software support than it has."],"effort":"Medium effort: about an hour of setup once the wipe checklist is done.","needs":["A charger","A Wi-Fi connection for school or media use"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Set it up with a fresh account for its new user.","Install only the apps needed for homework and media.","Test the Wi-Fi, sound, and keyboard before handing it over."],"title":"Homework and media station"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse with limits":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be used for sensitive purposes or for accounts that hold personal information."],"effort":"Low effort.","needs":["A charger"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Use it offline only, for typing and writing practice."],"title":"Offline typing practice station"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be used for sensitive purposes or for accounts that hold personal information.","It cannot run software that needs current software support."],"effort":"Medium effort.","needs":["A charger"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Set it up with a fresh account for its new user.","Use it offline only, for homework files you carry on a USB drive or memory card."],"title":"Offline homework station"},"source":"Generic plan template prepared for SecondLife Tech"}},"phone":{"Recycle":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be given a new everyday use in its current condition."],"effort":"Low effort.","needs":["A repairer or programme that accepts the device"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Hand it only to a programme that accepts it."],"title":"Keep as a spare part donor only if a repairer asks for it"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be given a new everyday use in its current condition."],"effort":"Low effort: the checklist, then drop-off.","needs":["The wipe checklist below, completed first"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Check the recycle route in the export section."],"title":"Recycle after wipe-first steps"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot run apps that need current software support."],"effort":"Low effort.","needs":["A charger","Speakers or headphones if you want sound"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Load music or audio you own onto the phone.","Use it without signing in to sensitive accounts."],"title":"Offline media player and alarm clock"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot replace a professionally monitored security system.","It cannot be used for sensitive accounts if support for its software ends."],"effort":"Low effort: about half an hour of setup once the wipe checklist is done.","needs":["A working camera","A Wi-Fi connection","A charger kept plugged in"],"networkRole":false,"sensitive":true,"steps":["Complete the wipe checklist below first.","Set the phone up with a fresh, separate account for this new use only.","Place it where it has a steady view and steady power.","Test the view and the connection before relying on it."],"title":"Home camera / monitor stand-in"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse with limits":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be used for sensitive purposes or for accounts that hold personal information."],"effort":"Low effort.","needs":["A charger","Photos you choose to show"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Load only the photos you want shown.","Use it offline only."],"title":"Spare offline photo frame"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be used for sensitive purposes, security uses, or accounts that hold personal information.","It cannot run apps that need current software support."],"effort":"Low effort.","needs":["A charger"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Use it offline only, without signing in to sensitive accounts.","Keep it off any network role."],"title":"Offline media player and alarm clock"},"source":"Generic plan template prepared for SecondLife Tech"}},"router":{"Recycle":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Fail-safe: firmware support has ended, so no network role is offered.","cannotDo":["It cannot be reused as a network device, a security device, or for any network role."],"effort":"Low effort.","needs":["The wipe checklist below, completed first"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Keep it powered off and off your network until drop-off."],"title":"Keep powered off until drop-off"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Fail-safe: firmware support has ended, so no network role is offered.","cannotDo":["It cannot be reused as a network device, a security device, or for any network role."],"effort":"Low effort: the checklist, then drop-off.","needs":["The wipe checklist below, completed first"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Do not connect it to your home network.","Check the recycle route in the export section."],"title":"Do not reuse as a network device \u2014 recycle after wipe steps"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model. Only for routers still receiving firmware support.","cannotDo":["It cannot be used as a security device or for sensitive traffic."],"effort":"Medium effort.","needs":["Firmware updates still offered for this router","An Ethernet cable"],"networkRole":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Install any firmware update the manufacturer offers.","Use wired connections only, for non-sensitive devices."],"title":"Wired switch for non-sensitive devices only"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model. Only for routers still receiving firmware support.","cannotDo":["It cannot be used as your only security device.","It cannot be trusted if its firmware stops receiving updates \u2014 check again before each reuse."],"effort":"Medium effort: about an hour of setup once the wipe checklist is done.","needs":["Firmware updates still offered for this router","A charger and an Ethernet cable","Access to the router settings to change the default admin password"],"networkRole":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Install any firmware update the manufacturer offers.","Change the default admin password.","Set it up only as a guest network or extender, not as your main security device."],"title":"Guest network or range extender, with warnings"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse with limits":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Fail-safe: firmware support is unknown or not confirmed, so no network role is offered.","cannotDo":["It cannot be reused as a network device, a security device, or for any network role until support is confirmed."],"effort":"Low effort.","needs":["Confirmation from the manufacturer that firmware support continues"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Keep it powered off and off your network.","Ask the manufacturer whether firmware support continues before any reuse."],"title":"Keep powered off until a supported use is confirmed"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Fail-safe: firmware support is unknown or not confirmed, so no network role is offered.","cannotDo":["It cannot be reused as a network device, a security device, or for any network role.","It cannot be given a new everyday network use."],"effort":"Low effort: the checklist, then drop-off.","needs":["The wipe checklist below, completed first"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Do not connect it to your home network.","Check the recycle route in the export section."],"title":"Do not reuse as a network device \u2014 recycle after wipe steps"},"source":"Generic plan template prepared for SecondLife Tech"}},"tablet":{"Recycle":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be given a new everyday use in its current condition."],"effort":"Low effort.","needs":["A repairer or programme that accepts the device"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Hand it only to a programme that accepts it."],"title":"Keep as a spare part donor only if a repairer asks for it"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be given a new everyday use in its current condition."],"effort":"Low effort: the checklist, then drop-off.","needs":["The wipe checklist below, completed first"],"networkRole":false,"recycleRoute":true,"sensitive":false,"steps":["Complete the wipe checklist below first.","Check the recycle route in the export section."],"title":"Recycle after wipe-first steps"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot run apps that need current software support."],"effort":"Low effort.","needs":["A charger","Books or files you own"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Load the books you want to read.","Use it without signing in to sensitive accounts."],"title":"Offline e-reader"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot run apps that need current software support."],"effort":"Low effort: about half an hour of setup once the wipe checklist is done.","needs":["A charger","A Wi-Fi connection if you want recipes or photos from the web"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Set it up with a fresh account for its new use only.","Pick one job for it: recipes, photos, or reading.","Test the screen and charging before placing it."],"title":"Kitchen display, photo frame, or e-reader"},"source":"Generic plan template prepared for SecondLife Tech"},"Reuse with limits":{"alternative":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be used for sensitive purposes or for accounts that hold personal information."],"effort":"Low effort.","needs":["A charger","Recipes saved on the device"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Save the recipes you want on the device.","Use it offline only."],"title":"Offline recipe display"},"last_checked":"2026-10-30","primary":{"basisLabel":"Generic guidance","basisNote":"Generic guidance for this device type and OS family, not a check of your exact model.","cannotDo":["It cannot be used for sensitive purposes or for accounts that hold personal information.","It cannot run apps that need current software support."],"effort":"Low effort.","needs":["A charger"],"networkRole":false,"sensitive":false,"steps":["Complete the wipe checklist below first.","Load only the photos or books you want on it.","Use it offline only."],"title":"Offline photo frame or e-reader"},"source":"Generic plan template prepared for SecondLife Tech"}}},"recycleRoute":{"detail":"Check your manufacturer's take-back programme or your local community electronics recycling programme for a drop-off point. No specific recycler is named here, because none has been verified for your area.","last_checked":"2026-10-30","source":"Generic route guidance prepared for SecondLife Tech; no recycler verified at build time","title":"Recycle route (last resort)"},"version":"1.0.0","wipeSteps":{"android":{"label":"Android","last_checked":"2026-10-30","source":"Generic sequence in the order manufacturers commonly describe; follow your manufacturer's steps for your exact model","steps":[{"appliesNote":"","detail":"Back up photos, contacts, and files you want to keep, using the backup method your manufacturer describes for your exact model. Do not move on until you have checked the backup.","id":"backup","order":1,"title":"Back up"},{"appliesNote":"","detail":"Sign out of your accounts on the device, including your Google account, using the manufacturer's steps for your exact model.","id":"signout","order":2,"title":"Sign out of accounts"},{"appliesNote":"Skip if your device has no SIM card and no memory card.","detail":"Remove the SIM card and any memory card, if your device has them. Skip this step if your device has no SIM card and no memory card.","id":"simsd","order":3,"title":"Remove SIM and memory card where applicable"},{"appliesNote":"Only where the operating system offers this step.","detail":"If your device or operating system offers an encryption step, follow the manufacturer's steps for it. If it does not offer one, move on to the factory reset.","id":"encrypt","order":4,"title":"Encrypt where the operating system offers it"},{"appliesNote":"","detail":"Factory reset the device using the manufacturer's steps for your exact model. A reset done by this app is not possible: this app never wipes a device, and only you can run the reset on the device itself.","id":"reset","order":5,"title":"Factory reset"}]},"chromeos":{"label":"ChromeOS","last_checked":"2026-10-30","source":"Generic sequence in the order manufacturers commonly describe; follow your manufacturer's steps for your exact model","steps":[{"appliesNote":"","detail":"Back up files you want to keep, using the backup method your manufacturer describes for your exact model. Do not move on until you have checked the backup.","id":"backup","order":1,"title":"Back up"},{"appliesNote":"","detail":"Sign out of your accounts on the device, including your Google account, using the manufacturer's steps for your exact model.","id":"signout","order":2,"title":"Sign out of accounts"},{"appliesNote":"Skip if your device has no memory card.","detail":"Remove any memory card, if your device has one. Skip this step if your device has no memory card.","id":"simsd","order":3,"title":"Remove SIM and memory card where applicable"},{"appliesNote":"Only where the operating system offers this step.","detail":"If your device or operating system offers an encryption step, follow the manufacturer's steps for it. If it does not offer one, move on to the factory reset.","id":"encrypt","order":4,"title":"Encrypt where the operating system offers it"},{"appliesNote":"","detail":"Factory reset the device using the manufacturer's steps for your exact model. A reset done by this app is not possible: this app never wipes a device, and only you can run the reset on the device itself.","id":"reset","order":5,"title":"Factory reset"}]},"ios":{"label":"iOS (Apple phone or tablet)","last_checked":"2026-10-30","source":"Generic sequence in the order manufacturers commonly describe; follow your manufacturer's steps for your exact model","steps":[{"appliesNote":"","detail":"Back up photos, contacts, and files you want to keep, using the backup method your manufacturer describes for your exact model. Do not move on until you have checked the backup.","id":"backup","order":1,"title":"Back up"},{"appliesNote":"","detail":"Sign out of your accounts on the device, including your Apple account, using the manufacturer's steps for your exact model.","id":"signout","order":2,"title":"Sign out of accounts"},{"appliesNote":"Skip if your device has no SIM card and no memory card.","detail":"Remove the SIM card and any memory card, if your device has them. Skip this step if your device has no SIM card and no memory card.","id":"simsd","order":3,"title":"Remove SIM and memory card where applicable"},{"appliesNote":"Only where the operating system offers this step.","detail":"If your device or operating system offers an encryption step, follow the manufacturer's steps for it. If it does not offer one, move on to the factory reset.","id":"encrypt","order":4,"title":"Encrypt where the operating system offers it"},{"appliesNote":"","detail":"Factory reset the device using the manufacturer's steps for your exact model. A reset done by this app is not possible: this app never wipes a device, and only you can run the reset on the device itself.","id":"reset","order":5,"title":"Factory reset"}]},"macos":{"label":"macOS","last_checked":"2026-10-30","source":"Generic sequence in the order manufacturers commonly describe; follow your manufacturer's steps for your exact model","steps":[{"appliesNote":"","detail":"Back up files you want to keep, using the backup method your manufacturer describes for your exact model. Do not move on until you have checked the backup.","id":"backup","order":1,"title":"Back up"},{"appliesNote":"","detail":"Sign out of your accounts on the device, including your Apple account, using the manufacturer's steps for your exact model.","id":"signout","order":2,"title":"Sign out of accounts"},{"appliesNote":"Skip if your device has no memory card.","detail":"Remove any memory card, if your device has one. Skip this step if your device has no memory card.","id":"simsd","order":3,"title":"Remove SIM and memory card where applicable"},{"appliesNote":"Only where the operating system offers this step.","detail":"If your device or operating system offers an encryption step, follow the manufacturer's steps for it. If it does not offer one, move on to the factory reset.","id":"encrypt","order":4,"title":"Encrypt where the operating system offers it"},{"appliesNote":"","detail":"Factory reset the device using the manufacturer's steps for your exact model. A reset done by this app is not possible: this app never wipes a device, and only you can run the reset on the device itself.","id":"reset","order":5,"title":"Factory reset"}]},"router-firmware":{"label":"Router firmware","last_checked":"2026-10-30","source":"Generic sequence in the order manufacturers commonly describe; follow your manufacturer's steps for your exact model","steps":[{"appliesNote":"","detail":"Save a copy of any router settings you want to keep, using the backup method your manufacturer describes for your exact model, if one is offered.","id":"backup","order":1,"title":"Back up"},{"appliesNote":"","detail":"Sign out of any companion app or cloud account linked to the router, using the manufacturer's steps for your exact model.","id":"signout","order":2,"title":"Sign out of accounts"},{"appliesNote":"Skip if your router has no SIM card and no storage card.","detail":"Remove any SIM card or storage card, if your router has one. Most routers have none \u2014 skip this step if yours has none.","id":"simsd","order":3,"title":"Remove SIM and memory card where applicable"},{"appliesNote":"Only where the firmware offers this step.","detail":"If your router firmware offers an encryption or erase step, follow the manufacturer's steps for it. If it does not offer one, move on to the factory reset.","id":"encrypt","order":4,"title":"Encrypt where the operating system offers it"},{"appliesNote":"","detail":"Factory reset the router using the manufacturer's steps for your exact model. A reset done by this app is not possible: this app never wipes a device, and only you can run the reset on the device itself.","id":"reset","order":5,"title":"Factory reset"}]},"unknown":{"label":"Not sure (generic steps)","last_checked":"2026-10-30","source":"Generic sequence in the order manufacturers commonly describe; follow your manufacturer's steps for your exact model","steps":[{"appliesNote":"","detail":"Back up photos, contacts, and files you want to keep, using the backup method your manufacturer describes for your exact model. Do not move on until you have checked the backup.","id":"backup","order":1,"title":"Back up"},{"appliesNote":"","detail":"Sign out of your accounts on the device, using the manufacturer's steps for your exact model.","id":"signout","order":2,"title":"Sign out of accounts"},{"appliesNote":"Skip if your device has no SIM card and no memory card.","detail":"Remove the SIM card and any memory card, if your device has them. Skip this step if your device has no SIM card and no memory card.","id":"simsd","order":3,"title":"Remove SIM and memory card where applicable"},{"appliesNote":"Only where the operating system offers this step.","detail":"If your device or operating system offers an encryption step, follow the manufacturer's steps for it. If it does not offer one, move on to the factory reset.","id":"encrypt","order":4,"title":"Encrypt where the operating system offers it"},{"appliesNote":"","detail":"Factory reset the device using the manufacturer's steps for your exact model. A reset done by this app is not possible: this app never wipes a device, and only you can run the reset on the device itself.","id":"reset","order":5,"title":"Factory reset"}]},"windows":{"label":"Windows","last_checked":"2026-10-30","source":"Generic sequence in the order manufacturers commonly describe; follow your manufacturer's steps for your exact model","steps":[{"appliesNote":"","detail":"Back up files you want to keep, using the backup method your manufacturer describes for your exact model. Do not move on until you have checked the backup.","id":"backup","order":1,"title":"Back up"},{"appliesNote":"","detail":"Sign out of your accounts on the device, including your Microsoft account, using the manufacturer's steps for your exact model.","id":"signout","order":2,"title":"Sign out of accounts"},{"appliesNote":"Skip if your device has no memory card.","detail":"Remove any memory card, if your device has one. Skip this step if your device has no memory card.","id":"simsd","order":3,"title":"Remove SIM and memory card where applicable"},{"appliesNote":"Only where the operating system offers this step.","detail":"If your device or operating system offers an encryption step, follow the manufacturer's steps for it. If it does not offer one, move on to the factory reset.","id":"encrypt","order":4,"title":"Encrypt where the operating system offers it"},{"appliesNote":"","detail":"Factory reset the device using the manufacturer's steps for your exact model. A reset done by this app is not possible: this app never wipes a device, and only you can run the reset on the device itself.","id":"reset","order":5,"title":"Factory reset"}]}}};

var HONESTY_LINE = "Guidance only \u2014 follow your manufacturer's steps for your exact model.";

var BAND_LABELS = {
  "Reuse": "Reuse",
  "Reuse with limits": "Reuse with limits",
  "Recycle": "Recycle"
};

var FACTOR_LABELS = {
  battery: "Battery",
  connectivity: "Connectivity",
  osSupport: "Software support",
  powersOn: "Powers on",
  screen: "Screen",
  storage: "Storage"
};

var KNOWN_VALUES = {
  deviceType: ["phone", "laptop", "tablet", "router"],
  osFamily: ["ios", "android", "windows", "macos", "chromeos", "router-firmware", "unknown"],
  osSupport: ["supported", "unsupported", "unknown"],
  powersOn: ["yes", "no", "unknown"],
  condition: ["works", "not-working", "unknown"],
  goal: ["keep in family", "donate", "save money", "reduce waste"],
  recipient: ["myself", "family adult", "child", "another person or organisation"]
};

/* Normalise an enum answer: anything not in the allowed list becomes
   "unknown". A bogus value is never mislabelled as a user-confirmed
   failure, and an unrecognised device type never silently becomes a phone. */
function normEnum(value, allowed) {
  if (value === undefined || value === null) return "unknown";
  var v = String(value).trim().toLowerCase();
  return allowed.indexOf(v) !== -1 ? v : "unknown";
}

function norm(value, fallback) {
  if (value === undefined || value === null || value === "") return fallback;
  return String(value).trim();
}

/* Diagnose one device. Input fields:
   deviceType: phone | laptop | tablet | router (anything else -> "unknown")
   osFamily: ios | android | windows | macos | chromeos | router-firmware | unknown
   osSupport: supported | unsupported | unknown
   powersOn: yes | no | unknown
   battery, screen, storage, connectivity: works | not-working | unknown
   goal: keep in family | donate | save money | reduce waste
   recipient: myself | family adult | child | another person or organisation
   makeModel: free text (never a serial, IMEI, credential, or photo)
   diagnose(null) and diagnose({}) are safe: every answer becomes "unknown". */
function diagnose(input, kb) {
  kb = kb || EMBEDDED_KB;
  input = input || {};
  var deviceType = normEnum(input.deviceType, KNOWN_VALUES.deviceType);
  var osSupport = normEnum(input.osSupport, KNOWN_VALUES.osSupport);
  var powersOn = normEnum(input.powersOn, KNOWN_VALUES.powersOn);
  var answers = {
    battery: normEnum(input.battery, KNOWN_VALUES.condition),
    connectivity: normEnum(input.connectivity, KNOWN_VALUES.condition),
    screen: normEnum(input.screen, KNOWN_VALUES.condition),
    storage: normEnum(input.storage, KNOWN_VALUES.condition)
  };

  var factors = [];
  function addFactor(key, answer, goodText, badText) {
    if (answer === "unknown") {
      factors.push({ factor: key, label: FACTOR_LABELS[key], result: "Not checked", basis: "Not verified \u2014 check on the device", detail: "You did not confirm this, so it is treated as not checked." });
    } else if (answer === "works" || answer === "yes" || answer === "supported") {
      factors.push({ factor: key, label: FACTOR_LABELS[key], result: goodText, basis: "You told us: this works", detail: "Based on your answer." });
    } else {
      factors.push({ factor: key, label: FACTOR_LABELS[key], result: badText, basis: "You told us: this does not work", detail: "Based on your answer." });
    }
  }
  addFactor("powersOn", powersOn === "yes" ? "works" : powersOn === "no" ? "not-working" : "unknown", "Powers on", "Does not power on");
  addFactor("battery", answers.battery, "Works", "Does not work");
  addFactor("screen", answers.screen, "Works", "Does not work");
  addFactor("storage", answers.storage, "Works", "Does not work");
  addFactor("connectivity", answers.connectivity, "Works", "Does not work");
  if (osSupport === "unknown") {
    factors.push({ factor: "osSupport", label: FACTOR_LABELS.osSupport, result: "Not checked", basis: "Not verified \u2014 check on the device", detail: "Support status was not confirmed, so it is treated as not checked." });
  } else if (osSupport === "supported") {
    factors.push({ factor: "osSupport", label: FACTOR_LABELS.osSupport, result: "Still supported", basis: "You told us: still supported", detail: "Based on your answer. This is not a check of your exact model." });
  } else {
    factors.push({ factor: "osSupport", label: FACTOR_LABELS.osSupport, result: "No longer supported", basis: "You told us: no longer supported", detail: "Based on your answer. This is not a check of your exact model." });
  }

  var anyUnknown = factors.some(function (f) { return f.basis.indexOf("Not verified") === 0; });
  var allCoreFail = answers.battery === "not-working" && answers.screen === "not-working" && answers.connectivity === "not-working";

  /* Band precedence (see design.md): (1) router fail-safe gate decides
     that no network role is ever offered; within that gate a dead device
     still goes to Recycle, not to capped reuse. (2) Dead / all-core-fail
     goes to Recycle — dead precedes the unsupported-OS cap, because a
     device that does not power on cannot be reused even with limits.
     (3) Unsupported OS caps at Reuse with limits. (4) Any unknown factor
     caps at Reuse with limits. (5) Otherwise Reuse. */
  var band;
  var failSafe = false;
  var reasons = [];
  var routerFailSafe = deviceType === "router" && (osSupport === "unsupported" || osSupport === "unknown");
  if (routerFailSafe) failSafe = true;
  if (routerFailSafe && (powersOn === "no" || allCoreFail)) {
    band = "Recycle";
    if (powersOn === "no") reasons.push("The device does not power on.");
    if (allCoreFail) reasons.push("Battery, screen, and connectivity all fail.");
    if (osSupport === "unsupported") reasons.push("This router no longer receives firmware support, so it must not be reused as a network device.");
    else reasons.push("Firmware support for this router is not confirmed, so it must not be reused as a network device.");
  } else if (routerFailSafe && osSupport === "unsupported") {
    band = "Recycle";
    reasons.push("This router no longer receives firmware support, so it must not be reused as a network device.");
  } else if (routerFailSafe) {
    band = "Reuse with limits";
    reasons.push("Firmware support for this router is not confirmed, so it must not be reused as a network device.");
  } else if (powersOn === "no" || allCoreFail) {
    band = "Recycle";
    if (powersOn === "no") reasons.push("The device does not power on.");
    if (allCoreFail) reasons.push("Battery, screen, and connectivity all fail.");
  } else if (osSupport === "unsupported") {
    band = "Reuse with limits";
    reasons.push("Software support has ended, so sensitive and security uses are not offered.");
    if (anyUnknown) reasons.push("At least one factor is not checked, so the band is capped at reuse with limits.");
  } else if (anyUnknown) {
    band = "Reuse with limits";
    reasons.push("At least one factor is not checked, so the band is capped at reuse with limits.");
  } else {
    band = "Reuse";
    reasons.push("Every factor you confirmed works, and support is still offered.");
  }

  /* Single-known-failure adjustments (plan selection applies the rest):
     a tablet whose screen is known dead gets no display plan at all, so
     it goes to Recycle; a laptop whose storage is known dead is capped
     from the homework-and-media plan to the offline plan that carries
     files on a USB drive or memory card instead. */
  if (deviceType === "tablet" && answers.screen === "not-working" && band !== "Recycle") {
    band = "Recycle";
    reasons.push("The screen does not work, so no display-based reuse plan is offered.");
  }
  if (deviceType === "laptop" && answers.storage === "not-working" && band === "Reuse") {
    band = "Reuse with limits";
    reasons.push("Storage does not work, so the homework-and-media plan is not offered; the capped plan uses files carried on a USB drive or memory card instead.");
  }
  if (deviceType === "unknown") {
    if (band !== "Recycle") {
      band = "Reuse with limits";
      reasons.push("The device type was not recognised, so the plan is capped at generic guidance.");
    } else {
      reasons.push("The device type was not recognised, so only generic guidance is offered.");
    }
  }

  return {
    band: band,
    deviceType: deviceType,
    failSafe: failSafe,
    factors: factors,
    goal: normEnum(input.goal, KNOWN_VALUES.goal),
    makeModel: norm(input.makeModel, ""),
    osFamily: normEnum(input.osFamily, KNOWN_VALUES.osFamily),
    osSupport: osSupport,
    reasons: reasons,
    recipient: normEnum(input.recipient, KNOWN_VALUES.recipient)
  };
}

/* A plan is a generic template for this device type, or the generic
   cautious fallback. No specific-model entry exists in the knowledge
   base, so every plan is labelled as generic guidance. Plans are
   selected by (device type, band); the goal only supplies a goal note,
   never a separate plan matrix. Returned plans are clones, so adding a
   cannotDo note here never mutates the knowledge base. */
function clonePlan(plan) {
  return JSON.parse(JSON.stringify(plan));
}

function failedFactorKeys(diagnosis) {
  var out = [];
  (diagnosis.factors || []).forEach(function (f) {
    if (f.result === "Does not work" || f.result === "Does not power on") out.push(f.factor);
  });
  return out;
}

function selectPlan(diagnosis, kb) {
  kb = kb || EMBEDDED_KB;
  var recipient = diagnosis.recipient;
  var thirdParty = recipient === "child" || recipient === "family adult" ||
    recipient === "another person or organisation" || recipient === "unknown" ||
    diagnosis.goal === "donate";
  var goalNote = kb.goalNotes && kb.goalNotes[diagnosis.goal] ? kb.goalNotes[diagnosis.goal].note : "";
  /* Handover wording is tailored by recipient: parental wording only
     for a child; an adult or an organisation gets access controls only. */
  var handoverNote = "";
  if (thirdParty) {
    handoverNote = recipient === "child"
      ? "Use a fresh account for the new user, set parental or access controls, and turn on content filtering before handing it over."
      : "Use a fresh account for the new user and set access controls before handing it over.";
  }
  var genericNote = "Generic guidance for this device type and OS family. No specific-model entry was used, because no model-specific information has been verified for your exact model.";

  /* Unknown device type: never silently fall back to phone plans. Offer
     only a safe generic fallback, labelled as such. */
  if (!kb.plans || !kb.plans[diagnosis.deviceType]) {
    var genericPrimary = {
      basisLabel: "Generic guidance",
      basisNote: "Generic guidance only. The device type was not recognised, so no device-specific plan is offered.",
      cannotDo: ["It cannot be used for sensitive purposes, security uses, or any network role until the device type is confirmed."],
      effort: "Low effort: the checklist first.",
      needs: ["The wipe checklist below, completed first"],
      networkRole: false,
      sensitive: false,
      steps: ["Complete the wipe checklist below first.", "Do not use it for sensitive accounts until the device type is confirmed.", "Follow your manufacturer's steps for your exact model."],
      title: "Generic safe reuse \u2014 no device-specific plan"
    };
    var genericAlternative = kb.plans && kb.plans.phone && kb.plans.phone.Recycle
      ? clonePlan(kb.plans.phone.Recycle.primary) : clonePlan(genericPrimary);
    genericAlternative.basisLabel = "Generic guidance";
    genericAlternative.basisNote = "Generic guidance only. The device type was not recognised, so no device-specific plan is offered.";
    return {
      alternative: genericAlternative,
      band: diagnosis.band,
      basisLabel: "Generic guidance",
      basisNote: genericPrimary.basisNote,
      fallbackDeviceType: true,
      genericFallback: true,
      genericNote: genericNote,
      goalNote: goalNote,
      handoverNote: handoverNote,
      primary: genericPrimary,
      recycleRoute: diagnosis.band === "Recycle" ? kb.recycleRoute : null,
      thirdParty: thirdParty
    };
  }

  var byType = kb.plans[diagnosis.deviceType];
  var entry = byType[diagnosis.band] || byType["Reuse with limits"];
  var primary = clonePlan(entry.primary);
  var alternative = clonePlan(entry.alternative);

  /* Router basis notes are reason-aware: the fail-safe note is used
     only when the reason really is firmware. A router capped because
     some other factor is not checked gets a generic cap note, and a
     router that is both unconfirmed and dead gets a Recycle note that
     says so instead of claiming support has ended. */
  if (diagnosis.deviceType === "router") {
    if (diagnosis.band === "Reuse with limits" && diagnosis.osSupport !== "unknown") {
      var capNote = "Generic guidance for this device type and OS family, not a check of your exact model. This band is capped because at least one factor is not checked; it is not a firmware fail-safe.";
      primary.basisNote = capNote;
      alternative.basisNote = capNote;
    }
    if (diagnosis.band === "Recycle" && diagnosis.osSupport === "unknown") {
      primary.basisNote = "Fail-safe: firmware support is not confirmed and the device does not power on, so no network role is offered.";
      alternative.basisNote = "Fail-safe: firmware support is not confirmed, so no network role is offered.";
    }
  }

  var failed = failedFactorKeys(diagnosis);
  /* Single-known-failure plan switch: a phone whose connectivity is
     known dead must not keep the home-camera plan, which needs Wi-Fi.
     Its alternative, the offline media player, needs no connectivity,
     so it becomes the primary, with the failure named explicitly. */
  if (diagnosis.deviceType === "phone" && diagnosis.band === "Reuse" && failed.indexOf("connectivity") !== -1) {
    var swapped = primary;
    primary = alternative;
    alternative = swapped;
    primary.cannotDo.push("It cannot be used as a home camera or for any use that needs Wi-Fi, because connectivity does not work.");
  }
  /* Name the failed factor explicitly in cannotDo wherever the plan
     would otherwise read as if that component worked. */
  if (diagnosis.deviceType === "tablet" && failed.indexOf("screen") !== -1) {
    primary.cannotDo.push("It cannot be used as a display, photo frame, or e-reader, because the screen does not work.");
  }
  if (diagnosis.deviceType === "laptop" && failed.indexOf("storage") !== -1) {
    if (primary.cannotDo.join(" ").toLowerCase().indexOf("storage does not work") === -1) {
      primary.cannotDo.push("It cannot store files or apps on its own storage, because storage does not work \u2014 use files carried on a USB drive or memory card instead.");
    }
  }

  return {
    alternative: alternative,
    band: diagnosis.band,
    basisLabel: primary.basisLabel,
    basisNote: primary.basisNote,
    genericFallback: true,
    genericNote: genericNote,
    goalNote: goalNote,
    handoverNote: handoverNote,
    primary: primary,
    recycleRoute: primary.recycleRoute ? kb.recycleRoute : null,
    thirdParty: thirdParty
  };
}

function getWipeSteps(osFamily, kb) {
  kb = kb || EMBEDDED_KB;
  var group = (kb.wipeSteps && kb.wipeSteps[osFamily]) || kb.wipeSteps.unknown;
  var steps = group.steps.slice().sort(function (a, b) { return a.order - b.order; });
  return { label: group.label, source: group.source, last_checked: group.last_checked, steps: steps };
}

/* Completion = every step Done OR marked Does not apply. A step that
   does not apply (no SIM/memory card, or no encrypt step offered) can
   honestly be marked N/A instead of being ticked as done. */
function stepResolved(checkedIds, naIds, id) {
  return checkedIds.indexOf(id) !== -1 || (naIds || []).indexOf(id) !== -1;
}

function checklistComplete(checkedIds, steps, naIds) {
  naIds = naIds || [];
  return steps.every(function (s) { return stepResolved(checkedIds, naIds, s.id); });
}

function handoverReady(plan, checkedIds, steps, naIds) {
  if (!plan.thirdParty) return true;
  return checklistComplete(checkedIds, steps, naIds);
}

function escapeHtml(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderFactors(factors) {
  var items = factors.map(function (f) {
    return "<li><strong>" + escapeHtml(f.label) + ":</strong> " + escapeHtml(f.result) +
      "<br><span class=\"basis\">Basis: " + escapeHtml(f.basis) + "</span>" +
      "<br><span>" + escapeHtml(f.detail) + "</span></li>";
  }).join("");
  return "<ul>" + items + "</ul>";
}

function renderPlanBlock(title, plan) {
  var needs = plan.needs.map(function (n) { return "<li>" + escapeHtml(n) + "</li>"; }).join("");
  var cannot = plan.cannotDo.map(function (c) { return "<li>" + escapeHtml(c) + "</li>"; }).join("");
  var steps = plan.steps.map(function (s) { return "<li>" + escapeHtml(s) + "</li>"; }).join("");
  return "<h3>" + escapeHtml(title) + ": " + escapeHtml(plan.title) + "</h3>" +
    "<p class=\"basis\">Basis: " + escapeHtml(plan.basisLabel) + " \u2014 " + escapeHtml(plan.basisNote || "") + "</p>" +
    "<p><strong>What it needs:</strong></p><ul>" + needs + "</ul>" +
    "<p><strong>What it cannot do:</strong></p><ul>" + cannot + "</ul>" +
    "<p><strong>Setup steps:</strong></p><ol>" + steps + "</ol>" +
    "<p><strong>Effort:</strong> " + escapeHtml(plan.effort) + "</p>";
}

/* ---- Browser rendering (skipped when loaded in Node for tests) ---- */
var state = { diagnosis: null, plan: null, steps: null, checked: [], notApplicable: [] };

/* Full clear: drops the diagnosis and plan, hides the result sections
   (the caller hides them and resets the form), and empties the
   checklist state. Testable in Node without a DOM. */
function clearState(s) {
  s.diagnosis = null;
  s.plan = null;
  s.steps = null;
  s.checked = [];
  s.notApplicable = [];
  return s;
}

function createEmptyState() {
  return { diagnosis: null, plan: null, steps: null, checked: [], notApplicable: [] };
}

function readIntake() {
  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value : "";
  }
  return {
    battery: val("battery"),
    connectivity: val("connectivity"),
    deviceType: val("deviceType"),
    goal: val("goal"),
    makeModel: val("makeModel"),
    osFamily: val("osFamily"),
    osSupport: val("osSupport"),
    powersOn: val("powersOn"),
    recipient: val("recipient"),
    screen: val("screen"),
    storage: val("storage")
  };
}

function showSection(id) {
  ["diagnosis", "plan", "checklist", "export"].forEach(function (s) {
    var el = document.getElementById("section-" + s);
    if (el) el.hidden = (s !== id && s !== "export" ? true : el.hidden);
  });
  var target = document.getElementById("section-" + id);
  if (target) { target.hidden = false; target.focus(); }
}

function renderAll() {
  var d = state.diagnosis;
  var plan = state.plan;
  if (!d || !plan) return;
  var diagEl = document.getElementById("diagnosis-content");
  diagEl.innerHTML =
    "<h2 id=\"diagnosis-heading\">Diagnosis: " + escapeHtml(BAND_LABELS[d.band]) + "</h2>" +
    "<p>Device: " + escapeHtml(d.deviceType) + (d.makeModel ? " \u2014 " + escapeHtml(d.makeModel) : "") + "</p>" +
    "<p>This app does not run hardware diagnostics. Results below come from your answers plus generic guidance.</p>" +
    renderFactors(d.factors) +
    "<p><strong>Why this band:</strong> " + d.reasons.map(escapeHtml).join(" ") + "</p>" +
    (d.failSafe ? "<p class=\"warning\">Fail-safe: do not reuse this router as a network device or security device.</p>" : "");
  var planEl = document.getElementById("plan-content");
  var safeguards = "";
  if (plan.thirdParty) {
    safeguards = "<div class=\"safeguards\"><h3>Handing this device to someone else</h3>" +
      "<p>" + escapeHtml(plan.handoverNote || "") + " " +
      "These steps require the wipe checklist below to be complete first.</p>" +
      "<p id=\"handover-status\"></p></div>";
  }
  planEl.innerHTML =
    "<h2 id=\"plan-heading\">Reuse plan</h2>" +
    "<p>" + escapeHtml(plan.genericNote) + "</p>" +
    (plan.goalNote ? "<p><strong>About your goal:</strong> " + escapeHtml(plan.goalNote) + "</p>" : "") +
    renderPlanBlock("Primary plan", plan.primary) +
    renderPlanBlock("Alternative plan", plan.alternative) +
    safeguards;
  renderChecklist();
  renderExport();
  showSection("diagnosis");
  document.getElementById("section-plan").hidden = false;
  document.getElementById("section-checklist").hidden = false;
  document.getElementById("section-export").hidden = false;
  enableResultNav();
}

function renderChecklist() {
  var wrap = document.getElementById("checklist-content");
  if (!state.steps) { wrap.innerHTML = ""; return; }
  var steps = state.steps.steps;
  var items = steps.map(function (s, idx) {
    var earlierResolved = steps.slice(0, idx).every(function (prev) {
      return stepResolved(state.checked, state.notApplicable, prev.id);
    });
    var disabled = earlierResolved ? "" : " disabled";
    var doneChecked = state.checked.indexOf(s.id) !== -1 ? " checked" : "";
    var naChecked = state.notApplicable.indexOf(s.id) !== -1 ? " checked" : "";
    return "<li><strong>Step " + s.order + ": " + escapeHtml(s.title) + "</strong> \u2014 " + escapeHtml(s.detail) +
      (s.appliesNote ? " <em>(" + escapeHtml(s.appliesNote) + ")</em>" : "") + "<br>" +
      "<label><input type=\"checkbox\" data-step=\"" + escapeHtml(s.id) + "\" data-kind=\"done\"" + doneChecked + disabled + " aria-describedby=\"checklist-intro\"> Done</label> " +
      "<label><input type=\"checkbox\" data-step=\"" + escapeHtml(s.id) + "\" data-kind=\"na\"" + naChecked + disabled + " aria-describedby=\"checklist-intro\"> Does not apply</label></li>";
  }).join("");
  wrap.innerHTML =
    "<h2 id=\"checklist-heading\">Wipe checklist</h2>" +
    "<p id=\"checklist-intro\">Wiping is destructive. Tick each step yourself, in order, only after you have done it on the device. " +
    "This app cannot undo a reset, and it never wipes a device for you. Steps are a generic sequence in the order manufacturers commonly describe; " +
    HONESTY_LINE + " Mark a step \u201cDoes not apply\u201d only when it genuinely does not apply to your device (for example, no SIM or memory card, or no encrypt step offered). Later steps stay disabled until earlier steps are Done or marked Does not apply.</p>" +
    "<p>Steps for: " + escapeHtml(state.steps.label) + "</p>" +
    "<ol>" + items + "</ol>" +
    "<p id=\"checklist-progress\"></p>";
  wrap.querySelectorAll("input[type=checkbox]").forEach(function (box) {
    box.addEventListener("change", function () {
      var id = box.getAttribute("data-step");
      var kind = box.getAttribute("data-kind");
      if (kind === "done") {
        if (box.checked) {
          if (state.checked.indexOf(id) === -1) state.checked.push(id);
          state.notApplicable = state.notApplicable.filter(function (x) { return x !== id; });
        } else {
          state.checked = state.checked.filter(function (x) { return x !== id; });
        }
      } else {
        if (box.checked) {
          if (state.notApplicable.indexOf(id) === -1) state.notApplicable.push(id);
          state.checked = state.checked.filter(function (x) { return x !== id; });
        } else {
          state.notApplicable = state.notApplicable.filter(function (x) { return x !== id; });
        }
      }
      try {
        window.localStorage.setItem("secondlife-tech", JSON.stringify({ checked: state.checked, notApplicable: state.notApplicable }));
      } catch (err) { /* storage is optional */ }
      updateChecklistStatus();
      renderExport();
    });
  });
  updateChecklistStatus();
}

/* Enforce checklist order in place (keeps focus): a step's controls
   are disabled until every earlier step is Done or Does not apply. */
function updateChecklistOrder() {
  var wrap = document.getElementById("checklist-content");
  if (!wrap || !state.steps) return;
  var steps = state.steps.steps;
  wrap.querySelectorAll("input[type=checkbox]").forEach(function (box) {
    var idx = steps.findIndex(function (s) { return s.id === box.getAttribute("data-step"); });
    if (idx < 0) return;
    var earlierResolved = steps.slice(0, idx).every(function (prev) {
      return stepResolved(state.checked, state.notApplicable, prev.id);
    });
    box.disabled = !earlierResolved;
  });
}

function updateChecklistStatus() {
  if (!state.steps) return;
  var steps = state.steps.steps;
  var resolved = steps.filter(function (s) { return stepResolved(state.checked, state.notApplicable, s.id); }).length;
  var done = checklistComplete(state.checked, steps, state.notApplicable);
  var p = document.getElementById("checklist-progress");
  if (p) p.textContent = done ? "Checklist complete: every step is Done or marked Does not apply." : "Checklist in progress: " + resolved + " of " + steps.length + " steps Done or marked Does not apply.";
  var h = document.getElementById("handover-status");
  if (h) {
    h.textContent = handoverReady(state.plan, state.checked, steps, state.notApplicable)
      ? "Handover reminders can now be followed: the wipe checklist is complete."
      : "Handover is not ready yet: complete every wipe step above before handing this device to someone else.";
  }
  updateChecklistOrder();
}

function renderExport() {
  var el = document.getElementById("export-content");
  var d = state.diagnosis;
  var plan = state.plan;
  if (!d || !plan || !state.steps) { el.innerHTML = ""; return; }
  var steps = state.steps.steps;
  var rows = steps.map(function (s) {
    var status = state.checked.indexOf(s.id) !== -1 ? "Done"
      : state.notApplicable.indexOf(s.id) !== -1 ? "Does not apply (N/A)" : "Not done";
    return "<li>Step " + s.order + ": " + escapeHtml(s.title) + " \u2014 " + status +
      "<br><span>" + escapeHtml(s.detail) + "</span></li>";
  }).join("");
  var recycle = "";
  if (plan.recycleRoute) {
    recycle = "<h3>" + escapeHtml(plan.recycleRoute.title) + "</h3><p>" + escapeHtml(plan.recycleRoute.detail) + "</p>";
  }
  var failSafeBlock = d.failSafe
    ? "<p class=\"warning\">Fail-safe: do not reuse this router as a network device or security device.</p>" : "";
  var handoverBlock = "";
  if (plan.thirdParty) {
    var ready = handoverReady(plan, state.checked, steps, state.notApplicable);
    handoverBlock = "<div class=\"safeguards\"><h3>Handing this device to someone else</h3>" +
      "<p>" + escapeHtml(plan.handoverNote || "") + "</p>" +
      (ready
        ? "<p>Ready to hand over: the wipe checklist is complete.</p>"
        : "<p class=\"warning\">NOT READY TO HAND OVER \u2014 complete every wipe step above (Done or Does not apply) before handing this device to someone else.</p>") +
      "</div>";
  }
  el.innerHTML =
    "<h2 id=\"export-heading\">Your plan (one page per device)</h2>" +
    "<p>" + HONESTY_LINE + "</p>" +
    "<p>Device: " + escapeHtml(d.deviceType) + (d.makeModel ? " \u2014 " + escapeHtml(d.makeModel) : "") + "</p>" +
    "<h3>Diagnosis: " + escapeHtml(BAND_LABELS[d.band]) + "</h3>" +
    renderFactors(d.factors) +
    "<p><strong>Why this band:</strong> " + d.reasons.map(escapeHtml).join(" ") + "</p>" +
    failSafeBlock +
    (plan.goalNote ? "<p><strong>About your goal:</strong> " + escapeHtml(plan.goalNote) + "</p>" : "") +
    renderPlanBlock("Chosen primary plan", plan.primary) +
    renderPlanBlock("Alternative plan", plan.alternative) +
    handoverBlock +
    "<p>Wiping is destructive. Only you can run a reset on the device. " +
    "This app cannot undo a reset. Steps are a generic sequence in the order " +
    "manufacturers commonly describe. " + HONESTY_LINE + "</p>" +
    "<h3>Wipe checklist state</h3><ul>" + rows + "</ul>" +
    recycle;
}

function enableResultNav() {
  document.querySelectorAll("nav a[aria-disabled]").forEach(function (a) {
    a.removeAttribute("aria-disabled");
  });
}

function initNav() {
  document.querySelectorAll("nav a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (a.getAttribute("aria-disabled") === "true") return;
      var target = document.querySelector(a.getAttribute("href"));
      if (target && !target.hidden) {
        target.focus();
        if (target.scrollIntoView) target.scrollIntoView();
      }
    });
  });
}

function init() {
  initNav();
  var form = document.getElementById("intake-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = readIntake();
    state.diagnosis = diagnose(input, EMBEDDED_KB);
    state.plan = selectPlan(state.diagnosis, EMBEDDED_KB);
    state.steps = getWipeSteps(state.diagnosis.osFamily, EMBEDDED_KB);
    state.checked = [];
    state.notApplicable = [];
    try {
      window.localStorage.setItem("secondlife-tech", JSON.stringify({ input: input, checked: [], notApplicable: [] }));
    } catch (err) { /* storage is optional */ }
    renderAll();
  });
  var printBtn = document.getElementById("print-button");
  if (printBtn) printBtn.addEventListener("click", function () {
    if (!state.diagnosis) return;
    renderExport(); window.print();
  });
  var clearBtn = document.getElementById("clear-button");
  if (clearBtn) clearBtn.addEventListener("click", function () {
    try { window.localStorage.removeItem("secondlife-tech"); } catch (err) { /* storage is optional */ }
    clearState(state);
    if (form) form.reset();
    ["diagnosis", "plan", "checklist", "export"].forEach(function (s) {
      var sec = document.getElementById("section-" + s);
      if (sec) sec.hidden = true;
      var content = document.getElementById(s + "-content");
      if (content) content.innerHTML = "";
    });
    document.querySelectorAll("nav a").forEach(function (a) {
      if (a.getAttribute("href") !== "#section-intake") a.setAttribute("aria-disabled", "true");
    });
    var intake = document.getElementById("section-intake");
    if (intake) intake.focus();
  });
  var kbNote = document.getElementById("kb-version");
  if (kbNote) kbNote.textContent = "Knowledge base version " + EMBEDDED_KB.version + ", prepared " + EMBEDDED_KB.last_checked + ".";
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { diagnose: diagnose, selectPlan: selectPlan, getWipeSteps: getWipeSteps, checklistComplete: checklistComplete, handoverReady: handoverReady, stepResolved: stepResolved, clearState: clearState, createEmptyState: createEmptyState, EMBEDDED_KB: EMBEDDED_KB, BAND_LABELS: BAND_LABELS };
}
if (typeof window !== "undefined") {
  window.SecondLife = { diagnose: diagnose, selectPlan: selectPlan, getWipeSteps: getWipeSteps, checklistComplete: checklistComplete, handoverReady: handoverReady, stepResolved: stepResolved, clearState: clearState, createEmptyState: createEmptyState, EMBEDDED_KB: EMBEDDED_KB };
  document.addEventListener("DOMContentLoaded", init);
}
