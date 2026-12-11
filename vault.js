// Private details, locked with the app PIN.
// The PIN never leaves the phone and is never saved in this repo.
// Private details are encrypted in the browser (AES-GCM, key from PBKDF2-SHA-256)
// and only the encrypted blob is stored in the shared plan.
(function () {
  const ITER = 600000;
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function key(pin, salt, iter) {
    const base = await crypto.subtle.importKey("raw", enc.encode(String(pin)), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" }, base,
      { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }

  async function lock(data, pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const k = await key(pin, salt, ITER);
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, enc.encode(JSON.stringify(data || {})));
    return { v: 1, it: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
  }

  // Throws if the PIN is wrong.
  async function unlock(blob, pin) {
    const k = await key(pin, unb64(blob.salt), blob.it || ITER);
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(blob.iv) }, k, unb64(blob.ct));
    return JSON.parse(dec.decode(pt));
  }

  window.Vault = { lock, unlock, supported: () => !!(window.crypto && crypto.subtle) };
})();
