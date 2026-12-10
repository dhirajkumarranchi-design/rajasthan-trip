// Shared live plan through a Google Apps Script web app.
// GET reads the plan. POST uses text/plain so the browser sends no CORS preflight.
(function () {
  const url = () => (window.CONFIG && window.CONFIG.SYNC_URL) || "";

  async function pull() {
    const res = await fetch(url() + "?t=" + Date.now(), { method: "GET", redirect: "follow" });
    if (!res.ok) throw new Error("Could not read the shared plan (" + res.status + ").");
    return res.json();
  }

  async function push({ plan, baseVersion, pin, by }) {
    const res = await fetch(url(), {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ plan, baseVersion, pin, by })
    });
    if (!res.ok) throw new Error("Could not save the shared plan (" + res.status + ").");
    return res.json();
  }

  window.Sync = { enabled: () => !!url(), pull, push };
})();
