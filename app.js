(function () {
  const T = window.TRIP;
  const P = T.places;
  const LS = { plan: "rt.plan.v2", me: "rt.me", done: "rt.done", wiki: "rt.wiki", log: "rt.uploads" };
  const SIGHTS = new Set(["jaswant", "toorji", "bluecity", "rockpark", "mandore", "kaylana", "umaid"]);

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const clone = (o) => JSON.parse(JSON.stringify(o));

  // ---------- state ----------
  let tab = "journey";
  let dayIdx = todayIdx();
  let shared = load(LS.plan, null) || { plan: freshPlan("R"), version: 0, updatedAt: null, updatedBy: null };
  let draft = null;                 // a copy of the plan while editing
  let me = load(LS.me, {});
  let done = load(LS.done, {});
    let log = load(LS.log, []);
  let editingCity = null;
  let insertAfter = null;
  let sortable = null;
  let justDragged = 0;
  let dayMenu = null;
  let syncState = Sync.enabled() ? "loading" : "local";
  let mapObj = null, sheetMap = null;
  // App lock: the PIN stays in this tab only. Private details are decrypted in memory.
  let appPin = null, secrets = null, lockMsg = "", lockBusy = false, wrongTries = 0, editingPriv = null, changingPin = false;
  try { appPin = sessionStorage.getItem("rt.pin"); } catch {}
  const queue = [];

  function freshDay(day, base) {
    const picks = {};
    day.stops.forEach((s) => { if (s.times[base]) picks[s.id] = true; });
    return { base, picks, times: {}, custom: [], durations: {} };
  }
  function freshPlan(base) {
    const days = {};
    T.days.forEach((d) => (days[d.id] = freshDay(d, base)));
    return { days, stay: {} };
  }
  const plan = () => (draft || shared.plan);
  const dayState = (d) => { const p = plan(); if (!p.days[d.id]) p.days[d.id] = freshDay(d, "R"); return p.days[d.id]; };

  function todayIdx() {
    const iso = new Date().toLocaleDateString("en-CA");
    const i = T.days.findIndex((d) => d.date === iso);
    return i < 0 ? 0 : i;
  }

  // ---------- plan helpers ----------
  // A stop is in the day if it was picked, or if it belongs to the day's base plan
  // and nobody removed it. New stops added to data.js then show up on every phone.
  function included(st, s) { return !!st.picks[s.id] || (!!s.times[st.base] && !(st.removed || []).includes(s.id)); }
  // Duration in minutes: what you set, else from the place's "time needed", else 30.
  function parseDur(txt) {
    const m = /([\d.]+)\s*(?:[–-]\s*[\d.]+\s*)?(h|min)/.exec(txt || "");
    if (!m) return null;
    return m[2] === "h" ? Math.round(parseFloat(m[1]) * 60) : parseInt(m[1], 10);
  }
  function durOf(st, s) {
    const d = (st.durations || {})[s.id];
    if (d != null) return d;
    if (s.custom) return s.dur || 30;
    if (s.mins) return s.mins;
    if (s.rest || s.fixed) return null;
    return parseDur(((P[s.place] || {}).visit || {}).duration) || 30;
  }
  const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(((m % 60) + 60) % 60).padStart(2, "0")}`;
  function setTime(st, id, t) {
    const c = st.custom.find((x) => x.id === id);
    if (c) c.time = t; else st.times[id] = t;
  }
  function stopsFor(day) {
    const st = dayState(day);
    const list = day.stops.filter((s) => included(st, s)).map((s) => ({ ...s, time: st.times[s.id] || s.times[st.base] || s.times.R || s.times.S2 }));
    st.custom.forEach((c) => list.push({ ...c, custom: true, times: {} }));
    list.forEach((s) => (s.dur = durOf(st, s)));
    return list.sort((a, b) => a.time.localeCompare(b.time));
  }
  // Done: you can tick a stop yourself. If you have not, it counts as done once its end time has passed.
  function endAt(day, s) { return new Date(`${day.date}T${hhmm(mins(s.time) + (s.dur || 30))}:00+05:30`); }
  function isDone(day, s) {
    const k = day.id + ":" + s.id;
    if (k in done) return !!done[k];
    return Date.now() > endAt(day, s).getTime();
  }
  function dayDone(day) {
    const list = stopsFor(day);
    return list.length > 0 && list.every((s) => isDone(day, s));
  }
  // Move a stop to another day. It keeps its place card, time and duration.
  function moveToDay(fromDay, id, toIdx) {
    const toDay = T.days[toIdx];
    if (!toDay || toDay.id === fromDay.id) return;
    const s = stopsFor(fromDay).find((x) => x.id === id);
    if (!s || s.fixed) return;
    const fst = dayState(fromDay), tst = dayState(toDay);
    if (s.custom) fst.custom = fst.custom.filter((c) => c.id !== id);
    else {
      delete fst.picks[id]; delete fst.times[id];
      fst.removed = [...new Set([...(fst.removed || []), id])];
    }
    tst.custom.push({ id: "m" + Date.now(), name: s.name, time: s.time, dur: s.dur || 30, note: s.custom ? s.note : (s.note || ""), place: s.place, moved: true });
    dayIdx = toIdx;
    toast(`Moved to ${toDay.label} at ${fmt(s.time)}. Change the time if needed.`);
  }
  // Move a stop to a new position. Its time is set to fit between its new neighbours.
  function moveTo(day, id, newIndex) {
    const st = dayState(day);
    const all = stopsFor(day);
    const item = all.find((x) => x.id === id);
    if (!item || item.fixed) return;
    const list = all.filter((x) => x.id !== id);
    const prev = list[newIndex - 1], next = list[newIndex];
    let t;
    if (prev) {
      t = mins(prev.time) + (prev.dur || 30);
      if (next && t >= mins(next.time)) t = Math.round((mins(prev.time) + mins(next.time)) / 2);
    } else if (next) {
      t = Math.max(0, mins(next.time) - (item.dur || 30));
    } else return;
    if (next && t >= mins(next.time)) t = mins(next.time) - 1;
    if (prev && t <= mins(prev.time)) t = mins(prev.time) + 1;
    setTime(st, id, hhmm(t));
  }
  function mixLabel(day) {
    const st = dayState(day);
    const same = (b) => day.stops.every((s) => included(st, s) === !!s.times[b]) && !st.custom.length && !Object.keys(st.times).length && !Object.keys(st.durations || {}).length;
    return same("R") ? "Relaxed" : same("S2") ? "Scenario 2" : "Our mix";
  }
  const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  function fmt(t) { const [h, m] = t.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`; }
  function warnings(day, list) {
    const out = {};
    const train = list.find((x) => x.fixed);
    list.forEach((s, i) => {
      const w = [];
      if (s.closes && mins(s.time) > mins(s.closes) - 45) w.push(`Closes at ${fmt(s.closes)}. Go earlier.`);
      const n = list[i + 1];
      if (n && s.dur && mins(s.time) + s.dur > mins(n.time)) w.push(`Runs ${mins(s.time) + s.dur - mins(n.time)} min into the next stop.`);
      else if (n && !s.dur && mins(n.time) - mins(s.time) < 15) w.push(`Next stop is only ${mins(n.time) - mins(s.time)} min later.`);
      if (SIGHTS.has(s.place)) {
        const other = T.days.find((d) => d.id !== day.id && stopsFor(d).some((x) => x.place === s.place));
        if (other) w.push(`Also planned on ${other.label}.`);
      }
      if (train && !s.fixed && !s.afterTrain && mins(s.time) > mins(train.time)) w.push("This is after you leave for the train.");
      if (w.length) out[s.id] = w;
    });
    return out;
  }

  // ---------- Photos from Wikipedia and Wikimedia Commons ----------
  // Up to 3 photos per place: first the photos used in the Wikipedia article,
  // then the top Commons search results for the place's "photos" query.
  const PHOTO_KEY = "rt.photos.v2";
  let photoCache = load(PHOTO_KEY, {});
  const pending = {};
  const BAD = /(map|logo|icon|flag|locator|plan|diagram|seal|emblem|coat_of_arms|\.svg|\.gif|\.tif)/i;
  const sized = (url, w) => url.replace(/\/(\d+)px-/, `/${w}px-`);

  // Photos used in the Wikipedia article, lead photo first (Action API, works with CORS via origin=*).
  async function fromArticle(title) {
    const base = "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&titles=" + encodeURIComponent(title);
    const [lead, imgs] = await Promise.all([
      fetch(base + "&prop=pageimages&piprop=name").then((r) => r.json()).catch(() => null),
      fetch(base + "&generator=images&gimlimit=40&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=1000").then((r) => r.json()).catch(() => null)
    ]);
    const leadName = lead && Object.values((lead.query && lead.query.pages) || {}).map((p) => p.pageimage).find(Boolean);
    const list = Object.values((imgs && imgs.query && imgs.query.pages) || {})
      .filter((p) => p.imageinfo && /jpeg|png|webp/.test(p.imageinfo[0].mime) && p.imageinfo[0].width >= 500 && !BAD.test(p.title))
      .map((p) => ({ name: p.title.replace(/^File:/, "").replace(/ /g, "_"), thumb: sized(p.imageinfo[0].thumburl, 320), full: p.imageinfo[0].thumburl, page: p.imageinfo[0].descriptionurl }));
    if (leadName) list.sort((x, y) => (y.name === leadName) - (x.name === leadName));
    return list;
  }
  async function fromCommons(q) {
    const u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=10"
      + "&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap") + "&prop=imageinfo&iiprop=url|mime&iiurlwidth=1000";
    const r = await fetch(u);
    if (!r.ok) return [];
    const j = await r.json();
    return Object.values((j.query && j.query.pages) || {})
      .sort((x, y) => x.index - y.index)
      .filter((p) => p.imageinfo && /jpeg|png|webp/.test(p.imageinfo[0].mime) && !BAD.test(p.title))
      .map((p) => { const ii = p.imageinfo[0]; return { thumb: sized(ii.thumburl, 320), full: ii.thumburl, page: ii.descriptionurl }; });
  }
  function photosFor(key) {
    const pl = P[key];
    if (!pl) return Promise.resolve([]);
    if (photoCache[key] && photoCache[key].length) return Promise.resolve(photoCache[key]);
    if (pending[key]) return pending[key];
    pending[key] = (async () => {
      let list = [];
      try { if (pl.wiki) list = await fromArticle(pl.wiki); } catch {}
      if (list.length < 3 && pl.photos) { try { list = list.concat(await fromCommons(pl.photos)); } catch {} }
      const seen = new Set();
      list = list.filter((p) => !seen.has(p.full) && seen.add(p.full)).slice(0, 3);
      if (list.length) { photoCache[key] = list; save(PHOTO_KEY, photoCache); }
      return list;
    })();
    return pending[key];
  }

  function hydrateImages(root = document) {
    root.querySelectorAll("[data-img]").forEach((el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const key = el.dataset.img, big = el.dataset.size === "big";
      photosFor(key).then((list) => {
        if (!list.length) return;
        if (!big) {
          const img = new Image();
          img.alt = ""; img.decoding = "async";
          img.onload = () => { el.classList.add("has-img"); el.prepend(img); };
          img.src = list[0].thumb;
          return;
        }
        el.classList.add("has-img", "gallery");
        el.innerHTML = `<div class="slides">${list.map((p, i) =>
          `<a class="slide" href="${p.page}" target="_blank" rel="noopener" aria-label="Photo ${i + 1} of ${list.length}, opens credits">
             <img src="${p.full}" alt="" loading="${i ? "lazy" : "eager"}" decoding="async"></a>`).join("")}</div>
          ${list.length > 1 ? `<div class="dots">${list.map((_, i) => `<span class="${i ? "" : "on"}"></span>`).join("")}</div>` : ""}`;
        const slides = el.querySelector(".slides");
        slides.addEventListener("scroll", () => {
          const i = Math.round(slides.scrollLeft / slides.clientWidth);
          el.querySelectorAll(".dots span").forEach((d, j) => d.classList.toggle("on", j === i));
        }, { passive: true });
      });
    });
  }
  function art(key, size = "small") {
    const pl = P[key] || { kind: "street" };
    return `<div class="art k-${pl.kind}" data-img="${key}" data-size="${size}">
      <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M10 56V30a20 20 0 0 1 40 0v26" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20 56V34a10 10 0 0 1 20 0v22" fill="none" stroke="currentColor" stroke-width="3"/></svg>
    </div>`;
  }

  // ---------- now / next ----------
  function nowNext() {
    const now = new Date();
    const start = new Date(T.start);
    if (now < start) {
      const h = Math.floor((start - now) / 36e5);
      return { mode: "before", text: h >= 24 ? `${Math.floor(h / 24)} days, ${h % 24} hours to go` : `${h} hours to go` };
    }
    const iso = now.toLocaleDateString("en-CA");
    const day = T.days.find((d) => d.date === iso);
    if (!day) return { mode: "after" };
    const list = stopsFor(day);
    const cur = now.getHours() * 60 + now.getMinutes();
    let i = list.findIndex((s) => mins(s.time) > cur);
    const nowStop = i === -1 ? list[list.length - 1] : list[Math.max(0, i - 1)];
    const next = i === -1 ? null : list[i];
    return { mode: "during", day, now: nowStop, next, inMin: next ? mins(next.time) - cur : 0 };
  }

  // ---------- render ----------
  function render() {
    document.querySelectorAll(".tab").forEach((b) => b.dataset.tab === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
    document.body.classList.toggle("editing", !!draft);
    if (mapObj) { mapObj.remove(); mapObj = null; }
    const v = $("#view");
    const locked = !secrets;
    document.body.classList.toggle("locked", locked);
    if (locked) { if (sortable) { sortable.destroy(); sortable = null; } v.className = "view-lock"; v.innerHTML = renderLock(); $("#editbar").hidden = true; return; }
    v.className = "view-" + tab;
    if (sortable) { sortable.destroy(); sortable = null; }
    if (tab === "journey") { v.innerHTML = renderJourney(); attachSort(); }
    if (tab === "map") { v.innerHTML = renderMap(); drawMap(); }
    if (tab === "stay") v.innerHTML = renderStay();
    if (tab === "photos") v.innerHTML = renderPhotos();
    $("#editbar").hidden = !draft;
    hydrateImages(v);
  }

  // Press and hold a stop, then drag it. Works in view mode too:
  // the first move opens "Change the plan" so you can publish it.
  // While dragging, light up the day tab under your finger. Drop there to move the stop to that day.
  function overDay(ev) {
    const pt = ev.touches ? ev.touches[0] : ev;
    if (!pt) return;
    document.querySelectorAll(".day").forEach((d) => {
      const r = d.getBoundingClientRect();
      const inside = pt.clientX >= r.left && pt.clientX <= r.right && pt.clientY >= r.top && pt.clientY <= r.bottom;
      d.classList.toggle("drop", inside && +d.dataset.day !== dayIdx);
    });
  }
  function attachSort() {
    const ol = document.querySelector(".rope");
    if (!ol || !window.Sortable) return;
    sortable = Sortable.create(ol, {
      draggable: ".stop:not(.fixed)",
      filter: "input, select, textarea, .insert, .insert-form, .mini, .link",
      preventOnFilter: false,
      forceFallback: true,
      fallbackTolerance: 4,
      delay: 220,
      delayOnTouchOnly: true,
      touchStartThreshold: 6,
      animation: 160,
      ghostClass: "drag-ghost",
      chosenClass: "drag-chosen",
      onStart: () => { if (navigator.vibrate) navigator.vibrate(15); document.body.classList.add("dragging"); document.addEventListener("pointermove", overDay, true); document.addEventListener("touchmove", overDay, true); },
      onMove: (e) => !(e.related.classList.contains("fixed") && e.willInsertAfter),
      onEnd: (e) => {
        document.body.classList.remove("dragging");
        document.removeEventListener("pointermove", overDay, true);
        document.removeEventListener("touchmove", overDay, true);
        const target = document.querySelector(".day.drop");
        if (target) {
          target.classList.remove("drop");
          const wasViewing = !draft;
          if (wasViewing) draft = clone(shared.plan);
          moveToDay(T.days[dayIdx], e.item.dataset.id, +target.dataset.day);
          justDragged = Date.now();
          render(); window.scrollTo(0, 0);
          return;
        }
        if (e.oldIndex === e.newIndex) return;
        const wasViewing = !draft;
        if (wasViewing) draft = clone(shared.plan);
        moveTo(T.days[dayIdx], e.item.dataset.id, e.newIndex);
        justDragged = Date.now();
        render();
        if (wasViewing) toast("Stop moved. Tap Publish to everyone to share it.");
      }
    });
  }
  function syncLine() {
    if (syncState === "local") return `Saved on this phone only. Add a sync link to share it.`;
    if (syncState === "loading") return `Loading the shared plan…`;
    if (syncState === "error") return `Offline. Showing the last plan you loaded.`;
    if (!shared.updatedAt) return `Shared plan. Nobody has changed it yet.`;
    const t = new Date(shared.updatedAt);
    return `Shared plan. Changed ${t.toLocaleString("en-IN", { weekday: "short", hour: "numeric", minute: "2-digit" })} by ${esc(shared.updatedBy)}.`;
  }

  function hero() {
    const n = nowNext();
    if (n.mode === "before") return `<section class="hero"><p class="hero-k">Jodhpur, the Blue City</p><p class="hero-big">${n.text}</p><p class="hero-s">Land at 9:30 AM on Thu 10 Dec.</p></section>`;
    if (n.mode === "during" && n.now) {
      return `<section class="hero live">
        <button class="hero-now" data-open="${esc(n.now.place)}">
          <span class="hero-k">Now</span><span class="hero-big">${esc(n.now.name)}</span>
          <span class="hero-s">${esc((P[n.now.place] || {}).hook || "")}</span></button>
        ${n.next ? `<button class="hero-next" data-open="${esc(n.next.place)}"><span class="hero-k">Next in ${n.inMin} min</span><strong>${esc(n.next.name)}</strong><span>${fmt(n.next.time)}</span></button>` : ""}
      </section>`;
    }
    return `<section class="hero"><p class="hero-k">Jodhpur is done</p><p class="hero-big">On to the desert.</p></section>`;
  }

  function renderJourney() {
    const day = T.days[dayIdx];
    const st = dayState(day);
    const list = stopsFor(day);
    const warn = draft ? warnings(day, list) : {};
    const unpicked = day.stops.filter((s) => !included(st, s));
    const ed = !!draft;

    return `
      ${ed ? "" : hero()}
      <p class="sync">${syncLine()}</p>

      <section class="days" aria-label="Days">
        ${T.days.map((d, i) => { const dd = dayDone(d); return `<button class="day ${i === dayIdx ? "on" : ""} ${dd ? "past" : ""}" data-day="${i}"><span class="day-l">${dd ? "✓ " : ""}${esc(d.label)}</span><span class="day-m">${dd ? "Done" : esc(mixLabel(d))}</span></button>`; }).join("")}
      </section>

      <p class="mood">${esc(day.mood)}</p>

      ${ed ? `<section class="base">
        <p class="base-q">Start this day from</p>
        <div class="seg" role="group">
          <button data-base="R" class="${mixLabel(day) === "Relaxed" ? "on" : ""}">Relaxed</button>
          <button data-base="S2" class="${mixLabel(day) === "Scenario 2" ? "on" : ""}">Scenario 2</button>
        </div>
        <p class="hint">Press and hold a stop, then drag it up or down. To move it to another day, drag it onto that day at the top, or tap "Move to day". You can also use the arrows. Change the start time and how long you stay. Tap "Add a stop after this" to put your own stop anywhere.</p>
      </section>` : ""}

      <ol class="rope">
        ${list.map((s) => {
          const pl = P[s.place] || {};
          const sDone = isDone(day, s);
          const plain = s.rest || (s.custom && !P[s.place]);
          return `<li class="stop ${s.rest ? "rest" : ""} ${s.fixed ? "fixed" : ""} ${sDone ? "done" : ""}" data-id="${esc(s.id)}">
            <button class="bead" data-done="${esc(day.id + ":" + s.id)}" aria-pressed="${sDone}" aria-label="${sDone ? "Done. Tap to mark not done" : "Tap to mark done"}: ${esc(s.name)}">${sDone ? "✓" : ""}</button>
            ${ed ? `<div class="edit-top">
                ${s.fixed ? "" : `<button class="grip" aria-label="Drag to move ${esc(s.name)}" title="Drag to move">⠿</button>`}
                <input class="time" type="time" value="${s.time}" data-time="${esc(s.id)}" aria-label="Start time for ${esc(s.name)}" ${s.fixed ? "disabled" : ""}>
                ${s.fixed || s.rest ? "" : durSelect(s)}
              </div>`
                 : `<span class="time">${fmt(s.time)}${s.dur ? ` to ${fmt(hhmm(mins(s.time) + s.dur))}` : ""}</span>`}
            <button class="card" data-open="${esc(s.place)}" data-stop="${esc(s.id)}" ${plain ? "data-plain" : ""}>
              ${plain ? "" : art(s.place)}
              <span class="card-body">
                <span class="card-name">${esc(s.name)}</span>
                <span class="card-hook">${esc(plain ? s.note : pl.hook)}</span>
                ${pl.visit && !plain ? `<span class="card-visit">${esc(pl.visit.duration)}, ${esc(pl.visit.ticket.split(".")[0])}</span>` : ""}
                ${s.note && !plain ? `<span class="card-note">${esc(s.note)}</span>` : ""}
              </span>
            </button>
            ${ed ? `<div class="edit-row"><span class="tags">${tagHtml(s)}</span>
              <span class="edit-btns">
                ${s.fixed ? "" : `<button class="mini" data-up="${esc(s.id)}" aria-label="Move up">↑</button><button class="mini" data-down="${esc(s.id)}" aria-label="Move down">↓</button>`}
                ${s.fixed ? "" : `<button class="link" data-dayto="${esc(s.id)}">Move to day</button>`}
                ${s.fixed ? "" : `<button class="link" data-remove="${esc(s.id)}">Remove</button>`}
              </span></div>
              ${dayMenu === s.id ? `<div class="daymenu"><span>Move to</span>${T.days.map((d, i) => i === dayIdx ? "" : `<button class="add" data-moveday="${i}" data-moveid="${esc(s.id)}">${esc(d.label)}</button>`).join("")}<button class="link" data-closemenu>Cancel</button></div>` : ""}
              ${insertAfter === s.id ? insertForm(s) : `<button class="insert" data-insert="${esc(s.id)}">+ Add a stop after this</button>`}` : ""}
            ${warn[s.id] ? `<p class="warn">${warn[s.id].map(esc).join(" ")}</p>` : ""}
          </li>`;
        }).join("")}
      </ol>

      ${ed && unpicked.length ? `<section class="pool">
        <h2>More stops for ${esc(day.label)}</h2>
        <ul>${unpicked.map((s) => `<li><div><span class="pool-name">${esc(s.name)}</span>
          <span class="pool-meta">${Object.entries(s.times).map(([p, t]) => `${T.plans[p].name} ${fmt(t)}`).join(", ")}</span></div>
          <button class="add" data-add="${esc(s.id)}">Add</button></li>`).join("")}</ul>
      </section>` : ""}

      ${ed ? `<details class="custom"><summary>Add our own stop</summary>
        <form id="customForm">
          <label>Name<input name="name" required maxlength="60" placeholder="Café at Navchokiya"></label>
          <label>Time<input name="time" type="time" required value="16:00"></label>
          <label>How long<select name="dur">${DUR_OPTS.map((m) => `<option value="${m}" ${m === 30 ? "selected" : ""}>${durLabel(m)}</option>`).join("")}</select></label>
          <label>Note<input name="note" maxlength="100" placeholder="Optional"></label>
          <button type="submit" class="primary">Add stop</button>
        </form></details>`
      : `<div class="actions"><button class="ghost" id="startEdit">Change the plan</button><button class="ghost" id="sharePlan">Send as text</button></div>`}`;
  }
  const DUR_OPTS = [15, 30, 45, 60, 75, 90, 120, 150, 180, 240];
  const durLabel = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`);
  function durSelect(s) {
    const opts = DUR_OPTS.includes(s.dur) ? DUR_OPTS : [...DUR_OPTS, s.dur].sort((x, y) => x - y);
    return `<select class="dur" data-dur="${esc(s.id)}" aria-label="How long at ${esc(s.name)}">${opts.map((m) => `<option value="${m}" ${m === s.dur ? "selected" : ""}>${durLabel(m)}</option>`).join("")}</select>`;
  }
  function insertForm(s) {
    const t = hhmm(mins(s.time) + (s.dur || 30));
    return `<form class="insert-form" id="insertForm">
      <label>Name<input name="name" required maxlength="60" placeholder="Chai break, a shop, a viewpoint"></label>
      <div class="row2"><label>Time<input name="time" type="time" required value="${t}"></label>
      <label>How long<select name="dur">${DUR_OPTS.map((m) => `<option value="${m}" ${m === 30 ? "selected" : ""}>${durLabel(m)}</option>`).join("")}</select></label></div>
      <label>Note<input name="note" maxlength="100" placeholder="Optional"></label>
      <div class="actions"><button class="primary" type="submit">Add stop</button><button class="ghost" type="button" id="cancelInsert">Cancel</button></div>
    </form>`;
  }
  function tagHtml(s) {
    if (s.custom) return `<span class="tag own">${s.moved ? "Moved" : "Ours"}</span>`;
    return Object.keys(s.times).map((p) => `<span class="tag t-${p}">${T.plans[p].short}</span>`).join("");
  }

  // ---------- map ----------
  function renderMap() {
    return `<section class="days map-days">${T.days.map((d, i) => `<button class="day ${i === dayIdx ? "on" : ""}" data-day="${i}"><span class="day-l">${esc(d.label)}</span><span class="day-m">${stopsFor(d).length} stops</span></button>`).join("")}</section>
      <div id="bigmap" role="region" aria-label="Map of ${esc(T.days[dayIdx].label)}"></div>
      <p class="hint map-hint">Numbers show the order of the day. Tap a pin to read about the place.</p>`;
  }
  function pinIcon(n, kind) {
    return L.divIcon({ className: "", html: `<span class="pin k-${kind}">${n}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] });
  }
  function drawMap() {
    if (!window.L) { $("#bigmap").innerHTML = `<p class="hint">The map did not load. Check your connection.</p>`; return; }
    const day = T.days[dayIdx];
    const seen = new Set();
    const pts = [];
    stopsFor(day).forEach((s) => { const pl = P[s.place]; if (pl && pl.ll) pts.push({ s, pl }); });
    mapObj = L.map("bigmap", { zoomControl: true, attributionControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(mapObj);
    const line = [];
    pts.forEach((p, i) => {
      line.push(p.pl.ll);
      const key = p.s.place + p.pl.ll.join();
      const m = L.marker(p.pl.ll, { icon: pinIcon(i + 1, p.pl.kind), zIndexOffset: seen.has(key) ? -100 : 0 }).addTo(mapObj);
      seen.add(key);
      m.bindPopup(`<strong>${esc(fmt(p.s.time))}</strong> ${esc(p.s.name)}<br><button class="link" data-open="${esc(p.s.place)}">Read about it</button>`);
    });
    if (line.length > 1) L.polyline(line, { color: "#E3A21A", weight: 4, dashArray: "6 8" }).addTo(mapObj);
    if (line.length) mapObj.fitBounds(L.latLngBounds(line).pad(0.2)); else mapObj.setView([26.2958, 73.0228], 13);
  }

  // ---------- place sheet ----------
  function listBlock(title, cls, rows) {
    if (!rows || !rows.length) return "";
    return `<details class="story" open><summary>${title}</summary><ul class="picks ${cls}">${rows.map(([what, where, note]) =>
      `<li><strong>${esc(what)}</strong>${where && where !== "—" ? `<span class="where">${esc(where)}</span>` : ""}${note ? `<span class="pnote">${esc(note)}</span>` : ""}</li>`).join("")}</ul></details>`;
  }
  function openSheet(key) {
    const pl = P[key];
    if (!pl) return;
    const sh = $("#sheet");
    const tickKey = (i) => "x:" + key + ":" + i;
    const dir = `https://www.google.com/maps/dir/?api=1&destination=${pl.ll[0]},${pl.ll[1]}`;
    sh.innerHTML = `
      <div class="sheet-inner" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">
        <button class="sheet-close" id="closeSheet" aria-label="Close">✕</button>
        ${art(key, "big")}
        <div class="sheet-body">
          <h2 id="sheetTitle" class="sheet-title">${esc(pl.name)}</h2>
          <p class="sheet-hook">${esc(pl.hook)}</p>
          ${pl.visit ? `<dl class="visit">
            <div><dt>Best time</dt><dd>${esc(pl.visit.best)}</dd></div>
            <div><dt>Ticket</dt><dd>${esc(pl.visit.ticket)}</dd></div>
            <div><dt>Open</dt><dd>${esc(pl.visit.hours)}</dd></div>
            <div><dt>Time needed</dt><dd>${esc(pl.visit.duration)}</dd></div>
          </dl><p class="credit">Prices and hours from 2026 travel listings. Check at the gate.</p>` : ""}

          ${pl.feel ? `<h3>Experience it</h3>
          <ul class="feel">${pl.feel.map((f, i) => `<li><label><input type="checkbox" data-tick="${tickKey(i)}" ${done[tickKey(i)] ? "checked" : ""}><span>${esc(f)}</span></label></li>`).join("")}
          ${((plan().checks || {})[key] || []).map((f, i) => {
            const k = "x:" + key + ":c:" + f;
            return `<li class="own-item"><label><input type="checkbox" data-tick="${esc(k)}" ${done[k] ? "checked" : ""}><span>${esc(f)}</span></label>
              <button class="mini" data-uncheck="${esc(key)}|${i}" aria-label="Remove ${esc(f)}">✕</button></li>`;
          }).join("")}</ul>` : ""}
          <form id="checkForm" class="check-form" data-place="${esc(key)}">
            <input name="item" maxlength="80" placeholder="Add your own: try the kulfi, photo at the gate…" aria-label="Add to this list">
            <button class="add" type="submit">Add</button>
          </form>

          ${pl.moment ? `<p class="moment"><span>Best moment</span>${esc(pl.moment)}</p>` : ""}

          <details class="story" open>
            <summary>History</summary>
            <p>${esc(pl.story)}</p>
            ${pl.fun ? `<p class="fun">${esc(pl.fun)}</p>` : ""}
          </details>
          ${pl.why ? `<details class="story" open><summary>Why it matters</summary><p>${esc(pl.why)}</p></details>` : ""}
          ${listBlock("Eat here", "eat", pl.eat)}
          ${listBlock("Buy here", "buy", pl.buy)}

          <div id="minimap" aria-label="Map"></div>
          <div class="actions">
            <a class="primary" href="${dir}" target="_blank" rel="noopener">Directions</a>
            ${pl.wiki ? `<a class="ghost" href="https://en.wikipedia.org/wiki/${encodeURIComponent(pl.wiki)}" target="_blank" rel="noopener">Read more</a>` : ""}
          </div>
          <p class="credit">Photos from Wikimedia Commons. Swipe for more. Tap a photo to see who took it.</p>
        </div>
      </div>`;
    sh.hidden = false;
    document.body.classList.add("sheet-open");
    hydrateImages(sh);
    $("#closeSheet").focus();
    if (window.L) {
      if (sheetMap) sheetMap.remove();
      sheetMap = L.map("minimap", { zoomControl: false, attributionControl: false, dragging: false, scrollWheelZoom: false }).setView(pl.ll, 15);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18 }).addTo(sheetMap);
      L.marker(pl.ll, { icon: pinIcon("★", pl.kind) }).addTo(sheetMap);
      const hotel = P.hotel.ll;
      if (key !== "hotel") L.marker(hotel, { icon: pinIcon("H", "stay") }).addTo(sheetMap);
      if (key !== "hotel") sheetMap.fitBounds(L.latLngBounds([pl.ll, hotel]).pad(0.3), { maxZoom: 15 });
    }
  }
  function closeSheet() {
    const sh = $("#sheet");
    if (sheetMap) { sheetMap.remove(); sheetMap = null; }
    sh.hidden = true; sh.innerHTML = "";
    document.body.classList.remove("sheet-open");
  }

  // ---------- stay ----------
  const STAY_FIELDS = [
    ["stay.hotel", "Hotel"], ["stay.address", "Address"], ["stay.checkIn", "Check-in"], ["stay.checkOut", "Check-out"],
    ["stay.phone", "Hotel phone"],
    ["arrival.mode", "Arrive by"], ["arrival.when", "Arrival time"], ["arrival.where", "Arrival place"],
    ["departure.mode", "Leave by"], ["departure.when", "Departure time"], ["departure.where", "Departure place"],
    ["stay.notes", "Notes"]
  ];
  function val(c, path) {
    const o = (plan().stay || {})[c.id] || {};
    if (path in o) return o[path];
    return path.split(".").reduce((a, k) => (a ? a[k] : ""), c) || "";
  }
  // ---------- app lock and private details ----------
  const PRIV_FIELDS = [
    ["inPnr", "PNR or ticket, coming in"], ["inSeat", "Coach and seat, coming in"],
    ["outPnr", "PNR or ticket, going out"], ["outSeat", "Coach and seat, going out"],
    ["booking", "Hotel booking number"], ["pass", "Boarding pass or ticket link"], ["notes", "Other private notes"]
  ];
  const hasVault = () => !!(shared.plan && shared.plan.vault);
  function renderLock() {
    if (!Vault.supported()) return `<section class="panel lock"><h2>This browser cannot open the app</h2><p>Open the link in Chrome or Safari.</p></section>`;
    if (syncState === "loading") return `<section class="panel lock"><h2>Opening…</h2></section>`;
    if (syncState === "error" && !hasVault()) return `<section class="panel lock"><h2>Cannot reach the shared plan</h2><p class="hint">Check your internet connection, then reload the page.</p></section>`;
    const setup = !hasVault();
    return `<section class="panel lock">
      <h2>${setup ? "Set a 4-digit PIN" : "Enter your PIN"}</h2>
      <p class="hint">${setup ? "Choose 4 digits for the group. You need them to open the app and to see tickets and bookings. Nobody can get the PIN back for you." : "4 digits. Ask the group if you do not know it."}</p>
      <form id="${setup ? "pinSetForm" : "pinForm"}" autocomplete="off">
        <label>PIN<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autofocus></label>
        ${setup ? `<label>Type it again<input name="pin2" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required></label>` : ""}
        <div class="actions"><button class="primary" type="submit" ${lockBusy ? "disabled" : ""}>${lockBusy ? "Checking…" : setup ? "Set PIN" : "Open"}</button></div>
      </form>
      ${lockMsg ? `<p class="lock-msg">${esc(lockMsg)}</p>` : ""}
      ${setup ? "" : `<button class="link" id="resetVault">Forgot the PIN?</button>`}
    </section>`;
  }
  function renderPinPanel() {
    if (changingPin) return `<section class="panel"><h2>Change the PIN</h2>
      <form id="pinChangeForm" autocomplete="off">
        <label>New PIN<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required></label>
        <label>Type it again<input name="pin2" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required></label>
        <div class="actions"><button class="primary" type="submit">Save new PIN</button><button class="ghost" type="button" id="cancelPin">Cancel</button></div>
      </form></section>`;
    return `<div class="pin-bar"><span>Private details are locked with the app PIN.</span><button class="link" id="changePin">Change PIN</button><button class="link" id="lockNow">Lock now</button></div>`;
  }
  function renderPrivate(c) {
    const s = (secrets && secrets[c.id]) || {};
    if (editingPriv === c.id) {
      return `<form id="privForm" class="private" data-city="${c.id}" autocomplete="off"><h3 class="guide-h">Private details</h3>
        ${PRIV_FIELDS.map(([k, l]) => `<label>${l}<input name="${k}" value="${esc(s[k] || "")}"></label>`).join("")}
        <div class="actions"><button class="primary" type="submit">Save locked</button><button class="ghost" type="button" id="cancelPriv">Cancel</button></div></form>`;
    }
    const rows = PRIV_FIELDS.filter(([k]) => s[k]);
    return `<div class="private"><h3 class="guide-h">Private details</h3>
      ${rows.length ? `<dl class="facts">${rows.map(([k, l]) => `<dt>${l}</dt><dd>${k === "pass" && /^https:\/\//.test(s[k]) ? `<a href="${esc(s[k])}" target="_blank" rel="noopener">Open</a>` : esc(s[k])}</dd>`).join("")}</dl>` : `<p class="hint">Nothing yet. Add PNRs, seats, booking numbers or a boarding pass link. Only people with the PIN can see them.</p>`}
      <button class="ghost" data-priv="${c.id}">${rows.length ? "Edit private details" : "Add private details"}</button></div>`;
  }
  // Save private details: encrypt in the browser, then publish only the locked blob.
  async function saveSecrets(next, pin) {
    const plan = next || clone(shared.plan);
    plan.vault = await Vault.lock(secrets || {}, pin);
    return publish(plan);
  }
  async function tryUnlock(pin) {
    lockBusy = true; lockMsg = ""; render();
    try {
      secrets = await Vault.unlock(shared.plan.vault, pin);
      appPin = pin; wrongTries = 0;
      try { sessionStorage.setItem("rt.pin", pin); } catch {}
    } catch {
      wrongTries++;
      lockMsg = "Wrong PIN. Try again.";
      try { sessionStorage.removeItem("rt.pin"); } catch {}
      await new Promise((r) => setTimeout(r, Math.min(8000, 500 * 2 ** wrongTries)));
    }
    lockBusy = false; render();
  }
  async function afterPull() {
    if (secrets && !hasVault()) { secrets = null; appPin = null; try { sessionStorage.removeItem("rt.pin"); } catch {} return; }
    if (!secrets && appPin && hasVault() && !lockBusy) await tryUnlock(appPin);
    else if (secrets && hasVault() && appPin) {
      try { secrets = await Vault.unlock(shared.plan.vault, appPin); } catch { secrets = null; appPin = null; lockMsg = "The PIN was changed. Enter the new PIN."; try { sessionStorage.removeItem("rt.pin"); } catch {} }
    }
  }

  function liveLink(leg) {
    if (!leg || !leg.live || !/^https:\/\//.test(leg.live.url)) return "";
    return `<a class="live" href="${esc(leg.live.url)}" target="_blank" rel="noopener">${esc(leg.live.label || "Live status")}</a>`;
  }
  // Cities with more than one hotel list each one, from data.js.
  function hotelsHtml(c) {
    return c.hotels.map((h) => `<div class="hotel">
      <h3>${esc(h.name)}</h3><p class="when">${esc(h.dates)}</p>
      <dl class="facts">
        <dt>Address</dt><dd>${esc(h.address)}${h.mapsUrl ? ` <a href="${h.mapsUrl}" target="_blank" rel="noopener">Open map</a>` : ""}</dd>
        <dt>Check-in</dt><dd>${esc(h.checkIn)}</dd>
        <dt>Check-out</dt><dd>${esc(h.checkOut)}</dd>
        ${h.phone ? `<dt>Phone</dt><dd><a href="tel:${esc(h.phone)}">${esc(h.phone)}</a></dd>` : ""}
        ${h.notes ? `<dt>Notes</dt><dd>${esc(h.notes)}</dd>` : ""}
      </dl></div>`).join("");
  }
  function renderStay() {
    return `<p class="sync">${syncLine()}</p>` + renderPinPanel() + T.cities.map((c) => {
      const has = (p) => !!val(c, p);
      if (editingCity === c.id) {
        return `<section class="city"><h2 class="city-name">${esc(c.name)}</h2>
          <form id="stayForm" data-city="${c.id}">
            ${STAY_FIELDS.map(([p, l]) => `<label>${l}<input name="${p}" value="${esc(val(c, p))}"></label>`).join("")}
            <div class="actions"><button class="primary" type="submit">Save for everyone</button><button class="ghost" type="button" id="cancelStay">Cancel</button></div>
          </form></section>`;
      }
      const empty = !c.hotels && !has("stay.hotel");
      return `<section class="city ${empty ? "empty" : ""}">
        <div class="city-head"><h2 class="city-name">${esc(c.name)}</h2><span class="city-dates">${esc(c.dates)}</span></div>
        ${empty ? `<p class="hint">No hotel details yet. Add the hotel and check-in times.</p>` : ""}
        ${has("arrival.when") || has("departure.when") ? `<div class="ticket">
          <div class="leg"><span class="leg-l">In</span><strong>${esc(val(c, "arrival.when"))}</strong><span>${esc(val(c, "arrival.mode"))}. ${esc(val(c, "arrival.where"))}</span>${liveLink(c.arrival)}</div>
          <div class="leg"><span class="leg-l">Out</span><strong>${esc(val(c, "departure.when"))}</strong><span>${esc(val(c, "departure.mode"))}. ${esc(val(c, "departure.where"))}</span>${liveLink(c.departure)}</div>
        </div>` : ""}
        ${empty ? "" : `${c.hotels ? hotelsHtml(c) : `<dl class="facts">
          <dt>Hotel</dt><dd>${esc(val(c, "stay.hotel"))}</dd>
          <dt>Address</dt><dd>${esc(val(c, "stay.address"))}${c.stay && c.stay.mapsUrl ? ` <a href="${c.stay.mapsUrl}" target="_blank" rel="noopener">Open map</a>` : ""}</dd>
          <dt>Check-in</dt><dd>${esc(val(c, "stay.checkIn"))}</dd>
          <dt>Check-out</dt><dd>${esc(val(c, "stay.checkOut"))}</dd>
          ${has("stay.phone") ? `<dt>Phone</dt><dd><a href="tel:${esc(val(c, "stay.phone"))}">${esc(val(c, "stay.phone"))}</a></dd>` : ""}
          ${has("stay.notes") ? `<dt>Nearby</dt><dd>${esc(val(c, "stay.notes"))}</dd>` : ""}
        </dl>`}
        ${c.tips ? `<ul class="tips">${c.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        ${c.guide ? `<h3 class="guide-h">What to eat in ${esc(c.name)}</h3>
          <ul class="picks eat">${c.guide.eat.map(([w, where]) => `<li><strong>${esc(w)}</strong><span class="where">${esc(where)}</span></li>`).join("")}</ul>
          <h3 class="guide-h">What to buy in ${esc(c.name)}</h3>
          <ul class="picks buy">${c.guide.shop.map(([w, where]) => `<li><strong>${esc(w)}</strong><span class="where">${esc(where)}</span></li>`).join("")}</ul>
          <ul class="tips">${c.guide.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}`}
        ${renderPrivate(c)}
        <button class="ghost" data-edit="${c.id}">${empty ? "Add details" : "Edit details"}</button>
      </section>`;
    }).join("");
  }

  // ---------- photos ----------
  const mb = (n) => (n > 1e9 ? (n / 1e9).toFixed(2) + " GB" : (n / 1e6).toFixed(1) + " MB");
  function renderPhotos() {
    if (!Drive.configured()) {
      return `<section class="panel"><h2>Connect Google Drive</h2><p>Uploads need a Google Client ID. Open <code>config.js</code> and paste your ID. The steps are in <code>README.md</code>.</p></section>`;
    }
    const today = new Date().toDateString();
    const todays = log.filter((l) => new Date(l.at).toDateString() === today);
    const size = todays.reduce((a, l) => a + l.size, 0);
    const folder = Drive.folderUrl();
    const signed = Drive.signedIn();
    return `
      <section class="panel">
        <h2>Keep today's moments</h2>
        <p class="hint">Files go to "${esc(CONFIG.DRIVE_FOLDER_NAME)}" in Google Drive. Use Wi-Fi for videos. Keep this screen open until each file shows Saved.</p>
        ${signed ? "" : `<button class="primary" id="signIn">Sign in with Google</button>`}
        <label class="pick ${signed ? "" : "off"}"><input type="file" id="files" accept="image/*,video/*" multiple ${signed ? "" : "disabled"}><span>Choose photos and videos</span></label>
        ${folder ? `<a class="link" href="${folder}" target="_blank" rel="noopener">Open the Drive folder</a>` : ""}
      </section>
      ${queue.length ? `<ul class="queue">${queue.map((q) => `<li class="q ${q.state}">
          <span class="q-name">${esc(q.file.name)}</span><span class="q-size">${mb(q.file.size)}</span>
          <span class="bar"><span style="width:${Math.round(q.p * 100)}%"></span></span>
          <span class="q-state">${q.state === "done" ? "Saved. You can delete it from your phone." : q.state === "error" ? esc(q.err) : q.state === "up" ? Math.round(q.p * 100) + "%" : "Waiting"}</span>
          ${q.state === "error" ? `<button class="link" data-retry="${q.id}">Try again</button>` : ""}</li>`).join("")}</ul>` : ""}
      <section class="panel">
        <h2>Saved today</h2>
        ${todays.length ? `<p class="big">${todays.length} files, ${mb(size)}</p><p class="hint">These are in Drive. You can delete them from your phone.</p>
          <ul class="log">${todays.slice(-30).reverse().map((l) => `<li>${esc(l.name)} <span>${mb(l.size)}</span></li>`).join("")}</ul>`
        : `<p class="hint">Nothing saved yet today.</p>`}
      </section>`;
  }
  let wakeLock = null;
  async function runQueue() {
    if (runQueue.busy) return;
    runQueue.busy = true;
    try { wakeLock = await navigator.wakeLock?.request("screen"); } catch {}
    for (const q of queue) {
      if (q.state !== "wait") continue;
      q.state = "up"; if (tab === "photos") render();
      try {
        let last = 0;
        await Drive.uploadFile(q.file, (p) => { q.p = p; if (tab === "photos" && Date.now() - last > 300) { last = Date.now(); render(); } });
        q.state = "done"; q.p = 1;
        log.push({ name: q.file.name, size: q.file.size, at: Date.now() }); save(LS.log, log);
      } catch (e) { q.state = "error"; q.err = e.message; }
      if (tab === "photos") render();
    }
    runQueue.busy = false;
    try { await wakeLock?.release(); } catch {}
    toast(`${queue.filter((q) => q.state === "done").length} of ${queue.length} files saved to Drive.`);
  }

  // ---------- sync ----------
  async function pull(quiet) {
    if (!Sync.enabled() || draft) return;
    try {
      const s = await Sync.pull();
      if (s.plan && s.version !== shared.version) {
        const first = syncState === "loading";
        shared = { plan: s.plan, version: s.version, updatedAt: s.updatedAt, updatedBy: s.updatedBy };
        save(LS.plan, shared);
        if (!first && !quiet) toast(`${s.updatedBy || "Someone"} changed the plan.`);
      } else if (!s.plan) {
        shared.version = s.version;
      }
      syncState = "ok";
    } catch { syncState = "error"; }
    if (syncState === "error" && !Sync.enabled()) syncState = "local";
    await afterPull();
    render();
  }

  function ask(field, question) {
    if (!me[field]) {
      const a = window.prompt(question);
      if (!a) return null;
      me[field] = a.trim(); save(LS.me, me);
    }
    return me[field];
  }

  async function publish(newPlan) {
    if (!Sync.enabled()) {
      shared = { ...shared, plan: newPlan, updatedAt: new Date().toISOString(), updatedBy: "this phone" };
      save(LS.plan, shared); return true;
    }
    const by = ask("name", "Your name (others see who changed the plan):");
    const pin = by && ask("pin", "Trip PIN:");
    if (!pin) return false;
    try {
      const r = await Sync.push({ plan: newPlan, baseVersion: shared.version, pin, by });
      if (r.error === "Wrong PIN.") { delete me.pin; save(LS.me, me); toast("Wrong PIN. Try again."); return false; }
      if (r.error === "conflict") {
        shared = { plan: r.plan || shared.plan, version: r.version, updatedAt: r.updatedAt, updatedBy: r.updatedBy };
        save(LS.plan, shared);
        toast(`${r.updatedBy || "Someone"} changed the plan first. Make your change again.`);
        return false;
      }
      if (r.error) { toast(r.error); return false; }
      shared = { plan: r.plan, version: r.version, updatedAt: r.updatedAt, updatedBy: r.updatedBy };
      save(LS.plan, shared); syncState = "ok";
      return true;
    } catch (e) { toast(e.message); return false; }
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3000);
  }

  // ---------- events ----------
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button, a[data-open]");
    if (!b) { if (e.target.id === "sheet") closeSheet(); return; }
    const day = T.days[dayIdx];

    if (b.id === "resetVault") {
      if (!confirm("This deletes all private details (tickets, bookings) for everyone, then lets you set a new PIN. It needs the trip save PIN. Go on?")) return;
      const next = clone(shared.plan); delete next.vault;
      if (await publish(next)) { lockMsg = ""; toast("Private details deleted. Set a new PIN."); }
      render(); return;
    }
    if (!secrets) return;
    if (b.id === "lockNow") { secrets = null; appPin = null; try { sessionStorage.removeItem("rt.pin"); } catch {} render(); return; }
    if (b.id === "changePin") { changingPin = true; render(); return; }
    if (b.id === "cancelPin") { changingPin = false; render(); return; }
    if (b.dataset.priv) { editingPriv = b.dataset.priv; render(); return; }
    if (b.id === "cancelPriv") { editingPriv = null; render(); return; }
    if (b.dataset.tab) { tab = b.dataset.tab; editingCity = null; render(); window.scrollTo(0, 0); return; }
    if (b.dataset.day) { dayIdx = +b.dataset.day; render(); return; }
    if (Date.now() - justDragged < 400) return;
    if (b.dataset.done) {
      const k = b.dataset.done;
      const [did, sid] = k.split(":");
      const d = T.days.find((x) => x.id === did);
      const s = d && stopsFor(d).find((x) => x.id === sid);
      if (!s) return;
      done[k] = !isDone(d, s);
      save(LS.done, done); render();
      toast(done[k] ? "Marked as done." : "Marked as not done.");
      return;
    }
    if (b.dataset.open && !draft) { if (!("plain" in b.dataset)) openSheet(b.dataset.open); return; }
    if (b.id === "closeSheet") { closeSheet(); return; }

    if (b.dataset.uncheck) {
      const [key, i] = b.dataset.uncheck.split("|");
      const next = clone(shared.plan);
      (next.checks[key] || []).splice(+i, 1);
      if (await publish(next)) toast("Removed from the list.");
      openSheet(key); return;
    }
    if (b.id === "startEdit") { draft = clone(shared.plan); render(); window.scrollTo(0, 0); return; }
    if (b.id === "discard") { draft = null; insertAfter = null; render(); toast("Changes discarded."); return; }
    if (b.id === "publish") {
      b.disabled = true;
      const ok = await publish(draft);
      b.disabled = false;
      if (ok) { draft = null; render(); toast(Sync.enabled() ? "Published. Everyone now sees this plan." : "Saved on this phone."); }
      else render();
      return;
    }
    if (draft) {
      const st = dayState(day);
      if (b.dataset.base) { draft.days[day.id] = freshDay(day, b.dataset.base); render(); return; }
      if (b.dataset.up || b.dataset.down) {
        const id = b.dataset.up || b.dataset.down;
        const list = stopsFor(day);
        const i = list.findIndex((x) => x.id === id);
        const ni = b.dataset.up ? i - 1 : i + 1;
        if (ni < 0 || ni >= list.length || list[ni].fixed) return;
        moveTo(day, id, ni); render(); return;
      }
      if (b.dataset.dayto) { dayMenu = dayMenu === b.dataset.dayto ? null : b.dataset.dayto; render(); return; }
      if ("closemenu" in b.dataset) { dayMenu = null; render(); return; }
      if (b.dataset.moveday) { moveToDay(day, b.dataset.moveid, +b.dataset.moveday); dayMenu = null; render(); window.scrollTo(0, 0); return; }
      if (b.dataset.insert) { insertAfter = b.dataset.insert; render(); const f = document.querySelector("#insertForm input"); if (f) f.focus(); return; }
      if (b.id === "cancelInsert") { insertAfter = null; render(); return; }
      if (b.dataset.add) { st.picks[b.dataset.add] = true; st.removed = (st.removed || []).filter((x) => x !== b.dataset.add); render(); return; }
      if (b.dataset.remove) {
        const id = b.dataset.remove;
        delete st.picks[id]; delete st.times[id];
        st.removed = [...new Set([...(st.removed || []), id])];
        st.custom = st.custom.filter((c) => c.id !== id);
        render(); return;
      }
    }
    if (b.id === "sharePlan") {
      const text = T.days.map((d) => `${d.label} (${mixLabel(d)})\n` + stopsFor(d).map((s) => `  ${fmt(s.time)}  ${s.name}`).join("\n")).join("\n\n");
      if (navigator.share) { try { await navigator.share({ title: T.title, text }); } catch {} }
      else { await navigator.clipboard.writeText(text); toast("Plan copied."); }
      return;
    }
    if (b.dataset.edit) { editingCity = b.dataset.edit; render(); return; }
    if (b.id === "cancelStay") { editingCity = null; render(); return; }
    if (b.id === "signIn") {
      try { await Drive.signIn(); await Drive.ensureFolder(); toast("Signed in. The Drive folder is ready."); } catch (err) { toast(err.message); }
      render(); return;
    }
    if (b.dataset.retry) { const q = queue.find((x) => x.id === +b.dataset.retry); if (q) { q.state = "wait"; q.p = 0; runQueue(); } }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.time && draft && el.value) {
      setTime(dayState(T.days[dayIdx]), el.dataset.time, el.value);
      render();
    }
    if (el.dataset.dur && draft) {
      const st = dayState(T.days[dayIdx]);
      const c = st.custom.find((x) => x.id === el.dataset.dur);
      if (c) c.dur = +el.value; else (st.durations = st.durations || {})[el.dataset.dur] = +el.value;
      render();
    }
    if (el.dataset.tick) { done[el.dataset.tick] = el.checked; save(LS.done, done); }
    if (el.id === "files" && el.files.length) {
      [...el.files].forEach((f) => queue.push({ id: queue.length + 1, file: f, p: 0, state: "wait" }));
      render(); runQueue();
    }
  });

  document.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const okPin = (p) => /^[0-9]{4}$/.test(p);
    if (f.id === "pinForm") { const p = new FormData(f).get("pin"); if (okPin(p) && !lockBusy) await tryUnlock(p); return; }
    if (f.id === "pinSetForm" || f.id === "pinChangeForm") {
      const d = new FormData(f), p = d.get("pin");
      if (!okPin(p)) { toast("Use exactly 4 digits."); return; }
      if (p !== d.get("pin2")) { toast("The two PINs are not the same."); return; }
      const next = clone(shared.plan);
      if (f.id === "pinSetForm") {
        // Move any booking numbers saved in the open plan into the locked part.
        secrets = {};
        Object.entries(next.stay || {}).forEach(([cid, o]) => {
          const s = {};
          if (o["arrival.ref"]) s.inPnr = o["arrival.ref"];
          if (o["departure.ref"]) s.outPnr = o["departure.ref"];
          if (o["stay.bookingRef"]) s.booking = o["stay.bookingRef"];
          delete o["arrival.ref"]; delete o["departure.ref"]; delete o["stay.bookingRef"];
          if (Object.keys(s).length) secrets[cid] = s;
        });
      }
      if (await saveSecrets(next, p)) {
        appPin = p; changingPin = false; lockMsg = "";
        try { sessionStorage.setItem("rt.pin", p); } catch {}
        toast(f.id === "pinSetForm" ? "PIN set. Share it with the group in person or by call." : "PIN changed. Tell the group.");
      } else if (f.id === "pinSetForm") secrets = null;
      render(); return;
    }
    if (!secrets) return;
    if (f.id === "privForm") {
      const cid = f.dataset.city;
      const before = secrets[cid];
      secrets[cid] = Object.fromEntries([...new FormData(f).entries()].map(([k, v]) => [k, String(v).trim()]).filter(([, v]) => v));
      if (await saveSecrets(null, appPin)) { editingPriv = null; toast("Saved and locked."); }
      else secrets[cid] = before;
      render(); return;
    }
    if ((f.id === "customForm" || f.id === "insertForm") && draft) {
      const d = new FormData(f);
      dayState(T.days[dayIdx]).custom.push({ id: "c" + Date.now(), name: d.get("name"), time: d.get("time"), dur: +d.get("dur") || 30, note: d.get("note"), place: "custom" });
      insertAfter = null;
      render(); toast("Stop added. Publish to share it.");
    }
    if (f.id === "checkForm") {
      const key = f.dataset.place;
      const text = new FormData(f).get("item").trim();
      if (!text) return;
      const next = clone(shared.plan);
      next.checks = next.checks || {};
      next.checks[key] = [...(next.checks[key] || []), text].slice(0, 20);
      if (await publish(next)) { toast("Added to the list for everyone."); }
      openSheet(key);
    }
    if (f.id === "stayForm") {
      const next = clone(shared.plan);
      next.stay = next.stay || {};
      next.stay[f.dataset.city] = Object.fromEntries(new FormData(f).entries());
      if (next.vault === undefined && shared.plan.vault) next.vault = shared.plan.vault;
      if (await publish(next)) { editingCity = null; toast("Saved for everyone."); }
      render();
    }
  });

  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#sheet").hidden) closeSheet(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) pull(true); });
  window.addEventListener("beforeunload", (e) => {
    if (draft || queue.some((q) => q.state === "up" || q.state === "wait")) { e.preventDefault(); e.returnValue = ""; }
  });

  render();
  pull(true);
  setInterval(() => pull(false), (CONFIG.SYNC_EVERY || 30) * 1000);
  setInterval(() => { if (tab === "journey" && !draft) render(); }, 60000);
})();
