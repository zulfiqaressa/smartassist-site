// ---- Settings: change these two lines when the booking page and email exist ----
const BOOKING_URL = "https://calendar.app.google/KXvd7JVzupFd7532A"; // Google Calendar booking page
const CONTACT_EMAIL = ""; // e.g. hello@yourdomain.com (leave empty to hide)

document.querySelectorAll(".js-book").forEach(a => { a.href = BOOKING_URL; a.target = "_blank"; a.rel = "noopener"; });
const mail = document.querySelector(".js-mail");
if (mail) { if (CONTACT_EMAIL) { mail.href = "mailto:" + CONTACT_EMAIL; mail.textContent = CONTACT_EMAIL; } else mail.remove(); }

// ---- Reveal on scroll ----
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".card, .stat, .step, .section-head").forEach(el => { el.classList.add("reveal"); io.observe(el); });

// ---- Count-up numbers (data-count="19.3" data-suffix="%") ----
const fmt = (v, d) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = parseFloat(el.dataset.count), d = (el.dataset.count.split(".")[1] || "").length;
  const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1100;
  const tick = t => { const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3); el.textContent = pre + fmt(end * k, d) + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick); cio.unobserve(el);
}), { threshold: 0.4 });
document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));

// ---- Signal stacking demo ----
const demo = document.getElementById("signal-demo");
if (demo) {
  const out = { level: demo.querySelector(".d-level"), why: demo.querySelector(".d-why"), chan: demo.querySelector(".d-chan"), msg: demo.querySelector(".d-msg") };
  const read = () => Object.fromEntries([...demo.querySelectorAll("input")].map(i => [i.name, i.checked]));
  const render = () => {
    const s = read(), n = Object.values(s).filter(Boolean).length;
    let level, why, chan, msg;
    if (n === 0) {
      level = "Not yet"; chan = "Hold. Keep watching.";
      why = "No signal, no reason to write today. It stays in the pool and the system keeps checking.";
      msg = "Nothing sent. A message with no reason behind it is just noise.";
    } else if (s.award && s.hiring) {
      level = "Top priority"; chan = "Email + LinkedIn today, Slack alert to the owner";
      why = "They just won work and are hiring to deliver it. The budget exists and the pain starts this month.";
      msg = "Saw the new contract go through, and the site manager roles that went up a week later. When the team doubles, who keeps the subcontractor list current?";
    } else if (s.leader && (s.hiring || s.raise)) {
      level = "Top priority"; chan = "Email + LinkedIn today, Slack alert to the owner";
      why = "A new leader with money or headcount to spend. The first 90 days are when they buy.";
      msg = "A month into the role with reps on the way. Most new sales leaders audit the pipeline first and the outbound system second. Which one is keeping you up?";
    } else if (s.pricing) {
      level = n > 1 ? "Top priority" : "Warm"; chan = "Same-day email, owner alerted in Slack";
      why = "Someone is on the pricing page again. Intent is high and it fades in days.";
      msg = "Noticed your team has been looking at plans this week. Happy to show what the setup looks like for a team your size, no deck.";
    } else if (n >= 2) {
      level = "Warm"; chan = "LinkedIn first, email two days later";
      why = "Two signals together make a situation, not just a list entry.";
      msg = s.raise ? "Congrats on the round. Usually the next hire is sales, and the outbound system lags behind. How are you planning to feed the new reps?" : "Looks like the team is growing fast. When headcount moves like this, the outbound list is usually the first thing to break.";
    } else {
      level = "Low"; chan = "Add to a nurture sequence";
      why = "One signal tells you something, but everyone else saw it too.";
      msg = "A light touch that references the signal, then wait for a second one before pushing.";
    }
    out.level.textContent = level; out.level.dataset.level = level.split(" ")[0].toLowerCase();
    out.why.textContent = why; out.chan.textContent = chan; out.msg.textContent = msg;
  };
  demo.addEventListener("change", render); render();
}

// ---- Flowing lines behind the hero ----
const cv = document.getElementById("waves");
if (cv && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = cv.getContext("2d");
  let w, h, dpr;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener("resize", size);
  const LINES = 18;
  const draw = t => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < LINES; i++) {
      const p = i / LINES, amp = h * (0.08 + 0.12 * Math.sin(p * 3 + 1)), base = h * (0.36 + 0.14 * Math.sin(p * 2.2));
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      const a = 0.14 + 0.5 * Math.pow(Math.sin(p * Math.PI), 2);
      grad.addColorStop(0, "rgba(10,42,42,0)"); grad.addColorStop(0.5, `rgba(10,42,42,${a*0.45})`); grad.addColorStop(1, "rgba(10,42,42,0)");
      ctx.strokeStyle = grad; ctx.lineWidth = i % 4 === 0 ? 1.4 : 0.8;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const k = x / w;
        const y = base + amp * Math.sin(k * 6.2 + t * 0.00035 * (1 + p) + i * 0.5) * Math.sin(k * Math.PI) + 30 * Math.sin(k * 2 + t * 0.0002 + p * 4);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

// ---- Live workflow slider ----
(() => {
  const live = document.getElementById("live");
  if (!live) return;
  const X = [1, 21, 41, 61, 81.5], Y = [8, 38, 66];
  // Node grid: c = column 0..4, r = row 0..2. Edges run in order through the node list.
  const WF = [
    {
      tab: "Contract-award signal", slug: "contract-award-signal",
      desc: "Every morning, newly awarded public contracts are matched to the winning company and the people who buy for it.",
      nodes: [
        { l: "Every morning", s: "Schedule trigger", i: "⏱", c: 0, r: 1, k: "trig", n: "1 run" },
        { l: "Public award feeds", s: "Two feeds, awards only", i: "📄", c: 1, r: 0, to: 186 },
        { l: "Trade + value filter", s: "Construction, above a floor", i: "⚖", c: 1, r: 2, to: 42 },
        { l: "Match the company", s: "Legal suffixes stripped", i: "🏢", c: 2, r: 1, to: 37 },
        { l: "Find the buyer", s: "Roles that buy for it", i: "👤", c: 3, r: 0, to: 64 },
        { l: "Skip repeat winners", s: "Cooldown on recent wins", i: "↺", c: 3, r: 2, to: 51 },
        { l: "Clay list", s: "Reason attached", i: "✓", c: 4, r: 1, k: "out", to: 51 },
      ],
      steps: [[0, "Daily run started"], [1, "Pulled <b>186</b> new award notices"], [2, "<b>42</b> construction awards above the floor"], [3, "Matched <b>37</b> winners to a company"], [4, "Found <b>64</b> people who buy"], [5, "<b>13</b> skipped, contacted after a recent win"], [6, "Added <b>51</b> people to the list, with the award as the reason"]],
    },
    {
      tab: "Hiring signal", slug: "hiring-signal",
      desc: "Each week, companies hiring for roles that reveal a need are tiered and resolved to the person one level above the role.",
      nodes: [
        { l: "Every Monday", s: "Schedule trigger", i: "⏱", c: 0, r: 1, k: "trig", n: "1 run" },
        { l: "Job search", s: "Roles that show a need", i: "🔎", c: 1, r: 0, to: 920 },
        { l: "Industry filter", s: "Right sector only", i: "⚖", c: 1, r: 2, to: 310 },
        { l: "One per company", s: "Dedupe on domain", i: "🏢", c: 2, r: 1, to: 289 },
        { l: "Tier A, B, C", s: "By role and size", i: "★", c: 3, r: 0, k: "ai", to: 289 },
        { l: "Person above role", s: "The one who feels it", i: "👤", c: 3, r: 2, to: 325 },
        { l: "Clay list", s: "New people only", i: "✓", c: 4, r: 1, k: "out", to: 118 },
      ],
      steps: [[0, "Weekly run started"], [1, "Found <b>920</b> matching job posts"], [2, "<b>310</b> in the right sector"], [3, "<b>289</b> unique companies"], [4, "Tiered: <b>64</b> A, <b>131</b> B, <b>94</b> C"], [5, "Resolved <b>325</b> people one level above the role"], [6, "<b>118</b> new to the list this week"]],
    },
    {
      tab: "High-intent visitors", slug: "high-intent-alerts",
      desc: "Every hour, known accounts that keep coming back to pricing reach their owner in Slack, with bots and in-app clicks filtered out.",
      nodes: [
        { l: "Every hour", s: "Schedule trigger", i: "⏱", c: 0, r: 1, k: "trig", n: "1 run" },
        { l: "Website visits", s: "Known accounts, 30 days", i: "🌐", c: 1, r: 0, to: 412 },
        { l: "Noise filter", s: "Bots, in-app, legal pages", i: "⚖", c: 1, r: 2, to: 96 },
        { l: "Intent rule", s: "3+ visits, one on pricing", i: "◎", c: 2, r: 1, to: 9 },
        { l: "Account status", s: "Customer, trial, new", i: "🏷", c: 3, r: 0, to: 9 },
        { l: "Enrich", s: "Size, title, LinkedIn", i: "＋", c: 3, r: 2, to: 9 },
        { l: "Owner in Slack", s: "Once per 7 days", i: "✓", c: 4, r: 1, k: "out", to: 6 },
      ],
      steps: [[0, "Hourly check started"], [1, "Read <b>412</b> visits from known contacts"], [2, "<b>96</b> left after bots and in-app clicks"], [3, "<b>9</b> passed the intent rule"], [4, "Labelled: 3 trials ended, 4 new, 2 ex-customers"], [5, "Enriched all <b>9</b>"], [6, "<b>6</b> alerts sent, 3 already alerted this week"]],
    },
    {
      tab: "Event list enrichment", slug: "event-list-enrichment",
      desc: "An event attendee list goes in. Clean, contactable and tiered leads come out, with a six-provider waterfall in between.",
      nodes: [
        { l: "List uploaded", s: "Form trigger", i: "⇪", c: 0, r: 1, k: "trig", n: "1 file" },
        { l: "Clean + cut", s: "Staff, partners, B2C out", i: "✂", c: 1, r: 0, to: 2000 },
        { l: "Email to LinkedIn", s: "6-provider waterfall", i: "⛓", c: 1, r: 2, to: 1500 },
        { l: "AI web search", s: "Finds the missing ones", i: "✦", c: 2, r: 1, k: "ai", to: 1600 },
        { l: "Tier + status", s: "Fit, customer, trial", i: "★", c: 3, r: 0, to: 1250 },
        { l: "Recent contact?", s: "Skip last 60 days", i: "↺", c: 3, r: 2, to: 1200 },
        { l: "Clay table", s: "Contactable, tiered", i: "✓", c: 4, r: 1, k: "out", to: 1200 },
      ],
      steps: [[0, "Attendee file received"], [1, "<b>2,000</b> rows left after cutting staff and B2C"], [2, "Waterfall matched <b>1,500</b> to LinkedIn"], [3, "AI search found <b>100</b> more"], [4, "<b>1,250</b> tiered as a fit"], [5, "<b>50</b> skipped, contacted in the last 60 days"], [6, "<b>1,200</b> contactable leads ready"]],
    },
    {
      tab: "Prospect research in Claude", slug: "prospect-lookup-mcp",
      desc: "A rep asks their own Claude about a prospect. An MCP server runs the research waterfall, free sources first, and reports only facts.",
      nodes: [
        { l: "Rep asks Claude", s: "MCP tool call", i: "✦", c: 0, r: 1, k: "trig", n: "1 company" },
        { l: "Warm data", s: "CRM and product data", i: "🗂", c: 1, r: 0, n: "checked" },
        { l: "Company facts", s: "Headcount, GTM team, hiring", i: "🏢", c: 1, r: 2, n: "14 facts" },
        { l: "Stack + lookalikes", s: "Tools they use, similar", i: "⛓", c: 2, r: 1, n: "12 accounts" },
        { l: "Live LinkedIn", s: "Only if still missing", i: "🌐", c: 3, r: 0, n: "skipped" },
        { l: "Write the brief", s: "Not found stays not found", i: "✎", c: 3, r: 2, k: "ai", n: "1 brief" },
        { l: "Back to Claude", s: "About 30 s, a few cents", i: "✓", c: 4, r: 1, k: "out", n: "done" },
      ],
      steps: [[0, "prospect_lookup called for one company"], [1, "Warm data: past touches and owner found"], [2, "Company facts: <b>14</b> fields filled"], [3, "Tech stack read, <b>12</b> lookalike accounts"], [4, "Live LinkedIn skipped, nothing missing"], [5, "Brief written, 2 fields marked not found"], [6, "Returned in <b>31 s</b> for about <b>4 cents</b>"]],
    },
  ];

  const $ = id => document.getElementById(id);
  const canvas = $("lv-canvas"), svg = $("lv-wires"), holder = $("lv-nodes"), lines = $("lv-lines"), state = $("live-state");
  const tabs = $("lv-tabs"), dots = $("lv-dots");
  const ns = "http://www.w3.org/2000/svg";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = 0, nodes = [], paths = [], token = 0, visible = false, started = false;

  WF.forEach((w, i) => {
    const t = document.createElement("button"); t.type = "button"; t.role = "tab"; t.textContent = w.tab; t.onclick = () => go(i, true); tabs.appendChild(t);
    const d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", w.tab); d.innerHTML = "<i></i>"; d.onclick = () => go(i, true); dots.appendChild(d);
  });
  $("lv-prev").onclick = () => go((cur + WF.length - 1) % WF.length, true);
  $("lv-next").onclick = () => go((cur + 1) % WF.length, true);

  const build = w => {
    holder.innerHTML = "";
    nodes = w.nodes.map((n, i) => {
      const el = document.createElement("div");
      el.className = "lv-node" + (n.k ? " " + n.k : "");
      el.style.setProperty("--x", X[n.c] + "%"); el.style.setProperty("--y", Y[n.r] + "%");
      el.style.animationDelay = i * 40 + "ms";
      el.innerHTML = `<div class="lv-t"><span class="lv-ic">${n.i}</span>${n.l}</div><small>${n.s}</small><span class="lv-n">${n.to != null ? "0 items" : n.n}</span>`;
      holder.appendChild(el); return el;
    });
  };
  const vertical = () => nodes[0] && getComputedStyle(nodes[0]).position !== "absolute";
  const draw = () => {
    svg.innerHTML = ""; paths = [];
    if (!nodes.length) return;
    const c = canvas.getBoundingClientRect(), v = vertical();
    for (let i = 0; i < nodes.length - 1; i++) {
      const A = nodes[i].getBoundingClientRect(), B = nodes[i + 1].getBoundingClientRect();
      let d;
      if (v || (B.top > A.bottom && B.left < A.right && B.right > A.left)) {
        const x1 = A.left + A.width / 2 - c.left, x2 = B.left + B.width / 2 - c.left;
        d = `M${x1},${A.bottom - c.top} L${x2},${B.top - c.top}`;
      } else {
        const x1 = A.right - c.left, y1 = A.top + A.height / 2 - c.top, x2 = B.left - c.left, y2 = B.top + B.height / 2 - c.top, dx = Math.max(24, (x2 - x1) / 2);
        d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
      }
      const p = document.createElementNS(ns, "path"); p.setAttribute("d", d); svg.appendChild(p); paths.push(p);
    }
  };
  const fmt = n => n.toLocaleString("en-US");
  const count = (el, to) => { const t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 700); el.textContent = fmt(Math.round(to * k)) + " items"; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const dot = (p, ms, my) => new Promise(res => {
    if (!p) return res();
    const len = p.getTotalLength(), c = document.createElementNS(ns, "circle"); c.setAttribute("r", 3.5); svg.appendChild(c);
    const t0 = performance.now();
    const f = t => { if (my !== token) { c.remove(); return res(); } const k = Math.min(1, (t - t0) / ms), pt = p.getPointAtLength(len * k); c.setAttribute("cx", pt.x); c.setAttribute("cy", pt.y); if (k < 1) requestAnimationFrame(f); else { c.remove(); p.classList.add("on"); res(); } };
    requestAnimationFrame(f);
  });
  const stamp = () => new Date().toTimeString().slice(0, 8);
  const log = html => { const el = document.createElement("div"); el.innerHTML = `<span>${stamp()}</span>${html}`; lines.appendChild(el); while (lines.children.length > 9) lines.firstChild.remove(); };
  const wait = (ms, my) => new Promise(r => setTimeout(() => r(my === token), ms));

  const markUI = () => {
    [...tabs.children].forEach((t, i) => t.setAttribute("aria-selected", i === cur));
    [...dots.children].forEach((d, i) => { d.setAttribute("aria-current", i === cur); d.classList.toggle("done", i < cur); const bar = d.querySelector("i"); bar.style.transition = "none"; bar.style.transform = i < cur ? "scaleX(1)" : "scaleX(0)"; });
    const tab = tabs.children[cur]; tab && tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  };
  const progress = ms => { const bar = dots.children[cur].querySelector("i"); bar.style.transition = "none"; bar.style.transform = "scaleX(0)"; requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = `transform ${ms}ms linear`; bar.style.transform = "scaleX(1)"; })); };

  const play = async () => {
    const my = ++token, w = WF[cur];
    $("lv-slug").textContent = w.slug; $("lv-desc").textContent = w.desc;
    lines.innerHTML = ""; state.textContent = "Executing"; state.classList.remove("done");
    build(w); markUI(); await new Promise(r => requestAnimationFrame(r)); draw();
    if (reduce) {
      nodes.forEach((n, i) => { n.classList.add("ok"); const d = w.nodes[i]; if (d.to != null) n.querySelector(".lv-n").textContent = fmt(d.to) + " items"; });
      paths.forEach(p => p.classList.add("on")); w.steps.forEach(s => log(s[1])); state.textContent = "Succeeded"; state.classList.add("done");
      return;
    }
    const STEP = 1250; progress(w.steps.length * STEP + 3200);
    const t0 = Date.now();
    for (const [i, html] of w.steps) {
      if (i > 0) await dot(paths[i - 1], 600, my);
      if (my !== token) return;
      nodes[i].classList.add("run"); const d = w.nodes[i]; if (d.to != null) count(nodes[i].querySelector(".lv-n"), d.to);
      log(html);
      if (!(await wait(650, my))) return;
      nodes[i].classList.remove("run"); nodes[i].classList.add("ok");
    }
    state.textContent = `Succeeded in ${((Date.now() - t0) / 1000 * 3.1).toFixed(1)}s`; state.classList.add("done");
    if (!(await wait(3200, my))) return;
    if (visible) go((cur + 1) % WF.length);
  };
  const go = (i, manual) => { cur = i; if (visible || manual) play(); };

  addEventListener("resize", () => draw());
  new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible && !started) { started = true; play(); }
    else if (visible && started && state.classList.contains("done")) go((cur + 1) % WF.length);
  }), { threshold: 0.25 }).observe(live);
  // first paint before it scrolls into view
  $("lv-slug").textContent = WF[0].slug; $("lv-desc").textContent = WF[0].desc; build(WF[0]); markUI(); requestAnimationFrame(draw);
})();

// ---- Loom slider + filter ----
(() => {
  const track = document.getElementById("vids");
  if (!track) return;
  const tabs = document.querySelectorAll(".vid-tabs button"), vids = [...track.querySelectorAll(".card.vid")];
  const prev = document.getElementById("vid-prev"), next = document.getElementById("vid-next"), bar = document.getElementById("vid-bar");
  const step = () => { const v = vids.find(x => !x.hidden); return v ? v.getBoundingClientRect().width + 20 : 300; };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const frac = max > 0 ? track.clientWidth / track.scrollWidth : 1;
    bar.style.width = (frac * 100) + "%";
    bar.style.transform = `translateX(${max > 0 ? (track.scrollLeft / max) * ((1 - frac) / frac) * 100 : 0}%)`;
    prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max - 2;
  };
  prev.onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
  next.onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  // drag to scroll on desktop, without breaking link clicks
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener("mousedown", e => { down = true; moved = false; sx = e.pageX; sl = track.scrollLeft; });
  addEventListener("mousemove", e => { if (!down) return; const dx = e.pageX - sx; if (Math.abs(dx) > 5) { moved = true; track.classList.add("drag"); } track.scrollLeft = sl - dx; });
  addEventListener("mouseup", () => { if (!down) return; down = false; track.classList.remove("drag"); if (moved) { const s = step(); track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: "smooth" }); } });
  track.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.querySelectorAll("img").forEach(i => i.draggable = false);
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.setAttribute("aria-selected", x === t));
    vids.forEach(v => { v.hidden = !(t.dataset.f === "all" || v.dataset.cat === t.dataset.f); });
    track.scrollTo({ left: 0 }); requestAnimationFrame(update);
  }));
  update();
})();


// ---- Reviews slider ----
(() => {
  const rv = document.getElementById("rv");
  if (!rv) return;
  const slides = [...rv.querySelectorAll(".rv-slide")], dots = document.getElementById("rv-dots"), count = document.getElementById("rv-count");
  const DUR = 7000, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = 0, timer = null, paused = false;
  slides.forEach((_, i) => { const d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", "Review " + (i + 1)); d.innerHTML = "<i></i>"; d.onclick = () => show(i, true); dots.appendChild(d); });
  const bar = () => {
    [...dots.children].forEach((d, i) => { d.setAttribute("aria-current", i === cur); const b = d.querySelector("i"); b.style.transition = "none"; b.style.transform = i < cur ? "scaleX(1)" : "scaleX(0)"; });
    if (reduce || paused) return;
    const b = dots.children[cur].querySelector("i");
    requestAnimationFrame(() => requestAnimationFrame(() => { b.style.transition = `transform ${DUR}ms linear`; b.style.transform = "scaleX(1)"; }));
  };
  const schedule = () => { clearTimeout(timer); if (!reduce && !paused) timer = setTimeout(() => show((cur + 1) % slides.length), DUR); };
  const show = i => {
    slides.forEach((s, k) => { s.classList.toggle("out", k === cur && k !== i); s.classList.toggle("on", k === i); s.setAttribute("aria-hidden", k !== i); });
    cur = i; count.textContent = `${i + 1} / ${slides.length}`; bar(); schedule();
  };
  document.getElementById("rv-prev").onclick = () => show((cur + slides.length - 1) % slides.length);
  document.getElementById("rv-next").onclick = () => show((cur + 1) % slides.length);
  rv.addEventListener("mouseenter", () => { paused = true; clearTimeout(timer); bar(); });
  rv.addEventListener("mouseleave", () => { paused = false; bar(); schedule(); });
  let x0 = null;
  rv.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  rv.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show((cur + (dx < 0 ? 1 : slides.length - 1)) % slides.length); x0 = null; });
  show(0);
})();
