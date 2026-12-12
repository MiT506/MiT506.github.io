/* Renders the page from content.js and runs the mechanisms. You normally don't need to edit this file. */
{
const P = window.PORTFOLIO || {};
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const $ = id => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rad = d => d * Math.PI / 180;
const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "";

/* ---------- gear geometry ---------- */
const circ = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}Z`;
function gearD(z, m, o = {}) {
  const rp = m * z / 2, ra = rp + m, rd = rp - 1.25 * m, t = 2 * Math.PI / z, pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  let d = "";
  for (let i = 0; i < z; i++) { const a = i * t; d += (i ? "L" : "M") + pt(rd, a - .3 * t) + "L" + pt(rp, a - .22 * t) + "L" + pt(ra, a - .14 * t) + "L" + pt(ra, a + .14 * t) + "L" + pt(rp, a + .22 * t) + "L" + pt(rd, a + .3 * t); }
  d += "Z" + circ(0, 0, o.bore ?? m * 1.6);
  const n = o.holes || 0; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; d += circ(o.hr * Math.cos(a), o.hr * Math.sin(a), o.hs); }
  return d;
}
/* angle of gear B meshing with A (A at angle thA, alpha = direction A→B in degrees) */
const mesh = (thA, zA, zB, alpha) => alpha + 180 + 180 / zB + (zA / zB) * (alpha - thA);

/* ---------- identity + links ---------- */
document.title = (P.name || "Portfolio") + " · Robotics";
$("h-name").textContent = P.name || "";
$("brand").textContent = (P.name || "").replace(/^(\w)\w*\s/, "$1. ");
$("h-role").textContent = P.role || "";
$("h-inst").textContent = P.institution || "";
$("h-deg").textContent = [P.degree, P.graduation].filter(Boolean).join(" · ");
$("h-loc").textContent = P.location || "";
$("h-tag").textContent = P.tagline || "";
$("foot-name").textContent = "© " + new Date().getFullYear() + " " + (P.name || "");
const ICON = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h3.6v11H4zM5.8 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4M10 9h3.4v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V20h-3.6v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H10z"/></svg>',
  gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2"/></svg>',
  cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>'
};
const links = [
  P.cv && { href: P.cv, label: "Download CV", icon: "cv", pri: true },
  P.email && { href: "mailto:" + P.email, label: "Email", icon: "mail", show: P.email },
  P.linkedin && { href: P.linkedin, label: "LinkedIn", icon: "in", show: P.linkedin.replace(/^https?:\/\/(www\.)?/, "") },
  P.github && { href: P.github, label: "GitHub", icon: "gh", show: P.github.replace(/^https?:\/\//, "") }
].filter(Boolean);
if (!P.cv && links[0]) links[0].pri = true;
$("ctas").innerHTML = links.map(l => `<a class="btn${l.pri ? " pri" : ""}" href="${esc(l.href)}"${ext(l.href)} data-goatcounter-click="hero-${esc(l.icon)}">${ICON[l.icon]}${esc(l.label)}</a>`).join("");
$("contact-links").innerHTML = links.filter(l => l.show).map(l => `<a href="${esc(l.href)}"${ext(l.href)} data-goatcounter-click="contact-${esc(l.icon)}"><span>${esc(l.label)}</span><small>${esc(l.show)}</small></a>`).join("");
if (P.email) {
  const cp = $("copy"); cp.hidden = false;
  cp.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(P.email); cp.textContent = "Copied to clipboard"; }
    catch (e) { cp.textContent = P.email; }
    setTimeout(() => { cp.textContent = "Copy email address"; }, 2400);
  });
}

/* ---------- visitor statistics (GoatCounter) ---------- */
const gc = String(P.goatcounter || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\.goatcounter\.com.*$/, "");
if (/^[a-z0-9-]+$/.test(gc)) {
  const s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = `https://${gc}.goatcounter.com/count`;
  document.head.appendChild(s);
}

/* ---------- about ---------- */
$("about-text").innerHTML = (P.photo ? `<figure class="portrait"><svg class="p-ring" viewBox="-110 -110 220 220" aria-hidden="true"><path id="p-gear" fill-rule="evenodd" d="${gearD(60, 3.4, { bore: 96 })}"/></svg><img src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)}"></figure>` : "") + (P.about || []).map(p => `<p>${esc(p)}</p>`).join("");
$("facts").innerHTML = (P.facts || []).map(f => `<div><dt>${esc(f.label)}</dt><dd data-v="${esc(f.value)}">${esc(f.value)}</dd></div>`).join("");
$("interests").innerHTML = (P.interests || []).map(i => `<li>${esc(i)}</li>`).join("");

/* ---------- research (expandable) ---------- */
const tags = t => (t && t.length) ? `<ul class="tags">${t.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
const research = P.research || [];
$("timeline").innerHTML = research.map((r, i) => `
  <li class="tl${i === 0 ? " open" : ""}" id="r-${i}"><div class="tl-date">${esc(r.dates)}</div>
    <div class="tl-card">
      <button class="tl-head" aria-expanded="${i === 0}" aria-controls="rb-${i}"><span><h3>${esc(r.title)}</h3>
        <span class="tl-meta"><b>${esc(r.position)}</b> · ${esc(r.org)}</span></span><span class="chev" aria-hidden="true"></span></button>
      <div class="tl-body" id="rb-${i}"><div>
        <p>${esc(r.summary)}</p>
        ${(r.points && r.points.length) ? `<ul>${r.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        ${r.image ? `<figure class="r-fig"><img src="${esc(r.image)}" alt="${esc(r.caption || r.title)}" loading="lazy">${r.caption ? `<figcaption>${esc(r.caption)}</figcaption>` : ""}</figure>` : ""}
        ${tags(r.tags)}
      </div></div>
    </div></li>`).join("");
const openResearch = (i, force) => {
  const li = $("r-" + i); if (!li) return;
  const on = force ?? !li.classList.contains("open");
  li.classList.toggle("open", on); li.querySelector(".tl-head").setAttribute("aria-expanded", on);
};
$("timeline").addEventListener("click", e => { const h = e.target.closest(".tl-head"); if (h) openResearch(+h.closest(".tl").id.slice(2)); });

/* ---------- schematics (320 x 180) ---------- */
const dim = (x1, x2, y, label) => `<path class="d-dim" d="M${x1} ${y}H${x2}M${x1} ${y-5}v10M${x2} ${y-5}v10"/><text class="d-lbl" x="${(x1+x2)/2}" y="${y-8}" text-anchor="middle">${label}</text>`;
const SCHEM = {
  uav: () => `<g transform="translate(160 95)"><path class="d-shade" d="M-6 -70 Q0 -80 6 -70 L8 50 Q0 60 -8 50Z"/><path class="d-fill" d="M-8 -18 L-130 -6 L-130 6 L-8 8 M8 -18 L130 -6 L130 6 L8 8"/><path class="d-fill" d="M-6 40 L-40 50 L-40 56 L-6 54 M6 40 L40 50 L40 56 L6 54"/><circle class="d-thin" cx="0" cy="-74" r="10"/><path class="d-c" d="M0 -90V70M-140 0H140"/></g>${dim(30,290,16,"span")}`,
  quad: () => `<g transform="translate(160 92)"><path class="d-ink" d="M-62 -52 L62 52 M62 -52 L-62 52" style="stroke-width:5"/><rect class="d-shade" x="-20" y="-20" width="40" height="40" rx="4"/>${[[-62,-52],[62,-52],[-62,52],[62,52]].map(([x,y])=>`<circle class="d-thin" cx="${x}" cy="${y}" r="30" stroke-dasharray="4 4"/><circle class="d-fill" cx="${x}" cy="${y}" r="7"/>`).join("")}</g>`,
  rod: () => { const pts=[]; for(let i=0;i<=12;i++){const a=Math.PI*(1.05+i*0.075); const r=i<5?95-i*8:55; pts.push([160+r*Math.cos(a)*(i<5?1.6-i*0.12:1),120+r*Math.sin(a)]);} return `<circle class="d-hatch" cx="160" cy="120" r="42"/><path class="d-ink" style="stroke-width:3" d="${pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join("")}"/>${pts.map(p=>`<circle class="d-fill" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4"/>`).join("")}`; },
  sub: () => `<path class="d-shade" d="M40 92 C60 52 200 50 250 80 L278 92 L250 104 C200 134 60 132 40 92Z"/><path class="d-fill" d="M120 62 l20 -22 h40 l6 22"/><path class="d-fill" d="M262 70 l18 -24 v26z M262 114 l18 24 v-26z"/><ellipse class="d-thin" cx="292" cy="92" rx="5" ry="24"/><path class="d-c" d="M24 92H306"/>${dim(40,278,160,"hull length")}`,
  suspension: () => `<circle class="d-shade" cx="240" cy="96" r="56"/><circle class="d-fill" cx="240" cy="96" r="16"/><rect class="d-hatch" x="24" y="36" width="34" height="120"/><path class="d-ink" style="stroke-width:3" d="M58 58 L214 70 M58 134 L214 124"/><path class="d-fill" d="M214 62 v70"/><path class="d-dim" style="stroke-width:1.5" d="M70 44 l12 8 -10 8 12 8 -10 8 12 8 -10 8 12 8 -10 8 12 8 L190 122"/>${[[58,58],[58,134],[214,70],[214,124]].map(([x,y])=>`<circle class="d-fill" cx="${x}" cy="${y}" r="5"/>`).join("")}`,
  airfoil: () => `<g transform="rotate(15 150 96)"><path class="d-shade" d="M60 96 C70 70 150 66 250 92 C150 104 80 108 60 96Z"/><rect class="d-dim" x="132" y="80" width="10" height="3"/><rect class="d-dim" x="182" y="82" width="10" height="3"/></g>${[40,60,130,150].map((y,i)=>`<path class="d-thin" stroke-dasharray="2 4" d="M10 ${y} C90 ${y-(i<2?22:-10)} 200 ${y-(i<2?30:-4)} 312 ${y-(i<2?12:-16)}"/>`).join("")}<path class="d-dim" d="M60 96 h70 M118 96 a58 58 0 0 0 -2 -15"/><text class="d-lbl" x="126" y="114">α = 15°</text>`,
  network: () => { const L=[[60,4],[130,6],[200,6],[264,3]]; let s=""; L.forEach(([x,n],li)=>{for(let i=0;i<n;i++){const y=90+(i-(n-1)/2)*24; if(li<L.length-1){const [x2,n2]=L[li+1]; for(let j=0;j<n2;j++) s+=`<path class="d-thin" opacity=".35" d="M${x} ${y}L${x2} ${90+(j-(n2-1)/2)*24}"/>`;}}}); L.forEach(([x,n],li)=>{for(let i=0;i<n;i++) s+=`<circle class="${li===1||li===2?'d-shade':'d-fill'}" cx="${x}" cy="${90+(i-(n-1)/2)*24}" r="7"/>`;}); return s+`<text class="d-lbl" x="165" y="172" text-anchor="middle">Fourier layers</text>`; },
  frame: () => `<g class="d-ink" style="stroke-width:3"><path d="M80 60 L200 40 L270 70 L150 92Z M80 60 V150 M200 40 V128 M270 70 V160 M150 92 V182 M80 150 L150 182 L270 160"/></g><path class="d-dim" style="stroke-width:2.5" d="M100 98 L240 76"/><rect class="d-shade" x="150" y="76" width="26" height="18"/>`,
  truck: () => `<path class="d-shade" d="M150 46 L292 40 L284 112 L150 112Z"/><rect class="d-fill" x="40" y="70" width="104" height="42" rx="4"/><rect class="d-shade" x="58" y="50" width="34" height="22" rx="3"/><path class="d-ink" d="M30 118 H296"/>${[66,108,214,256].map(x=>`<circle class="d-fill" cx="${x}" cy="132" r="17"/><circle class="d-acc" cx="${x}" cy="132" r="3"/>`).join("")}<path class="d-dim" d="M150 112 L150 46 M150 46 a66 66 0 0 1 22 -6"/><text class="d-lbl" x="176" y="30">tip</text>`,
  arm: () => `<rect class="d-hatch" x="50" y="150" width="80" height="14"/><path class="d-ink" style="stroke-width:10;stroke-linecap:round" d="M90 150 L120 90 L210 70"/><circle class="d-fill" cx="90" cy="148" r="9"/><circle class="d-fill" cx="120" cy="90" r="8"/><path class="d-ink" style="stroke-width:4" d="M214 60 q20 -10 30 8 M214 80 q20 10 30 -8"/>`,
  sensor: () => `<rect class="d-shade" x="40" y="60" width="80" height="60" rx="6"/><circle class="d-fill" cx="80" cy="90" r="18"/>${[0,1,2,3,4,5].map(i=>`<rect x="${150+i*24}" y="${40+i*6}" width="18" height="${100-i*12}" class="${i%2?'d-shade':'d-fill'}"/>`).join("")}`,
  building: () => `<path class="d-ink" d="M30 150 H290 M50 150 V70 H270 V150"/><path class="d-dim" style="stroke-width:3" d="M60 90 H250 V130 M120 90 V130 M190 90 V130"/>`,
  code: () => `<path class="d-ink" style="stroke-width:4" d="M110 60 L70 92 L110 124 M210 60 L250 92 L210 124 M175 50 L145 134"/>`
};
const schem = k => `<svg viewBox="0 0 320 180" aria-hidden="true">${(SCHEM[k] || SCHEM.code)()}</svg>`;
const mediaList = p => {
  const imgs = (Array.isArray(p.images) && p.images.length) ? p.images : (p.image && !p.video ? [p.image] : []);
  return [...(p.video ? [{ v: p.video, poster: p.image || imgs[0] || "" }] : []), ...imgs.map(i => ({ i }))];
};
const one = (m, p) => !m ? schem(p.drawing)
  : m.v ? `<video src="${esc(m.v)}" ${m.poster ? `poster="${esc(m.poster)}" ` : ""}muted loop playsinline autoplay preload="metadata"></video>`
  : `<img src="${esc(m.i)}" alt="${esc(p.title)}" loading="lazy">`;
const media = p => { const m = mediaList(p)[0]; return m && m.v && m.poster ? `<img src="${esc(m.poster)}" alt="${esc(p.title)}" loading="lazy">` + `<span class="play" aria-hidden="true"></span>` : one(m, p); };

/* ---------- projects: gear selector ---------- */
const projects = P.projects || [];
const cats = ["All", ...new Set(projects.map(p => p.category).filter(Boolean))];
let cat = "All", list = projects.slice(), idx = 0, view = "gear";
const dial = $("dial"), N = () => list.length;
let dAng = 0, dTarget = 0;
const DZ = 48, DM = 10;
function buildDial() {
  const n = N(), step = 360 / Math.max(n, 1);
  dial.innerHTML = `<g id="dg"><path class="g-brass" fill-rule="evenodd" d="${gearD(DZ, DM, { bore: 1, holes: 6, hr: 128, hs: 30 })}"/>
    <circle class="g-ring" r="185"/><circle class="g-ring" r="160"/>
    ${list.map((p, i) => { const a = rad(i * step); return `<g class="g-mk" data-i="${i}" transform="translate(${(185 * Math.cos(a)).toFixed(1)} ${(185 * Math.sin(a)).toFixed(1)})"><circle r="17"/><text>${i + 1}</text></g>`; }).join("")}
  </g>
  <path class="g-ptr" d="M206 0 L232 -12 L232 12Z"/>
  <circle class="g-hub" r="82"/><text class="g-hubt" id="hub-t" y="-4"></text><text class="g-hubs" id="hub-s" y="18"></text>`;
}
function renderViewer(anim) {
  const p = list[idx], v = $("viewer");
  if (!p) { v.innerHTML = `<div class="v-body"><p>No projects in this category yet.</p></div>`; return; }
  const ml = mediaList(p);
  v.innerHTML = `<div class="media" id="stage">${one(ml[0], p)}</div>${ml.length > 1 ? `<div class="thumbs">${ml.map((m, k) => `<button data-k="${k}" aria-label="${m.v ? "Video" : "Photo " + k}" aria-pressed="${k === 0}">${m.v ? (m.poster ? `<img src="${esc(m.poster)}" alt="">` : "") + `<span class="play" aria-hidden="true"></span>` : `<img src="${esc(m.i)}" alt="" loading="lazy">`}</button>`).join("")}</div>` : ""}<div class="v-body">
    <span class="yr">${esc([p.year, p.category].filter(Boolean).join(" · "))}</span>
    <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
    ${(p.stats && p.stats.length) ? `<dl class="stats">${p.stats.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join("")}</dl>` : ""}
    ${tags(p.tags)}
    <div class="more-row">${(p.buttons || []).map(([t, h]) => `<a class="more" href="${esc(h)}"${ext(h) || ' target="_blank" rel="noopener"'}>${esc(t)} →</a>`).join("")}${p.link ? `<a class="more" href="${esc(p.link)}"${ext(p.link)}>View project →</a>` : ""}</div></div>`;
  v.querySelector(".thumbs")?.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $("stage").innerHTML = one(ml[+b.dataset.k], p);
    v.querySelectorAll(".thumbs button").forEach(x => x.setAttribute("aria-pressed", x === b));
  });
  if (anim && !reduce) { v.classList.remove("swap"); void v.offsetWidth; v.classList.add("swap"); }
  $("dial-count").textContent = `${idx + 1} of ${N()}`;
  $("hub-t").textContent = `${idx + 1} / ${N()}`;
  $("hub-s").textContent = p.category || "";
  dial.querySelectorAll(".g-mk").forEach(m => m.classList.toggle("on", +m.dataset.i === idx));
}
function select(i, anim = true) {
  const n = N(); if (!n) return;
  const ni = ((i % n) + n) % n, step = 360 / n;
  let delta = ((ni - idx) % n + n) % n; if (delta > n / 2) delta -= n;
  if (i !== idx || anim) dTarget -= delta * step;
  idx = ni; renderViewer(anim);
}
function renderFilters() {
  $("filters").innerHTML = cats.map(c => `<button aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}<span>${c === "All" ? projects.length : projects.filter(p => p.category === c).length}</span></button>`).join("");
}
function renderGrid() {
  $("grid").innerHTML = list.map((p, i) => `<button class="card" data-i="${i}"><div class="media">${media(p)}</div><div class="v-body">
    <span class="yr">${esc([p.year, p.category].filter(Boolean).join(" · "))}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>${tags(p.tags)}</div></button>`).join("");
}
function setCat(c) {
  cat = c; list = projects.filter(p => c === "All" || p.category === c); idx = 0; dAng = dTarget = 0;
  renderFilters(); buildDial(); renderViewer(true); renderGrid();
}
function setView(v) {
  view = v; $("v-gear").setAttribute("aria-pressed", v === "gear"); $("v-grid").setAttribute("aria-pressed", v === "grid");
  $("selector").hidden = v !== "gear"; $("grid").hidden = v !== "grid";
}
$("filters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setCat(b.dataset.c); });
$("prev").addEventListener("click", () => select(idx - 1));
$("next").addEventListener("click", () => select(idx + 1));
$("v-gear").addEventListener("click", () => setView("gear"));
$("v-grid").addEventListener("click", () => setView("grid"));
$("grid").addEventListener("click", e => { const c = e.target.closest(".card"); if (!c) return; setView("gear"); select(+c.dataset.i); $("selector").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); });
$("selector").addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); select(idx + 1); } if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); select(idx - 1); } });
/* drag the dial */
{
  let drag = null, moved = false;
  const ang = e => { const r = dial.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  dial.addEventListener("pointerdown", e => { drag = { a: ang(e), start: dTarget }; moved = false; dial.setPointerCapture(e.pointerId); dial.classList.add("drag"); });
  dial.addEventListener("pointermove", e => { if (!drag) return; let d = ang(e) - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360; if (Math.abs(d) > 2) moved = true; dTarget = drag.start + d; dAng = dTarget; drag.a = ang(e); drag.start = dTarget; });
  const end = e => {
    if (!drag) return; drag = null; dial.classList.remove("drag");
    const mk = e.target.closest && e.target.closest(".g-mk");
    if (!moved && mk) { select(+mk.dataset.i); return; }
    if (!moved) return;
    const n = N(), step = 360 / n, k = Math.round(-dTarget / step);
    dTarget = -k * step; idx = ((k % n) + n) % n; renderViewer(true);
  };
  dial.addEventListener("pointerup", end); dial.addEventListener("pointercancel", end);
}
renderFilters(); buildDial(); renderViewer(false); renderGrid();

/* ---------- experience + skills ---------- */
$("exp").innerHTML = (P.experience || []).map(x => `<article><span class="yr">${esc(x.dates)}</span><h3>${esc(x.title)}</h3><div class="org">${esc(x.org)}</div><p>${esc(x.text)}</p></article>`).join("");
$("skillgrid").innerHTML = (P.skills || []).map(s => `<section><h3>${esc(s.group)}</h3><ul>${s.items.map(i => `<li><button aria-pressed="false" data-s="${esc(i)}">${esc(i)}</button></li>`).join("")}</ul></section>`).join("");
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9+]/g, "");
const hits = sk => {
  const k = norm(sk).replace(/jazzy|sitl|mechanical$/g, ""), m = t => (t || []).some(x => { const n = norm(x); return n && (n.includes(k) || k.includes(n)); }) ;
  const txt = o => norm([o.summary, ...(o.points || [])].join(" ")).includes(k);
  return [...projects.map((p, i) => (m(p.tags) || txt(p)) && { t: p.title, go: () => { setView("gear"); setCat("All"); select(i); $("projects").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); } }),
    ...research.map((r, i) => (m(r.tags) || txt(r)) && { t: r.title, go: () => { openResearch(i, true); $("r-" + i).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); } })].filter(Boolean);
};
let hitList = [];
$("skillgrid").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const was = b.getAttribute("aria-pressed") === "true";
  $("skillgrid").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", "false"));
  if (was) { $("used").textContent = ""; return; }
  b.setAttribute("aria-pressed", "true"); hitList = hits(b.dataset.s);
  $("used").innerHTML = hitList.length ? `${esc(b.dataset.s)} is used in: ` + hitList.map((h, i) => `<a href="#" data-h="${i}">${esc(h.t)}</a>`).join(" · ") : `${esc(b.dataset.s)}: used across coursework and projects.`;
});
$("used").addEventListener("click", e => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); hitList[+a.dataset.h]?.go(); });

/* ---------- hero: gear train driving the arm ---------- */
const svg = $("arm"), BX = 300, BY = 410, L1 = 210, L2 = 165, R = L1 + L2;
const G1 = { z: 36, x: BX, y: BY }, G2 = { z: 12, a: 25 }, G3 = { z: 20, a: -35 }, M = 5;
G2.x = BX + (M * (G1.z + G2.z) / 2) * Math.cos(rad(G2.a)); G2.y = BY + (M * (G1.z + G2.z) / 2) * Math.sin(rad(G2.a));
G3.x = G2.x + (M * (G2.z + G3.z) / 2) * Math.cos(rad(G3.a)); G3.y = G2.y + (M * (G2.z + G3.z) / 2) * Math.sin(rad(G3.a));
const arcPt = (r, a) => [BX + r * Math.cos(rad(a)), BY - r * Math.sin(rad(a))];
const [ax1, ay1] = arcPt(R + 20, 28), [ax2, ay2] = arcPt(R + 20, 128);
const dn = []; for (let i = 0; i <= 9; i++) { const a = Math.PI * (0.95 + i * 0.12), r = i < 3 ? 52 - i * 4 : 40; dn.push([860 + r * Math.cos(a) * (i < 3 ? 1.5 - i * 0.15 : 1), 140 + r * Math.sin(a)]); }
svg.innerHTML = `
<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#0b1220"/><line x1="0" y1="0" x2="0" y2="8" stroke="rgba(220,236,255,.7)" style="stroke-width:1.2"/></pattern>
<marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffb07a"/></marker>
<marker id="ai" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#dcecff"/></marker></defs>
<path class="d-trace" d="M${ax1} ${ay1} A${R + 20} ${R + 20} 0 0 0 ${ax2} ${ay2}"/>
<path class="d-c" d="M${BX} ${BY + 120}V${BY - 130}M${BX - 140} ${BY}H${G3.x + 80}"/>
<g id="gg1" class="gear-b"><path d="${gearD(G1.z, M, { bore: 10, holes: 5, hr: 56, hs: 17 })}"/></g>
<g id="gg2" class="gear-s"><path d="${gearD(G2.z, M, { bore: 6 })}"/></g>
<g id="gg3" class="gear-c"><path d="${gearD(G3.z, M, { bore: 7, holes: 4, hr: 28, hs: 9 })}"/></g>
<circle cx="${G2.x}" cy="${G2.y}" r="4" fill="#22364f"/><circle cx="${G3.x}" cy="${G3.y}" r="4" fill="#5a2f12"/>
<text class="d-lbl" x="${G3.x + 66}" y="${G3.y + 4}">z = ${G3.z}</text>
<text class="d-lbl" x="${G2.x + 10}" y="${G2.y + 62}">drive z = ${G2.z}</text>
<text class="d-lbl" x="${BX - 190}" y="${BY + 108}">output z = ${G1.z}</text>
<g id="f0"><path class="d-thin" d="M${BX} ${BY}h58" marker-end="url(#ai)"/><path class="d-thin" d="M${BX} ${BY}v-58" marker-end="url(#ai)"/></g>
<path id="a1" class="d-dim" marker-end="url(#ar)"/><text id="t1" class="d-txt">θ₁</text>
<g id="g1">
  <rect class="d-shade" x="-22" y="-22" width="${L1 + 44}" height="44" rx="22" style="fill:rgba(15,76,138,.85)"/>
  <path class="d-c" d="M-30 0H${L1 + 30}"/>
  <g transform="translate(0 -46)"><path class="d-dim" d="M0 0H${L1}M0 -6v12M${L1} -6v12"/></g>
  <text class="d-txt" text-anchor="middle" transform="translate(${L1 / 2} -56)">L₁ = ${L1}</text>
  <g id="g2" transform="translate(${L1} 0)">
    <rect class="d-fill" x="-17" y="-17" width="${L2 + 34}" height="34" rx="17"/>
    <path class="d-c" d="M-24 0H${L2 + 18}"/>
    <path id="a2" class="d-dim" marker-end="url(#ar)"/>
    <rect class="d-shade" x="${L2 - 4}" y="-34" width="16" height="68" rx="2"/>
    <circle class="d-hatch" cx="${L2 + 52}" cy="0" r="24"/>
    <path id="fu" class="d-ink" style="stroke-width:13;stroke-linecap:round"/><path id="fu2" stroke="#0b1220" fill="none" style="stroke-width:8;stroke-linecap:round"/>
    <path id="fl" class="d-ink" style="stroke-width:13;stroke-linecap:round"/><path id="fl2" stroke="#0b1220" fill="none" style="stroke-width:8;stroke-linecap:round"/>
    <circle class="d-fill" r="13"/><circle class="d-acc" r="3.5"/>
  </g>
  <circle class="d-fill" r="18"/><circle class="d-acc" r="4.5"/>
</g>
<path id="ld1" class="d-thin"/><circle id="ld1d" class="d-acc" r="3"/><text class="d-lbl" x="706" y="270">Payload, Ø48</text>
<path id="ld2" class="d-thin"/><circle id="ld2d" class="d-acc" r="3"/><text class="d-lbl" x="594" y="64" text-anchor="end">Soft finger, DER model</text>
<circle class="d-thin" cx="860" cy="140" r="82"/><circle class="d-hatch" cx="860" cy="140" r="28"/>
<path class="d-ink" style="stroke-width:2.5" d="${dn.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("")}"/>${dn.map(p => `<circle class="d-fill" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" style="stroke-width:1.5"/>`).join("")}
<text class="d-lbl" x="860" y="246" text-anchor="middle">Detail A · rod nodes, 2:1</text>`;
const q = id => svg.querySelector("#" + id);
const E = Object.fromEntries(["gg1","gg2","gg3","g1","g2","a1","t1","a2","fu","fu2","fl","fl2","ld1","ld1d","ld2","ld2d"].map(k => [k, q(k)]));
const ro = $("readout");
const finger = (s, c) => `M${L2 + 8} ${s * 26} C${L2 + 30} ${s * (52 + c)} ${L2 + 82} ${s * (46 + c)} ${L2 + 80 - c * 0.6} ${s * (10 - c * 0.5)}`;
function drawHero(phi) {
  const th1g = mesh(phi, G2.z, G1.z, G2.a + 180), th3 = mesh(phi, G2.z, G3.z, G3.a);
  E.gg2.setAttribute("transform", `translate(${G2.x.toFixed(2)} ${G2.y.toFixed(2)}) rotate(${phi.toFixed(2)})`);
  E.gg1.setAttribute("transform", `translate(${BX} ${BY}) rotate(${th1g.toFixed(2)})`);
  E.gg3.setAttribute("transform", `translate(${G3.x.toFixed(2)} ${G3.y.toFixed(2)}) rotate(${th3.toFixed(2)})`);
  const th1 = 57 + 13 * Math.sin(rad(th1g) * 2), th2 = 52 + 16 * Math.sin(rad(th1g) * 3 + 1.1), c = 3 + 3 * Math.sin(rad(phi) * 0.5);
  E.g1.setAttribute("transform", `translate(${BX} ${BY}) rotate(${(-th1).toFixed(2)})`);
  E.g2.setAttribute("transform", `translate(${L1} 0) rotate(${th2.toFixed(2)})`);
  const ra = 120, px = BX + ra * Math.cos(rad(th1)), py = BY - ra * Math.sin(rad(th1));
  E.a1.setAttribute("d", `M${BX + ra} ${BY} A${ra} ${ra} 0 0 0 ${px.toFixed(1)} ${py.toFixed(1)}`);
  E.t1.setAttribute("x", (BX + (ra + 14) * Math.cos(rad(th1 / 2))).toFixed(1)); E.t1.setAttribute("y", (BY - (ra + 14) * Math.sin(rad(th1 / 2)) + 5).toFixed(1));
  const r2 = 54; E.a2.setAttribute("d", `M${r2} 0 A${r2} ${r2} 0 0 0 ${(r2 * Math.cos(rad(-th2))).toFixed(1)} ${(r2 * Math.sin(rad(-th2))).toFixed(1)}`);
  const fu = finger(-1, c), fl = finger(1, c);
  E.fu.setAttribute("d", fu); E.fu2.setAttribute("d", fu); E.fl.setAttribute("d", fl); E.fl2.setAttribute("d", fl);
  const qa = rad(th1 - th2), jx = BX + L1 * Math.cos(rad(th1)), jy = BY - L1 * Math.sin(rad(th1));
  const ox = jx + (L2 + 52) * Math.cos(qa), oy = jy - (L2 + 52) * Math.sin(qa);
  const lx = L2 + 56, ly = -50, fx = jx + lx * Math.cos(qa) + ly * Math.sin(qa), fy = jy - lx * Math.sin(qa) + ly * Math.cos(qa);
  E.ld1.setAttribute("d", `M${ox.toFixed(1)} ${oy.toFixed(1)} L680 266 H700`); E.ld1d.setAttribute("cx", ox.toFixed(1)); E.ld1d.setAttribute("cy", oy.toFixed(1));
  E.ld2.setAttribute("d", `M${fx.toFixed(1)} ${fy.toFixed(1)} L620 60 H600`); E.ld2d.setAttribute("cx", fx.toFixed(1)); E.ld2d.setAttribute("cy", fy.toFixed(1));
  const ex = jx + L2 * Math.cos(qa) - BX, ey = BY - (jy - L2 * Math.sin(qa));
  ro.textContent = `θ₁  ${th1.toFixed(1).padStart(6)}°\nθ₂  ${(-th2).toFixed(1).padStart(6)}°\nx_e ${ex.toFixed(0).padStart(6)} mm\ny_e ${ey.toFixed(0).padStart(6)} mm\ni   ${(G1.z / G2.z).toFixed(2).padStart(6)} : 1`;
}
/* drag + inertia */
let phi = 0, vel = 0, dragging = false, lastX = 0, lastT = 0;
const drawing = $("drawing");
drawing.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; lastT = performance.now(); vel = 0; drawing.setPointerCapture(e.pointerId); drawing.classList.add("drag"); $("hint").classList.add("gone"); });
drawing.addEventListener("pointermove", e => { if (!dragging) return; const now = performance.now(), dx = e.clientX - lastX; phi += dx * 1.2; vel = dx * 1.2 / Math.max(now - lastT, 1); lastX = e.clientX; lastT = now; });
const stop = () => { dragging = false; drawing.classList.remove("drag"); };
drawing.addEventListener("pointerup", stop); drawing.addEventListener("pointercancel", stop);

/* mini gear in header */
const mini = $("mini-gear"); mini.innerHTML = `<path fill-rule="evenodd" d="${gearD(10, 2, { bore: 3 })}"/>`;
const miniPath = mini.firstElementChild;
const pGear = document.getElementById("p-gear");

/* ---------- scroll-linked bits ---------- */
let sy = scrollY;
addEventListener("scroll", () => { sy = scrollY; }, { passive: true });
let heroVis = true;
const io1 = new IntersectionObserver(es => { heroVis = es[0].isIntersecting; }); io1.observe(svg);

let last = performance.now(), prevSy = sy;
function tick(t) {
  const dt = Math.min(t - last, 50); last = t;
  if (!dragging) { phi += vel * dt; vel *= Math.pow(0.994, dt); if (!reduce) phi += 0.012 * dt; }
  phi += (sy - prevSy) * 0.5; prevSy = sy;
  if (heroVis) drawHero(phi);
  miniPath.setAttribute("transform", `rotate(${(sy * 0.4).toFixed(1)})`);
  if (pGear) pGear.setAttribute("transform", `rotate(${(-phi / 5 - sy * 0.08).toFixed(2)})`);
  const h = document.documentElement.scrollHeight - innerHeight; $("progress").style.width = (h > 0 ? sy / h * 100 : 0) + "%";
  dAng += (dTarget - dAng) * (reduce ? 1 : Math.min(dt * 0.012, 1));
  const dg = dial.querySelector("#dg");
  if (dg) { dg.setAttribute("transform", `rotate(${dAng.toFixed(2)})`); dg.querySelectorAll(".g-mk text").forEach(tx => tx.setAttribute("transform", `rotate(${(-dAng).toFixed(2)})`)); }
  requestAnimationFrame(tick);
}
drawHero(0); requestAnimationFrame(tick);


/* ---------- CAD crosshair with reach check ---------- */
{
  const xh = $("xh"), lbl = xh.querySelector("b"), xv = xh.querySelector(".xv"), xz = xh.querySelector(".xhz"), pt = svg.createSVGPoint();
  drawing.addEventListener("pointermove", e => {
    const r = drawing.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    xv.style.left = mx + "px"; xz.style.top = my + "px";
    pt.x = e.clientX; pt.y = e.clientY; const m = svg.getScreenCTM(); if (!m) return;
    const v = pt.matrixTransform(m.inverse()), x = v.x - BX, y = BY - v.y, d = Math.hypot(x, y), ok = d <= R && d >= Math.abs(L1 - L2);
    lbl.textContent = `x ${x.toFixed(0).padStart(5)} mm\ny ${y.toFixed(0).padStart(5)} mm\nr ${d.toFixed(0).padStart(5)} mm  ${ok ? "reachable" : "out of reach"}`;
    lbl.className = ok ? "ok" : "";
    lbl.style.left = mx + "px"; lbl.style.top = my + "px";
    lbl.style.transform = `translate(${mx > r.width - 220 ? "calc(-100% - 12px)" : "12px"},${my > r.height - 80 ? "calc(-100% - 12px)" : "12px"})`;
  });
}

/* ---------- spotlight glow ---------- */
document.querySelectorAll(".viewer,.tl-card,.exp article").forEach(el => el.classList.add("spot"));
const markSpots = () => document.querySelectorAll(".card").forEach(el => el.classList.add("spot"));
markSpots(); new MutationObserver(markSpots).observe($("grid"), { childList: true });
document.addEventListener("pointermove", e => {
  const el = e.target.closest && e.target.closest(".spot"); if (!el) return;
  const r = el.getBoundingClientRect(); el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
}, { passive: true });

/* ---------- command palette ---------- */
{
  const pal = $("pal"), inp = $("pal-in"), ul = $("pal-list"), go = id => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  const items = [
    ...["about", "research", "projects", "experience", "skills", "contact"].map(id => ({ t: id[0].toUpperCase() + id.slice(1), k: "Section", run: () => go(id) })),
    ...projects.map((p, i) => ({ t: p.title, k: "Project", s: (p.tags || []).join(" ") + " " + (p.category || ""), run: () => { setView("gear"); setCat("All"); select(i); go("projects"); } })),
    ...research.map((r, i) => ({ t: r.title, k: "Research", s: (r.tags || []).join(" ") + " " + r.org, run: () => { openResearch(i, true); $("r-" + i).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); } })),
    ...links.map(l => ({ t: l.label, k: "Link", run: () => { if (/^https?:/.test(l.href)) window.open(l.href, "_blank", "noopener"); else location.href = l.href; } }))
  ];
  let shown = [], sel = 0, back = null;
  const score = (it, q) => { if (!q) return 1; const h = (it.t + " " + it.k + " " + (it.s || "")).toLowerCase(); return q.split(/\s+/).every(w => h.includes(w)) ? (it.t.toLowerCase().startsWith(q) ? 3 : 2) : 0; };
  const paint = () => {
    const q = inp.value.trim().toLowerCase();
    shown = items.map(it => [it, score(it, q)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    sel = Math.min(sel, Math.max(shown.length - 1, 0));
    ul.innerHTML = shown.length ? shown.map((it, i) => `<li role="option" data-i="${i}" class="${i === sel ? "on" : ""}" aria-selected="${i === sel}">${esc(it.t)}<span>${esc(it.k)}</span></li>`).join("") : `<li class="empty">Nothing matches “${esc(inp.value)}”</li>`;
    ul.querySelector(".on")?.scrollIntoView({ block: "nearest" });
  };
  const open = () => { back = document.activeElement; pal.hidden = false; inp.value = ""; sel = 0; paint(); inp.focus(); };
  const close = () => { pal.hidden = true; back?.focus?.(); };
  const run = i => { const it = shown[i]; if (!it) return; close(); it.run(); };
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $("kbtn").querySelector("kbd").textContent = "⌘K";
  $("kbtn").addEventListener("click", open);
  inp.addEventListener("input", () => { sel = 0; paint(); });
  inp.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); paint(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); paint(); }
    else if (e.key === "Enter") { e.preventDefault(); run(sel); }
  });
  ul.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) run(+li.dataset.i); });
  pal.addEventListener("click", e => { if (e.target === pal) close(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !pal.hidden) { close(); return; }
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing && pal.hidden)) { e.preventDefault(); pal.hidden ? open() : close(); }
  });
}
/* ---------- reveal, counters, active nav ---------- */
const countUp = dd => {
  const raw = dd.dataset.v, m = raw.match(/^([\d.]+)(.*)$/); if (!m || reduce) return;
  const target = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, t0 = performance.now(), dur = 1200;
  const step = t => { const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3); dd.textContent = (target * e).toFixed(dec) + m[2]; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
if ("IntersectionObserver" in window) {
  const els = document.querySelectorAll(".sec-head,.tl,.exp article,.skills section,.about-text,.about-side,.selector");
  els.forEach(el => el.classList.add("reveal"));
  const io2 = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; en.target.classList.add("in"); io2.unobserve(en.target);
    if (en.target.classList.contains("about-side")) en.target.querySelectorAll("dd").forEach(countUp);
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(el => io2.observe(el));
  const navA = [...document.querySelectorAll(".nav a")];
  const io3 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navA.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => io3.observe(s));
}
}
