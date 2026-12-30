"use strict";
const $ = (s) => document.querySelector(s);
const still = matchMedia("(prefers-reduced-motion: reduce)");

/* Saturn, as in the app icon, with sheets of paper for rings. */
{
  const cv = $("#saturn"), c = cv.getContext("2d");
  const NIGHT = "#1e2350", PAPER = "#f6f4ee";
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // A few different pages, drawn once and reused.
  const pages = Array.from({ length: 7 }, (_, k) => {
    const p = document.createElement("canvas"), g = p.getContext("2d");
    p.width = 84; p.height = 118;
    g.fillStyle = ["#f6f4ee", "#ffffff", "#e7e6ee"][k % 3];
    g.fillRect(0, 0, 84, 118);
    g.fillStyle = "#1e2350";
    g.fillRect(11, 13, 34, 6);
    g.globalAlpha = 0.45;
    for (let y = 30; y < (k % 2 ? 84 : 104); y += 9) g.fillRect(11, y, y % 4 ? 62 : 44, 3);
    g.globalAlpha = 1;
    if (k === 2 || k === 5) { g.fillRect(11, 46, 44, 9); g.fillRect(30, 64, 42, 9); }
    if (k % 2) {
      g.strokeStyle = "#1e2350"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(40, 101);
      g.bezierCurveTo(46, 82, 50, 112, 56, 95); g.bezierCurveTo(60, 88, 62, 106, 73, 96); g.stroke();
    }
    return p;
  });

  const sheets = [];
  const ring = (n, from, to, size) => {
    for (let i = 0; i < n; i++) sheets.push({
      a: rnd() * Math.PI * 2, r: from + (to - from) * rnd(), y: (rnd() - 0.5) * 0.05,
      s: size * (0.7 + rnd() * 0.6), p: Math.floor(rnd() * 7),
      u: rnd() * 6.3, v: rnd() * 6.3, w: rnd() * 6.3, k: (rnd() - 0.5) * 1.2,
    });
  };
  ring(420, 1.36, 1.6, 0.05);
  ring(300, 1.68, 2.02, 0.085);
  ring(60, 2.08, 2.2, 0.045);
  const stars = Array.from({ length: 90 }, () => [rnd(), rnd(), 0.5 + rnd() * 1.1, 0.25 + rnd() * 0.6]);
  const rock = Array.from({ length: 13 }, (_, i) => [i / 13 * 6.283, 0.78 + rnd() * 0.42]);

  let W = 0, H = 0, D = 1, tilt = 0.3, aim = 0.3, time = 0, last = 0, seen = true, raf = 0;

  function draw() {
    const wide = innerWidth > 900;
    const R = wide ? Math.min(W * 0.17, H * 0.31, 290) : Math.min(W * 0.2, H * 0.32);
    const cx = wide ? Math.min(W * 0.79, W / 2 + 440) : W * 0.5;
    const cy = wide ? H * 0.46 : H * 0.5;
    const roll = -20 * Math.PI / 180, cr = Math.cos(roll), sr = Math.sin(roll);
    const st = Math.sin(tilt), ct = Math.cos(tilt);
    c.setTransform(D, 0, 0, D, 0, 0);
    c.clearRect(0, 0, W, H);
    c.fillStyle = PAPER;
    for (const [x, y, s, o] of stars) { c.globalAlpha = o; c.fillRect(x * W, y * H, s, s); }
    c.globalAlpha = 1;

    const put = [];
    for (const q of sheets) {
      const a = q.a + time * 0.05 / Math.pow(q.r, 1.5) * 2;
      const X = q.r * Math.cos(a), Z = q.r * Math.sin(a);
      const z = Z * ct - q.y * st, f = 1 / (1 - z / 5.2);
      const x = X * f, y = (Z * st + q.y * ct) * f;
      put.push([z, cx + (x * cr - y * sr) * R, cy + (x * sr + y * cr) * R, f, q]);
    }
    put.sort((m, n) => m[0] - n[0]);

    const sheet = ([z, x, y, f, q]) => {
      const t = time * q.k, h = q.s * R * f * f * 1.25, w = h * 0.71;
      const a = q.u + t * 0.5, b = q.v + t, g = q.w;
      const sa = Math.sin(a), ca = Math.cos(a), cb = 0.35 + 0.65 * Math.abs(Math.cos(b)), sg = 0.4 + 0.6 * Math.abs(Math.cos(g + t * 0.4));
      c.setTransform(D * ca * sg * w / 84, D * sa * sg * w / 84, -D * sa * cb * h / 118, D * ca * cb * h / 118, x * D, y * D);
      c.globalAlpha = z < 0 ? 0.5 + 0.2 * (z + 2) : 1;
      if (h < 11) { c.fillStyle = z < 0 ? "#c9cdec" : PAPER; c.fillRect(-42, -59, 84, 118); }
      else c.drawImage(pages[q.p], -42, -59);
    };

    let i = 0;
    for (; i < put.length && put[i][0] < 0; i++) sheet(put[i]);

    // The planet, with the icon's dark gap around it and under the ring.
    c.globalAlpha = 1;
    c.setTransform(D * R, 0, 0, D * R, cx * D, cy * D);
    c.fillStyle = NIGHT; c.beginPath(); c.arc(0, 0, 1.06, 0, 7); c.fill();
    c.save();
    c.beginPath(); c.arc(0, 0, 1, 0, 7); c.clip();
    c.fillStyle = PAPER; c.fillRect(-1, -1, 2, 2);
    c.rotate(roll);
    for (const [y, h, col] of [[-0.78, 0.12, "#e9e6e0"], [-0.5, 0.2, "#eceae6"], [-0.2, 0.07, "#dcdbe2"], [0.42, 0.16, "#e6e4e3"], [0.72, 0.2, "#dddce4"]]) {
      c.fillStyle = col; c.beginPath(); c.ellipse(0, y - 0.1, 1.2, 0.3 * st + 0.06 + h, 0, 0, Math.PI);
      c.ellipse(0, y - 0.1, 1.2, 0.3 * st + 0.06, 0, Math.PI, 0, true); c.fill();
    }
    c.strokeStyle = NIGHT; c.lineWidth = 0.13; c.beginPath(); c.ellipse(0, 0, 1.5, 1.72 * st, 0, 0, Math.PI); c.stroke();
    c.rotate(-roll);
    c.fillStyle = "#8f96cf"; c.globalAlpha = 0.5; c.beginPath(); c.arc(0, 0, 1.01, 0, 6.2832); c.closePath(); c.moveTo(0.84, -0.2); c.arc(-0.24, -0.2, 1.08, 0, 6.2832); c.closePath(); c.fill("evenodd");
    c.restore();

    for (; i < put.length; i++) sheet(put[i]);

    // Hyperion itself: lumpy, and it tumbles.
    const m = time * 0.045 + 5.55, mz = Math.sin(m) * 2.75 * ct;
    const mf = 1 / (1 - mz / 5.2), mx = 2.75 * Math.cos(m) * mf, my = 2.75 * Math.sin(m) * st * mf;
    const behind = mz < 0 && Math.hypot(mx, my) < 1.1;
    if (!behind) {
      const s = R * 0.075 * mf;
      c.globalAlpha = 1;
      c.setTransform(D, 0, 0, D, (cx + (mx * cr - my * sr) * R) * D, (cy + (mx * sr + my * cr) * R) * D);
      c.rotate(Math.sin(time * 0.23) * 2 + time * 0.11);
      c.fillStyle = "#c3c9f0"; c.beginPath();
      rock.forEach(([a, r]) => c.lineTo(Math.cos(a) * r * s * 1.25, Math.sin(a) * r * s * 0.9));
      c.fill();
      c.fillStyle = "#6a71ab";
      for (const [x, y, r] of [[-0.35, -0.2, 0.26], [0.4, 0.15, 0.2], [-0.05, 0.38, 0.14], [0.3, -0.4, 0.12]]) { c.beginPath(); c.arc(x * s, y * s, r * s, 0, 7); c.fill(); }
    }
    c.globalAlpha = 1;
  }

  const loop = (now) => {
    raf = 0;
    time += Math.min(0.05, (now - last) / 1000 || 0); last = now;
    tilt += (aim - tilt) * 0.05;
    draw();
    run();
  };
  function run() { if (!raf && seen && !still.matches) raf = requestAnimationFrame(loop); }
  const size = () => {
    D = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D;
    draw();
  };
  const sizer = new ResizeObserver(size); sizer.observe(cv);
  const watcher = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }); watcher.observe(cv);
  still.addEventListener("change", run);
  // The rings open and close a little as you move or scroll.
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") aim = 0.2 + 0.2 * (e.clientY / innerHeight); }, { passive: true });
  addEventListener("scroll", () => { aim = 0.3 + Math.min(scrollY / 1400, 0.35); }, { passive: true });
}

/* The big button fits the visitor's system. */
{
  const b = $("#get"), ua = navigator.userAgent;
  const phone = /Android|iPhone|iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1);
  const os = phone ? "phone" : /Mac/.test(ua) ? "mac" : /Linux|X11/.test(ua) ? "linux" : "win";
  if (os !== "win") {
    const key = os[0].toUpperCase() + os.slice(1);
    b.children[0].textContent = b.dataset["label" + key];
    b.children[1].textContent = b.dataset["note" + key];
    b.href = os === "mac" ? b.dataset.mac : os === "linux" ? "#os-linux" : "#download";
  }
  // The file is loading; show how to get past the system's warning.
  if (os === "win" || os === "mac") b.addEventListener("click", () => setTimeout(() => $("#download").scrollIntoView(), 400));
}

/* Screenshots */
{
  const tabs = [...document.querySelectorAll("[role=tab]")], img = $("#shotimg"), root = img.dataset.root;
  const show = (t) => {
    const n = t.id.slice(2);
    tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
    img.srcset = `${root}img/${n}-900.webp 900w, ${root}img/${n}-1800.webp 1800w`;
    img.src = `${root}img/${n}-1800.webp`;
    img.alt = t.dataset.alt;
    $("#shot").setAttribute("aria-labelledby", t.id);
  };
  tabs.forEach((t, i) => {
    t.tabIndex = i ? -1 : 0;
    t.addEventListener("click", () => show(t));
    t.addEventListener("keydown", (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); show(n);
    });
  });
}

/* Black bars: drag them, or click to pull them off and put them back. */
for (const bar of document.querySelectorAll(".bar")) {
  const note = bar.closest("figure").querySelector("[data-after]"), before = note.textContent;
  let from = null, moved = false;
  const place = (x, y, r) => { bar.style.translate = `${x}px ${y}px`; bar.style.rotate = `${r}deg`; };
  const set = (off) => { bar.dataset.off = off ? 1 : ""; note.textContent = off ? note.dataset.after : before; };
  bar.addEventListener("pointerdown", (e) => {
    const [x, y] = (bar.style.translate || "0px 0px").split(" ").map(parseFloat);
    from = [e.clientX - x, e.clientY - (y || 0), e.clientX, e.clientY]; moved = false;
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener("pointermove", (e) => {
    if (!from) return;
    if (!moved && Math.hypot(e.clientX - from[2], e.clientY - from[3]) < 5) return;
    moved = true; bar.classList.add("held");
    const x = e.clientX - from[0], y = e.clientY - from[1];
    place(x, y, Math.max(-9, Math.min(9, x / 14)));
    set(Math.abs(y) > bar.offsetHeight * 0.8 || Math.abs(x) > bar.offsetWidth * 0.5);
  });
  const drop = () => { from = null; bar.classList.remove("held"); if (moved && !bar.dataset.off) place(0, 0, 0); };
  bar.addEventListener("pointerup", drop);
  bar.addEventListener("pointercancel", drop);
  bar.addEventListener("click", () => {
    if (moved) { moved = false; return; }
    const off = !bar.dataset.off;
    set(off);
    if (off) place(14, bar.offsetHeight * 1.7, -5); else place(0, 0, 0);
  });
}

/* Tool search, with the same words the app's own search knows. */
{
  const q = $("#q"), hit = $("#hit"), items = [...document.querySelectorAll("#list li")];
  const find = () => {
    const words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let best = null, top = 0;
    for (const li of items) {
      const name = li.textContent.toLowerCase(), more = `${li.dataset.k} ${li.dataset.s.toLowerCase()}`;
      const score = words.every((w) => name.includes(w) || more.includes(w)) ? words.reduce((n, w) => n + (name.startsWith(w) ? 4 : name.includes(w) ? 3 : ` ${li.dataset.k}`.includes(` ${w}`) ? 2 : 1), 0) : 0;
      li.classList.toggle("off", words.length > 0 && !score);
      li.classList.toggle("on", score > 0);
      if (score > top) { top = score; best = li; }
    }
    hit.textContent = !words.length ? hit.dataset.idle : best ? `${best.textContent}: ${best.dataset.s}` : hit.dataset.none;
  };
  q.addEventListener("input", find);
  find();
}
