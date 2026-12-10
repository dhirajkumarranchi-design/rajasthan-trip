/**
 * Rajasthan Trip: shared live plan.
 * Paste this into a new Google Apps Script project, set a PIN (see README),
 * then Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
 *
 * GET  -> { plan, version, updatedAt, updatedBy }
 * POST -> body (text/plain JSON): { pin, baseVersion, plan, by }
 */

function doGet() {
  const p = PropertiesService.getScriptProperties();
  return json_(state_(p));
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = PropertiesService.getScriptProperties();
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const pin = p.getProperty("PIN");
    if (!pin) return json_({ error: "No PIN is set on the server. Run setPin() once." });
    if (String(body.pin) !== String(pin)) return json_({ error: "Wrong PIN." });

    const now = state_(p);
    if (Number(body.baseVersion) !== now.version) {
      return json_({ error: "conflict", ...now });
    }
    const text = JSON.stringify(body.plan || {});
    if (text.length > 8500) return json_({ error: "Plan is too large to save." });

    const version = now.version + 1;
    p.setProperties({
      PLAN: text,
      VERSION: String(version),
      UPDATED_AT: new Date().toISOString(),
      UPDATED_BY: String(body.by || "Someone").slice(0, 40)
    });
    return json_({ ok: true, ...state_(p) });
  } finally {
    lock.releaseLock();
  }
}

function state_(p) {
  return {
    plan: JSON.parse(p.getProperty("PLAN") || "null"),
    version: Number(p.getProperty("VERSION") || 0),
    updatedAt: p.getProperty("UPDATED_AT") || null,
    updatedBy: p.getProperty("UPDATED_BY") || null
  };
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Run this once from the editor. Change CHANGE_ME to your PIN in Apps Script only.
 *  Do not save your real PIN in GitHub: this repo is public. */
function setPin() {
  PropertiesService.getScriptProperties().setProperty("PIN", "CHANGE_ME");
}
