/* Renders the page from content.js. You normally don't need to edit this file. */
{
const P = window.PORTFOLIO || {};
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const $ = id => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- identity ---------- */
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
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style="stroke-width:2"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h3.6v11H4zM5.8 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4M10 9h3.4v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V20h-3.6v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H10z"/></svg>',
  gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2"/></svg>',
  cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style="stroke-width:2"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>'
};
const links = [
  P.cv && { href: P.cv, label: "Download CV", icon: "cv", pri: true, show: "PDF" },
  P.email && { href: "mailto:" + P.email, label: "Email", icon: "mail", show: P.email },
  P.linkedin && { href: P.linkedin, label: "LinkedIn", icon: "in", show: P.linkedin.replace(/^https?:\/\/(www\.)?/, "") },
  P.github && { href: P.github, label: "GitHub", icon: "gh", show: P.github.replace(/^https?:\/\//, "") }
].filter(Boolean);
$("ctas").innerHTML = links.map(l =>
  `<a class="btn${l.pri ? " pri" : ""}" href="${esc(l.href)}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${ICON[l.icon]}${esc(l.label)}</a>`).join("");
$("contact-links").innerHTML = links.filter(l => !l.pri).map(l =>
  `<a href="${esc(l.href)}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><span>${esc(l.label)}</span><small>${esc(l.show)}</small></a>`).join("");

/* ---------- about ---------- */
$("about-text").innerHTML = (P.about || []).map(p => `<p>${esc(p)}</p>`).join("");
$("facts").innerHTML = (P.facts || []).map(f => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("");
$("interests").innerHTML = (P.interests || []).map(i => `<li>${esc(i)}</li>`).join("");

/* ---------- research ---------- */
const tags = t => (t && t.length) ? `<ul class="tags">${t.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
$("timeline").innerHTML = (P.research || []).map(r => `
  <li class="tl"><div class="tl-date">${esc(r.dates)}</div>
    <div class="tl-card"><h3>${esc(r.title)}</h3>
      <div class="tl-meta"><b>${esc(r.position)}</b> · ${esc(r.org)}</div>
      <p>${esc(r.summary)}</p>
      ${(r.points && r.points.length) ? `<ul>${r.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      ${tags(r.tags)}
    </div></li>`).join("");

/* ---------- small schematics for project cards (320 x 180) ---------- */
const dim = (x1, x2, y, label) => `<path class="d-dim" d="M${x1} ${y}H${x2}M${x1} ${y-5}v10M${x2} ${y-5}v10"/><text class="d-lbl" x="${(x1+x2)/2}" y="${y-8}" text-anchor="middle">${label}</text>`;
const SCHEM = {
  uav: () => `<g transform="translate(160 92)"><path class="d-shade" d="M-6 -70 Q0 -80 6 -70 L8 50 Q0 60 -8 50Z"/><path class="d-fill" d="M-8 -18 L-130 -6 L-130 6 L-8 8 M8 -18 L130 -6 L130 6 L8 8"/><path class="d-fill" d="M-6 40 L-40 50 L-40 56 L-6 54 M6 40 L40 50 L40 56 L6 54"/><circle class="d-thin" cx="0" cy="-74" r="10"/><path class="d-c" d="M0 -90V70M-140 0H140"/></g>${dim(30,290,20,"span")}`,
  quad: () => `<g transform="translate(160 95)"><path class="d-ink" d="M-62 -52 L62 52 M62 -52 L-62 52" style="stroke-width:5"/><rect class="d-shade" x="-20" y="-20" width="40" height="40" rx="4"/>${[[-62,-52],[62,-52],[-62,52],[62,52]].map(([x,y])=>`<circle class="d-thin" cx="${x}" cy="${y}" r="30" stroke-dasharray="4 4"/><circle class="d-fill" cx="${x}" cy="${y}" r="7"/>`).join("")}</g>`,
  rod: () => { let pts=[], d=""; for(let i=0;i<=12;i++){const a=Math.PI*(1.05+i*0.075); const r=i<5?95-i*8:55; pts.push([160+ r*Math.cos(a)*(i<5?1.6-i*0.12:1), 120+r*Math.sin(a)]);} d=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(""); return `<circle class="d-hatch" cx="160" cy="120" r="42"/><path class="d-ink" d="${d}" style="stroke-width:3"/>${pts.map(p=>`<circle class="d-fill" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4"/>`).join("")}<text class="d-lbl" x="20" y="28">nodes xᵢ, edges eⁱ</text>`; },
  sub: () => `<path class="d-shade" d="M40 92 C60 52 200 50 250 80 L278 92 L250 104 C200 134 60 132 40 92Z"/><path class="d-fill" d="M120 62 l20 -22 h40 l6 22"/><path class="d-fill" d="M262 70 l18 -24 v26z M262 114 l18 24 v-26z"/><ellipse class="d-thin" cx="292" cy="92" rx="5" ry="24"/><path class="d-c" d="M24 92H306"/>${dim(40,278,160,"hull length")}`,
  suspension: () => `<circle class="d-shade" cx="240" cy="96" r="56"/><circle class="d-fill" cx="240" cy="96" r="16"/><rect class="d-hatch" x="24" y="36" width="34" height="120"/><path class="d-ink" d="M58 58 L214 70 M58 134 L214 124" style="stroke-width:3"/><path class="d-fill" d="M214 62 v70"/><path class="d-dim" d="M70 44 l12 8 -10 8 12 8 -10 8 12 8 -10 8 12 8 -10 8 12 8 L190 122" style="stroke-width:1.5"/>${[[58,58],[58,134],[214,70],[214,124]].map(([x,y])=>`<circle class="d-fill" cx="${x}" cy="${y}" r="5"/>`).join("")}<text class="d-lbl" x="100" y="26">camber vs. travel</text>`,
  airfoil: () => `<g transform="rotate(15 150 96)"><path class="d-shade" d="M60 96 C70 70 150 66 250 92 C150 104 80 108 60 96Z"/><rect class="d-dim" x="132" y="80" width="10" height="3"/><rect class="d-dim" x="182" y="82" width="10" height="3"/></g>${[40,60,130,150].map((y,i)=>`<path class="d-thin" stroke-dasharray="2 4" d="M10 ${y} C90 ${y-(i<2?22:-10)} 200 ${y-(i<2?30:-4)} 312 ${y-(i<2?12:-16)}"/>`).join("")}<path class="d-dim" d="M60 96 h70 M118 96 a58 58 0 0 0 -2 -15"/><text class="d-lbl" x="126" y="114">α = 15°</text>`,
  network: () => { const L=[[60,4],[130,6],[200,6],[264,3]]; let s=""; L.forEach(([x,n],li)=>{for(let i=0;i<n;i++){const y=90+(i-(n-1)/2)*24; if(li<L.length-1){const [x2,n2]=L[li+1]; for(let j=0;j<n2;j++) s+=`<path class="d-thin" opacity=".35" d="M${x} ${y}L${x2} ${90+(j-(n2-1)/2)*24}"/>`;}}}); L.forEach(([x,n],li)=>{for(let i=0;i<n;i++) s+=`<circle class="${li===1||li===2?'d-shade':'d-fill'}" cx="${x}" cy="${90+(i-(n-1)/2)*24}" r="7"/>`;}); return s+`<text class="d-lbl" x="132" y="170" text-anchor="middle">Fourier layers</text><text class="d-lbl" x="200" y="170" text-anchor="middle">→ u(x)</text>`; },
  frame: () => `<g class="d-ink" style="stroke-width:3"><path d="M80 60 L200 40 L270 70 L150 92Z M80 60 V150 M200 40 V128 M270 70 V160 M150 92 V182 M80 150 L150 182 L270 160"/></g><path class="d-dim" d="M100 98 L240 76" style="stroke-width:2.5"/><rect class="d-shade" x="150" y="76" width="26" height="18"/><text class="d-lbl" x="20" y="30">f₁ = mode 1</text>`,
  arm: () => `<rect class="d-hatch" x="50" y="150" width="80" height="14"/><path class="d-ink" d="M90 150 L120 90 L210 70" style="stroke-width:10" stroke-linecap="round"/><circle class="d-fill" cx="90" cy="148" r="9"/><circle class="d-fill" cx="120" cy="90" r="8"/><path class="d-ink" d="M214 60 q20 -10 30 8 M214 80 q20 10 30 -8" style="stroke-width:4"/>`,
  sensor: () => `<rect class="d-shade" x="40" y="60" width="80" height="60" rx="6"/><circle class="d-fill" cx="80" cy="90" r="18"/>${[0,1,2,3,4,5].map(i=>`<rect x="${150+i*24}" y="${40+i*6}" width="18" height="${100-i*12}" class="${i%2?'d-shade':'d-fill'}"/>`).join("")}`,
  building: () => `<path class="d-ink" d="M30 150 H290 M50 150 V70 H270 V150"/><path class="d-dim" d="M60 90 H250 V130 M120 90 V130 M190 90 V130" style="stroke-width:3"/>`,
  code: () => `<path class="d-ink" d="M110 60 L70 92 L110 124 M210 60 L250 92 L210 124 M175 50 L145 134" style="stroke-width:4"/>`
};
const schem = k => `<svg viewBox="0 0 320 180" aria-hidden="true">${(SCHEM[k] || SCHEM.code)()}</svg>`;

/* ---------- projects + filter ---------- */
const projects = P.projects || [];
const cats = ["All", ...new Set(projects.map(p => p.category).filter(Boolean))];
let cur = "All";
try { const s = localStorage.getItem("pf-cat"); if (cats.includes(s)) cur = s; } catch (e) {}
const renderFilters = () => {
  $("filters").innerHTML = cats.map(c => `<button role="tab" aria-selected="${c === cur}" data-c="${esc(c)}">${esc(c)}<span>${c === "All" ? projects.length : projects.filter(p => p.category === c).length}</span></button>`).join("");
};
const renderGrid = () => {
  $("grid").innerHTML = projects.filter(p => cur === "All" || p.category === cur).map(p => `
    <article class="card">
      <div class="card-fig">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : schem(p.drawing)}</div>
      <div class="card-body">
        <span class="yr">${esc([p.year, p.category].filter(Boolean).join(" · "))}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        ${(p.stats && p.stats.length) ? `<dl class="stats">${p.stats.slice(0, 2).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd title="${esc(v)}">${esc(v)}</dd></div>`).join("")}</dl>` : ""}
        ${tags(p.tags)}
        ${p.link ? `<a class="more" href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a>` : ""}
      </div>
    </article>`).join("");
};
$("filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  cur = b.dataset.c; try { localStorage.setItem("pf-cat", cur); } catch (err) {}
  renderFilters(); renderGrid();
});
renderFilters(); renderGrid();

/* ---------- experience + skills ---------- */
$("exp").innerHTML = (P.experience || []).map(x => `<article><span class="tl-date">${esc(x.dates)}</span><h3>${esc(x.title)}</h3><div class="org">${esc(x.org)}</div><p>${esc(x.text)}</p></article>`).join("");
$("skillgrid").innerHTML = (P.skills || []).map(s => `<section><h3>${esc(s.group)}</h3><ul>${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></section>`).join("");

/* ---------- hero drawing: two-link arm with soft fingers ---------- */
const svg = $("arm"), BX = 290, BY = 452, L1 = 210, L2 = 165, R = L1 + L2;
const arcPt = (r, a) => [BX + r * Math.cos(a * Math.PI / 180), BY - r * Math.sin(a * Math.PI / 180)];
const [ax1, ay1] = arcPt(R + 46, 30), [ax2, ay2] = arcPt(R + 46, 128);
// detail A: rod discretisation around a section
let det = "", dn = [];
for (let i = 0; i <= 9; i++) { const a = Math.PI * (0.95 + i * 0.12); const r = i < 3 ? 52 - i * 4 : 40; dn.push([850 + r * Math.cos(a) * (i < 3 ? 1.5 - i * 0.15 : 1), 150 + r * Math.sin(a)]); }
det = `<path class="d-ink" style="stroke-width:2.5" d="${dn.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("")}"/>` + dn.map(p => `<circle class="d-fill" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" style="stroke-width:1.5"/>`).join("");
svg.innerHTML = `
<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="var(--bg)"/><line x1="0" y1="0" x2="0" y2="8" stroke="var(--soft)" style="stroke-width:1.2"/></pattern>
<marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker>
<marker id="ai" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
<path class="d-trace" d="M${ax1} ${ay1} A${R + 46} ${R + 46} 0 0 0 ${ax2} ${ay2}"/>
<text class="d-lbl" x="${BX + 8}" y="${BY - R - 54}">workspace r = ${R} mm</text>
<rect class="d-hatch" x="${BX - 110}" y="${BY + 40}" width="220" height="18"/>
<path class="d-ink" d="M${BX - 150} ${BY + 40}H${BX + 150}"/>
<path class="d-shade" d="M${BX - 60} ${BY + 40} L${BX - 40} ${BY + 6} H${BX + 40} L${BX + 60} ${BY + 40}Z"/>
<path class="d-c" d="M${BX} ${BY + 70}V${BY - 120}M${BX - 130} ${BY}H${BX + 170}"/>
<g id="f0"><path class="d-thin" d="M${BX} ${BY}h58" marker-end="url(#ai)"/><path class="d-thin" d="M${BX} ${BY}v-58" marker-end="url(#ai)"/><text class="d-lbl" x="${BX + 62}" y="${BY + 16}">x₀</text><text class="d-lbl" x="${BX - 22}" y="${BY - 58}">y₀</text></g>
<path id="a1" class="d-dim" marker-end="url(#ar)"/><text id="t1" class="d-txt">θ₁</text>
<g id="g1">
  <rect class="d-shade" x="-22" y="-22" width="${L1 + 44}" height="44" rx="22"/>
  <path class="d-c" d="M-30 0H${L1 + 30}"/>
  <g transform="translate(0 -46)"><path class="d-dim" d="M0 0H${L1}M0 -6v12M${L1} -6v12"/></g>
  <text id="tl1" class="d-txt" text-anchor="middle">L₁ = ${L1}</text>
  <g id="g2" transform="translate(${L1} 0)">
    <rect class="d-fill" x="-17" y="-17" width="${L2 + 34}" height="34" rx="17"/>
    <path class="d-c" d="M-24 0H${L2 + 18}"/>
    <path id="a2" class="d-dim" marker-end="url(#ar)"/>
    <rect class="d-shade" x="${L2 - 4}" y="-34" width="16" height="68" rx="2"/>
    <circle id="obj" class="d-hatch" cx="${L2 + 52}" cy="0" r="24"/>
    <path id="fu" class="d-ink" style="stroke-width:13" stroke-linecap="round"/><path id="fu2" stroke="var(--bg)" fill="none" style="stroke-width:8" stroke-linecap="round"/>
    <path id="fl" class="d-ink" style="stroke-width:13" stroke-linecap="round"/><path id="fl2" stroke="var(--bg)" fill="none" style="stroke-width:8" stroke-linecap="round"/>
    <circle class="d-fill" r="13"/><circle class="d-acc" r="3.5"/>
    <g transform="translate(${L2 + 4} 0)"><path class="d-thin" d="M0 0h34" marker-end="url(#ai)"/><path class="d-thin" d="M0 0v-34" marker-end="url(#ai)"/></g>
  </g>
  <circle class="d-fill" r="18"/><circle class="d-acc" r="4.5"/>
</g>
<path id="ld1" class="d-thin" stroke-dasharray="1 0"/><circle id="ld1d" class="d-acc" r="3"/>
<text id="lb1" class="d-lbl">Payload, Ø48</text>
<path id="ld2" class="d-thin"/><circle id="ld2d" class="d-acc" r="3"/>
<text id="lb2" class="d-lbl">Soft finger, DER model</text>
<circle class="d-thin" cx="850" cy="150" r="92"/><circle class="d-hatch" cx="850" cy="150" r="30"/>${det}
<text class="d-lbl" x="850" y="268" text-anchor="middle">Detail A · rod nodes, scale 2:1</text>
`;
const el = id => svg.querySelector("#" + id);
const E = { g1: el("g1"), g2: el("g2"), a1: el("a1"), t1: el("t1"), tl1: el("tl1"), a2: el("a2"), fu: el("fu"), fu2: el("fu2"), fl: el("fl"), fl2: el("fl2"), ld1: el("ld1"), ld1d: el("ld1d"), lb1: el("lb1"), ld2: el("ld2"), ld2d: el("ld2d"), lb2: el("lb2") };
const ro = $("readout");
const rad = d => d * Math.PI / 180;
const finger = (s, c) => `M${L2 + 8} ${s * 26} C${L2 + 30} ${s * (52 + c)} ${L2 + 82} ${s * (46 + c)} ${L2 + 80 - c * 0.6} ${s * (10 - c * 0.5)}`;
function frame(t) {
  const th1 = 58 + 11 * Math.sin(t * 0.00045), th2 = 52 + 16 * Math.sin(t * 0.0006 + 1.1), c = 3 + 3 * Math.sin(t * 0.0012);
  E.g1.setAttribute("transform", `translate(${BX} ${BY}) rotate(${-th1})`);
  E.g2.setAttribute("transform", `translate(${L1} 0) rotate(${th2})`);
  const ra = 92, [px, py] = [BX + ra * Math.cos(rad(th1)), BY - ra * Math.sin(rad(th1))];
  E.a1.setAttribute("d", `M${BX + ra} ${BY} A${ra} ${ra} 0 0 0 ${px.toFixed(1)} ${py.toFixed(1)}`);
  const m = rad(th1 / 2); E.t1.setAttribute("x", (BX + (ra + 14) * Math.cos(m)).toFixed(1)); E.t1.setAttribute("y", (BY - (ra + 14) * Math.sin(m) + 5).toFixed(1));
  E.tl1.setAttribute("transform", `translate(${L1 / 2} -56)`);
  const r2 = 54; E.a2.setAttribute("d", `M${r2} 0 A${r2} ${r2} 0 0 0 ${(r2 * Math.cos(rad(-th2))).toFixed(1)} ${(r2 * Math.sin(rad(-th2))).toFixed(1)}`);
  const fu = finger(-1, c), fl = finger(1, c);
  E.fu.setAttribute("d", fu); E.fu2.setAttribute("d", fu); E.fl.setAttribute("d", fl); E.fl2.setAttribute("d", fl);
  // world positions for leaders
  const q = rad(th1 - th2), jx = BX + L1 * Math.cos(rad(th1)), jy = BY - L1 * Math.sin(rad(th1));
  const ox = jx + (L2 + 52) * Math.cos(q), oy = jy - (L2 + 52) * Math.sin(q);
  const lx = L2 + 56, ly = -50, fx = jx + lx * Math.cos(q) + ly * Math.sin(q), fy = jy - lx * Math.sin(q) + ly * Math.cos(q);
  E.ld1.setAttribute("d", `M${ox.toFixed(1)} ${oy.toFixed(1)} L560 400 H540`); E.ld1d.setAttribute("cx", ox.toFixed(1)); E.ld1d.setAttribute("cy", oy.toFixed(1));
  E.lb1.setAttribute("x", 534); E.lb1.setAttribute("y", 404); E.lb1.setAttribute("text-anchor", "end");
  E.ld2.setAttribute("d", `M${fx.toFixed(1)} ${fy.toFixed(1)} L620 60 H600`); E.ld2d.setAttribute("cx", fx.toFixed(1)); E.ld2d.setAttribute("cy", fy.toFixed(1));
  E.lb2.setAttribute("x", 594); E.lb2.setAttribute("y", 64); E.lb2.setAttribute("text-anchor", "end");
  const ex = jx + L2 * Math.cos(q) - BX, ey = BY - (jy - L2 * Math.sin(q));
  ro.textContent = `θ₁  ${th1.toFixed(1).padStart(6)}°\nθ₂  ${(-th2).toFixed(1).padStart(6)}°\nx_e ${ex.toFixed(0).padStart(6)} mm\ny_e ${ey.toFixed(0).padStart(6)} mm`;
}
let vis = true;
const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; }); io.observe(svg);
if (reduce) frame(0);
else { const loop = t => { if (vis) frame(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
