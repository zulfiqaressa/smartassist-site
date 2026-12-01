// ---- Settings: change these two lines when the booking page and email exist ----
const BOOKING_URL = "https://www.linkedin.com/in/zee195"; // replace with your Cal.com link, e.g. https://cal.com/<you>/intro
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
      grad.addColorStop(0, "rgba(0,240,181,0)"); grad.addColorStop(0.5, `rgba(0,240,181,${a})`); grad.addColorStop(1, "rgba(0,240,181,0)");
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

// ---- Live workflow ----
(() => {
  const live = document.getElementById("live");
  if (!live) return;
  const canvas = document.getElementById("lv-canvas"), svg = document.getElementById("lv-wires");
  const lines = document.getElementById("lv-lines"), state = document.getElementById("live-state");
  const nodes = [...canvas.querySelectorAll(".lv-node")];
  const EDGES = [[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[5,6]];
  const STEPS = [
    { n: [0], log: "Trigger fired, daily run started" },
    { n: [1, 2], log: "Pulled <b>412</b> new signals, <b>138</b> fit the market" },
    { n: [3], log: "Waterfall found and verified <b>121</b> emails" },
    { n: [4], log: "Scored and tiered, <b>47</b> accounts with a reason to write" },
    { n: [5], log: "Queued <b>47</b> on LinkedIn and email" },
    { n: [6], log: "Reply classed <b>real yes</b>, owner pinged, CRM updated" },
  ];
  const ns = "http://www.w3.org/2000/svg";
  let paths = [];
  const vertical = () => getComputedStyle(nodes[0]).position !== "absolute";
  const draw = () => {
    svg.innerHTML = ""; paths = [];
    const c = canvas.getBoundingClientRect(), v = vertical();
    EDGES.forEach(([a, b]) => {
      const A = nodes[a].getBoundingClientRect(), B = nodes[b].getBoundingClientRect();
      let d;
      if (v) {
        const x1 = A.left + A.width / 2 - c.left, y1 = A.bottom - c.top, x2 = B.left + B.width / 2 - c.left, y2 = B.top - c.top;
        if (b !== a + 1) { paths.push(null); return; }
        d = `M${x1},${y1} L${x2},${y2}`;
      } else {
        if (B.top > A.bottom && B.left < A.right && B.right > A.left) {
          const x = A.left + A.width / 2 - c.left; d = `M${x},${A.bottom - c.top} L${x},${B.top - c.top}`;
        } else {
          const x1 = A.right - c.left, y1 = A.top + A.height / 2 - c.top, x2 = B.left - c.left, y2 = B.top + B.height / 2 - c.top, dx = Math.max(24, (x2 - x1) / 2);
          d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
        }
      }
      const p = document.createElementNS(ns, "path"); p.setAttribute("d", d); p.dataset.to = b; svg.appendChild(p); paths.push(p);
    });
  };
  const dot = (p, ms) => new Promise(res => {
    if (!p) return res();
    const len = p.getTotalLength(), c = document.createElementNS(ns, "circle"); c.setAttribute("r", 3.5); svg.appendChild(c);
    const t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / ms), pt = p.getPointAtLength(len * k); c.setAttribute("cx", pt.x); c.setAttribute("cy", pt.y); if (k < 1) requestAnimationFrame(f); else { c.remove(); p.classList.add("on"); res(); } };
    requestAnimationFrame(f);
  });
  const count = (el, to) => { const t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 700); el.textContent = Math.round(to * k) + (to === 1 ? " item" : " items"); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const stamp = () => { const d = new Date(); return d.toTimeString().slice(0, 8); };
  const log = html => { const el = document.createElement("div"); el.innerHTML = `<span>${stamp()}</span>${html}`; lines.appendChild(el); while (lines.children.length > 9) lines.firstChild.remove(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const reset = () => { nodes.forEach(n => { n.classList.remove("run", "ok"); const c = n.querySelector(".lv-n[data-to]"); if (c) c.textContent = "0 items"; }); paths.forEach(p => p && p.classList.remove("on")); state.textContent = "Executing"; state.classList.remove("done"); };
  let running = false, visible = false;
  const run = async () => {
    if (running) return; running = true;
    while (visible) {
      reset(); draw();
      const t0 = Date.now();
      for (const step of STEPS) {
        const incoming = paths.filter(p => p && step.n.includes(+p.dataset.to));
        await Promise.all(incoming.map(p => dot(p, 650)));
        step.n.forEach(i => { nodes[i].classList.add("run"); const c = nodes[i].querySelector(".lv-n[data-to]"); if (c) count(c, +c.dataset.to); });
        log(step.log);
        await wait(900);
        step.n.forEach(i => { nodes[i].classList.remove("run"); nodes[i].classList.add("ok"); });
      }
      state.textContent = `Succeeded in ${Math.round((Date.now() - t0) / 100) / 10 * 4}s`; state.classList.add("done");
      await wait(3500);
    }
    running = false;
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    draw(); nodes.forEach(n => { n.classList.add("ok"); const c = n.querySelector(".lv-n[data-to]"); if (c) c.textContent = c.dataset.to + " items"; });
    paths.forEach(p => p && p.classList.add("on")); STEPS.forEach(s => log(s.log)); state.textContent = "Succeeded"; state.classList.add("done");
    return;
  }
  addEventListener("resize", draw);
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible) run(); }), { threshold: 0.25 }).observe(live);
  draw();
})();
