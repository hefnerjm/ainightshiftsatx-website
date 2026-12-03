/* ROOTS capacity board — renders data/families.js. All counts are derived; nothing is hardcoded. */
(function () {
  "use strict";
  const D = window.RIVER_DATA;
  const WINDOW_MONTHS = 6;          // APN follow-up support window
  const SOON_DAYS = 7;              // highlight follow-ups this close
  const REFRESH_MIN = 10;           // reload page to pick up data edits

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const day = (iso) => new Date(iso + "T12:00:00");
  const today = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
  const daysBetween = (a, b) => Math.round((b - a) / 86400000);
  const addMonths = (d, n) => { const x = new Date(d); x.setMonth(x.getMonth() + n); return x; };
  const fmt = (d, opts = { month: "short", day: "numeric" }) => d.toLocaleDateString("en-US", opts);
  const fmtMY = (iso) => fmt(day(iso), { month: "short", year: "numeric" });

  /* ── Capacity signal ───────────────────────────── */
  function signal(available, target, words) {
    if (available === 0) return { cls: "out", text: words.out };
    if (available < target) return { cls: "low", text: words.low };
    return { cls: "ok", text: words.ok };
  }

  function capBlock({ active, total, activeLabel, availLabel, sig }) {
    const seg = Array.from({ length: total }, (_, i) => `<i class="${i < active ? "on" : ""}"></i>`).join("");
    return `
      <div class="cap">
        <div class="cap-row">
          <div>
            <div class="cap-big">${active}<small> / ${total}</small></div>
            <div class="cap-label">${activeLabel}</div>
          </div>
          <div class="cap-avail"><b>${total - active}</b><span>${availLabel}</span></div>
        </div>
        <div class="seg" role="img" aria-label="${active} of ${total} ${activeLabel}">${seg}</div>
        <span class="signal ${sig.cls}">${sig.text}</span>
      </div>`;
  }

  function head(id, eyebrow, title, blurb) {
    return `<div class="col-head"><div class="eyebrow">${eyebrow}</div><h2 id="${id}">${title}</h2><p>${blurb}</p></div>`;
  }

  const chips = (items, cls = "") => items.map((t) => `<span class="chip ${cls}">${esc(t)}</span>`).join("");

  /* ── APN ───────────────────────────────────────── */
  function apnCard(f) {
    if (!f.request) {
      return `<article class="card avail"><div class="card-top"><h3>${esc(f.family)}</h3><span class="pill open">Available</span></div>
        <div class="meta">Trained ${fmtMY(f.trained)} · ready for a CPS referral</div></article>`;
    }
    const r = f.request, start = day(r.opened), end = addMonths(start, WINDOW_MONTHS), now = today();
    const span = end - start;
    const pct = Math.max(0, Math.min(100, ((now - start) / span) * 100));
    const month = Math.min(WINDOW_MONTHS, Math.floor(pct / (100 / WINDOW_MONTHS)) + 1);
    const ticks = Array.from({ length: WINDOW_MONTHS - 1 }, (_, i) => `<span class="tick" style="left:${((i + 1) / WINDOW_MONTHS) * 100}%"></span>`).join("");
    const fus = (r.followUps || []).map((d) => `<span class="fu" title="Follow-up ${fmt(day(d))}" style="left:${((day(d) - start) / span) * 100}%"></span>`).join("");
    let next = "";
    if (r.nextFollowUp) {
      const n = day(r.nextFollowUp), dd = daysBetween(now, n);
      const when = dd < 0 ? `overdue (${fmt(n)})` : dd === 0 ? "today" : `${fmt(n)}`;
      next = `<span class="${dd <= SOON_DAYS ? "soon" : ""}">Next follow-up ${when}</span>`;
    }
    return `<article class="card"><div class="card-top"><h3>${esc(f.family)}</h3><span class="pill active">Active request</span></div>
      <div class="meta"><strong>${esc(r.type)}</strong> · opened ${fmt(start)} · ${(r.followUps || []).length} follow-up${(r.followUps || []).length === 1 ? "" : "s"} done</div>
      <div class="window">
        <div class="window-bar" aria-label="Month ${month} of ${WINDOW_MONTHS} in support window"><span class="fill" style="width:${pct}%"></span>${ticks}${fus}</div>
        <div class="window-legend"><span>Month ${month} of ${WINDOW_MONTHS} · ends ${fmt(end)}</span>${next}</div>
      </div></article>`;
  }

  /* ── Foster ────────────────────────────────────── */
  function fosterCard(f) {
    if (!f.placement) {
      return `<article class="card avail"><div class="card-top"><h3>${esc(f.family)}</h3><span class="pill open">Open</span></div>
        <div class="meta">Licensed ${fmtMY(f.licensed)} · awaiting placement</div></article>`;
    }
    const p = f.placement, days = daysBetween(day(p.since), today());
    const kids = `${p.children} child${p.children === 1 ? "" : "ren"}${p.ages ? ` (${esc(p.ages)})` : ""}`;
    const fresh = days <= 30 ? " · <strong>new placement</strong>" : "";
    return `<article class="card"><div class="card-top"><h3>${esc(f.family)}</h3><span class="pill active">Placement</span></div>
      <div class="meta">${kids} · since ${fmt(day(p.since))} (${days} days)${fresh}</div>
      ${f.needs && f.needs.length ? `<div class="chips"><span class="chips-label">How you can help</span>${chips(f.needs, "need")}</div>` : ""}
      </article>`;
  }

  /* ── DGA ───────────────────────────────────────── */
  function dgaCard(f) {
    if (!f.match) {
      return `<article class="card avail"><div class="card-top"><h3>${esc(f.family)}</h3><span class="pill open">Available</span></div>
        <div class="meta">Trained ${fmtMY(f.trained)} · ready to be matched</div></article>`;
    }
    const m = f.match;
    return `<article class="card"><div class="card-top"><h3>${esc(f.family)}</h3><span class="pill active">Mentoring</span></div>
      <div class="meta">Walking with a <strong>${m.youthAge}-year-old</strong> since ${fmtMY(m.since)}</div>
      ${m.focus && m.focus.length ? `<div class="chips">${chips(m.focus)}</div>` : ""}
      </article>`;
  }

  function list(items, isActive, card, activeLabel, availLabel) {
    const a = items.filter(isActive), o = items.filter((x) => !isActive(x));
    let html = "";
    if (a.length) html += `<div class="group-label">${activeLabel} · ${a.length}</div>` + a.map(card).join("");
    if (o.length) html += `<div class="group-label">${availLabel} · ${o.length}</div>` + o.map(card).join("");
    if (!items.length) html = `<div class="meta">No families yet.</div>`;
    return `<div class="list">${html}</div>`;
  }

  /* ── Render ────────────────────────────────────── */
  function render() {
    const T = D.reserveTarget || {};
    const apnActive = D.apn.filter((f) => f.request).length;
    const fosterActive = D.foster.filter((f) => f.placement).length;
    const dgaActive = D.dga.filter((f) => f.match).length;

    $("#col-apn").innerHTML =
      head("h-apn", "Upstream · Prevention", "Alliance Prevention Network",
        "Trained families answering CPS referrals — beds, groceries, and six months of follow-up to keep families together.") +
      capBlock({ active: apnActive, total: D.apn.length, activeLabel: "families serving a request", availLabel: "available",
        sig: signal(D.apn.length - apnActive, T.apn ?? 2, { ok: "Ready for new CPS referrals", low: "Capacity is low — train more APN families", out: "At capacity — no families available" }) }) +
      list(D.apn, (f) => f.request, apnCard, "Serving now", "Available");

    $("#col-foster").innerHTML =
      head("h-foster", "In the river · Foster care", "Foster Families",
        "Wayside families with children in their home right now. Bring a meal, babysit, or lend a hand.") +
      capBlock({ active: fosterActive, total: D.foster.length, activeLabel: "families with a placement", availLabel: "licensed & open",
        sig: signal(D.foster.length - fosterActive, T.foster ?? 2, { ok: "Open homes ready for placement", low: "Few open homes — recruit foster families", out: "Every licensed home is full" }) }) +
      list(D.foster, (f) => f.placement, fosterCard, "Fostering now", "Licensed, awaiting placement");

    $("#col-dga").innerHTML =
      head("h-dga", "Downstream · Aging out", "Don’t Go Alone",
        "Mentor families walking with youth who will age out of care — life skills, a seat at the table, a family to call.") +
      capBlock({ active: dgaActive, total: D.dga.length, activeLabel: "families mentoring a youth", availLabel: "ready to match",
        sig: signal(D.dga.length - dgaActive, T.dga ?? 2, { ok: "Ready to match more youth", low: "Capacity is low — recruit DGA mentors", out: "At capacity — no mentors available" }) }) +
      list(D.dga, (f) => f.match, dgaCard, "Mentoring now", "Available");

    const total = D.apn.length + D.foster.length + D.dga.length;
    const active = apnActive + fosterActive + dgaActive;
    $("#totals").innerHTML =
      `<div><dt>Families in the river</dt><dd>${total}</dd></div>` +
      `<div><dt>Serving right now</dt><dd>${active}</dd></div>` +
      `<div class="avail"><dt>Available capacity</dt><dd>${total - active}</dd></div>`;

    $("#foot-updated").textContent = `Data updated ${fmt(day(D.updated), { month: "long", day: "numeric", year: "numeric" })}`;
    $("#foot-contact").textContent = D.contact ? `Want to help a family? ${D.contact}` : "";
    $("#sample-banner").hidden = !D.sample;
  }

  function tick() {
    const n = new Date();
    $("#clock-time").textContent = n.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    $("#clock-date").textContent = n.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  /* Kiosk: slowly scroll any column whose list overflows, pausing at each end. */
  function autoScroll() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".list").forEach((el) => {
      let dir = 1, pause = 120;
      setInterval(() => {
        if (el.scrollHeight <= el.clientHeight + 2 || el.matches(":hover")) return;
        if (pause > 0) { pause--; return; }
        el.scrollTop += dir;
        if (dir > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 1) { dir = -1; pause = 160; }
        else if (dir < 0 && el.scrollTop <= 0) { dir = 1; pause = 160; }
      }, 40);
    });
  }

  render();
  tick();
  setInterval(tick, 15000);
  autoScroll();
  setTimeout(() => location.reload(), REFRESH_MIN * 60000);
})();
