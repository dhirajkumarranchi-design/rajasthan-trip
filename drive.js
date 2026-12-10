// Google Drive upload. Uses Google Identity Services (token flow) and the
// Drive v3 resumable upload API. Scope "drive.file" lets the app see only
// files and folders that the app itself creates.

(function () {
  const SCOPE = "https://www.googleapis.com/auth/drive.file";
  const CHUNK = 8 * 1024 * 1024; // 8 MB, must be a multiple of 256 KB
  const LS_FOLDER = "rtp.driveFolderId";

  let tokenClient = null;
  let token = null;
  let tokenExpires = 0;

  function configured() {
    const id = (window.CONFIG && window.CONFIG.GOOGLE_CLIENT_ID) || "";
    return id && !id.startsWith("PASTE_");
  }

  function waitForGis() {
    return new Promise((resolve, reject) => {
      let tries = 0;
      (function check() {
        if (window.google && google.accounts && google.accounts.oauth2) return resolve();
        if (++tries > 50) return reject(new Error("Google sign-in did not load. Check your connection."));
        setTimeout(check, 100);
      })();
    });
  }

  async function getToken(interactive) {
    if (token && Date.now() < tokenExpires - 60000) return token;
    await waitForGis();
    return new Promise((resolve, reject) => {
      if (!tokenClient) {
        tokenClient = google.accounts.oauth2.initTokenClient({
          client_id: window.CONFIG.GOOGLE_CLIENT_ID,
          scope: SCOPE,
          callback: () => {}
        });
      }
      tokenClient.callback = (resp) => {
        if (resp.error) return reject(new Error("Sign-in failed: " + resp.error));
        token = resp.access_token;
        tokenExpires = Date.now() + (resp.expires_in || 3600) * 1000;
        resolve(token);
      };
      tokenClient.error_callback = (err) => reject(new Error("Sign-in closed: " + (err.type || "unknown")));
      tokenClient.requestAccessToken({ prompt: interactive ? "consent" : "" });
    });
  }

  async function api(path, opts = {}) {
    const t = await getToken(false);
    const res = await fetch("https://www.googleapis.com/drive/v3/" + path, {
      ...opts,
      headers: { Authorization: "Bearer " + t, "Content-Type": "application/json", ...(opts.headers || {}) }
    });
    if (!res.ok) throw new Error("Drive error " + res.status);
    return res.json();
  }

  async function ensureFolder() {
    const saved = localStorage.getItem(LS_FOLDER);
    if (saved) {
      try {
        const f = await api("files/" + saved + "?fields=id,trashed");
        if (!f.trashed) return saved;
      } catch (e) { /* folder gone, make a new one */ }
    }
    const name = window.CONFIG.DRIVE_FOLDER_NAME.replace(/'/g, "\\'");
    const q = encodeURIComponent(`name='${name}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
    const found = await api("files?q=" + q + "&fields=files(id)");
    let id = found.files && found.files[0] && found.files[0].id;
    if (!id) {
      const made = await api("files?fields=id", {
        method: "POST",
        body: JSON.stringify({ name: window.CONFIG.DRIVE_FOLDER_NAME, mimeType: "application/vnd.google-apps.folder" })
      });
      id = made.id;
    }
    localStorage.setItem(LS_FOLDER, id);
    return id;
  }

  function folderUrl() {
    const id = localStorage.getItem(LS_FOLDER);
    return id ? "https://drive.google.com/drive/folders/" + id : null;
  }

  async function startSession(file, folderId) {
    const t = await getToken(false);
    const res = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + t,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": file.type || "application/octet-stream",
        "X-Upload-Content-Length": String(file.size)
      },
      body: JSON.stringify({
        name: file.name,
        parents: [folderId],
        description: "Uploaded from trip planner on " + new Date().toLocaleString()
      })
    });
    if (!res.ok) throw new Error("Could not start upload (" + res.status + ")");
    const url = res.headers.get("Location");
    if (!url) throw new Error("Drive did not return an upload link.");
    return url;
  }

  function putChunk(url, file, start, end, onProgress) {
    return new Promise(async (resolve, reject) => {
      const t = await getToken(false).catch(reject);
      const xhr = new XMLHttpRequest();
      xhr.open("PUT", url);
      xhr.setRequestHeader("Authorization", "Bearer " + t);
      xhr.setRequestHeader("Content-Range", `bytes ${start}-${end - 1}/${file.size}`);
      xhr.upload.onprogress = (e) => onProgress(start + e.loaded);
      xhr.onload = () => {
        if (xhr.status === 200 || xhr.status === 201) return resolve({ done: true, body: JSON.parse(xhr.responseText || "{}") });
        if (xhr.status === 308) {
          const range = xhr.getResponseHeader("Range");
          const next = range ? parseInt(range.split("-")[1], 10) + 1 : end;
          return resolve({ done: false, next });
        }
        reject(new Error("Upload stopped (" + xhr.status + ")"));
      };
      xhr.onerror = () => reject(new Error("Network error. Try again on Wi-Fi."));
      xhr.send(file.slice(start, end));
    });
  }

  async function uploadFile(file, onProgress) {
    const folderId = await ensureFolder();
    const url = await startSession(file, folderId);
    let offset = 0;
    let retries = 0;
    while (true) {
      const end = Math.min(offset + CHUNK, file.size);
      try {
        const r = await putChunk(url, file, offset, end, (sent) => onProgress(sent / file.size));
        if (r.done) { onProgress(1); return r.body; }
        offset = r.next;
        retries = 0;
      } catch (e) {
        if (++retries > 3) throw e;
        await new Promise((r) => setTimeout(r, 1500 * retries));
      }
    }
  }

  window.Drive = {
    configured,
    signIn: () => getToken(true),
    signedIn: () => !!token && Date.now() < tokenExpires,
    ensureFolder,
    folderUrl,
    uploadFile
  };
})();
