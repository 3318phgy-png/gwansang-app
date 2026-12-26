// =====================================================================
//  tools/build-pages.mjs — readable article pages for every language edition
//  Builds, for each language (English at the root, others in /zh /es /fr /ru /de /ja):
//    /figures, /figures/<id>      10 famous faces (hub + one page each)
//    /parts,   /parts/<slug>      7 facial features (hub + one page each)
//    /fortune, /fortune/<id>      10 lucks (hub + one page each)
//    /shapes  /palaces  /books    Five Element faces · Twelve Palaces · three classics
//  and rewrites every edition's sitemap.xml (with hreflang alternates).
//  The text comes from each edition's js/content.js and js/figures.js, so the
//  pages always match the app. Page wording lives in tools/i18n-pages.mjs.
//  Run from the repository root:   node tools/build-pages.mjs
//  Cloudflare Pages serves /a/b.html at /a/b, so links are written without .html.
// =====================================================================
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { L, LANG_ORDER, CONTACT } from "./i18n-pages.mjs";
const GUIDE = {};
for (const l of ["en", "zh", "es", "fr", "ru", "de", "ja"]) GUIDE[l] = (await import(`./guide-${l}.mjs`)).default;
// Longer articles for the famous-face pages: { id: { s: [{ h, p: [] }], src: [[label, url]] } } (src only in the English file)
const FIG_ART = {};
for (const l of ["en", "zh", "es", "fr", "ru", "de", "ja"]) FIG_ART[l] = (await import(`./figure-articles-${l}.mjs`)).default;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://myfacefate.com";
const TODAY = new Date().toISOString().slice(0, 10);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clip = (s, n) => { const a = Array.from(s); return a.length > n ? a.slice(0, n - 1).join("") + "…" : s; };
const pre = (lang) => (L[lang].dir ? `/${L[lang].dir}` : "");

// ── features ↔ measurements ↔ lucks ──────────────────────────────
const PART_SLUG = { forehead: "forehead", brow: "eyebrows", eye: "eyes", nose: "nose", mouth: "mouth", lower: "chin", ear: "ears" };
const METRIC_PART = {
  upper: "forehead", browLen: "brow", browThick: "brow", browTilt: "brow", browEye: "brow", glabella: "brow",
  eyeOpen: "eye", eyeTilt: "eye", eyeGap: "eye", noseWidth: "nose", noseLen: "nose",
  mouthWidth: "mouth", mouthCorner: "mouth", lipThick: "mouth", smile: "mouth",
  philtrum: "lower", chinLen: "lower", jawWidth: "lower", lower: "lower", ear: "ear",
};
const ORGAN_OF = { brow: "brow", eye: "eye", nose: "nose", mouth: "mouth", ear: "ear" };
const PALACES_OF = { forehead: ["career", "parents", "fortune", "travel"], brow: ["siblings", "destiny", "property"], eye: ["children", "romance", "property"], nose: ["wealth", "health"], mouth: [], lower: ["helpers"], ear: [] };

const OUT = {}; // lang -> [suffix]
function emit(lang, suffix, html) {
  const dir = L[lang].dir;
  const file = join(ROOT, dir, suffix.replace(/^\//, "") + ".html");
  mkdirSync(dirname(file), { recursive: true });
  if (lang === "fr") html = frTypo(html);
  writeFileSync(file, html);
  (OUT[lang] ||= []).push(suffix);
}
// French: narrow no-break space before ? ! : ; » and after « (text nodes only)
function frTypo(html) {
  const fix = (t) => t.replace(/ ([?!;:»])/g, " $1").replace(/« /g, "« ");
  return html.replace(/>([^<]+)</g, (m, t) => ">" + fix(t) + "<").replace(/(content)="([^"]*)"/g, (m, a, v) => `${a}="${fix(v)}"`);
}

// ── shared page frame ───────────────────────────────────────────
function page(lang, { suffix, title, desc, lead, h1, eyebrow, crumbs = [], body, jsonld = [] }) {
  const T = L[lang], P = pre(lang);
  const url = SITE + P + suffix;
  const bc = [{ name: "MyFaceFate", path: P + "/" }, ...crumbs];
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: bc.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE + c.path })) },
    ...jsonld,
  ];
  const alts = LANG_ORDER.map((l) => `  <link rel="alternate" hreflang="${L[l].hreflang}" href="${SITE}${pre(l)}${suffix}" />`).join("\n");
  const menu = LANG_ORDER.map((l) => `          <li><a href="${pre(l)}${suffix}" hreflang="${L[l].hreflang}"${l === lang ? ' aria-current="true"' : ` lang="${L[l].hreflang}"`}>${L[l].name}</a></li>`).join("\n");
  const footLangs = LANG_ORDER.filter((l) => l !== lang).map((l) => `<a href="${pre(l)}/" hreflang="${L[l].hreflang}" lang="${L[l].hreflang}">${L[l].name}</a>`).join(" · ");
  return `<!doctype html>
<html lang="${T.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${url}" />
${alts}
  <link rel="alternate" hreflang="x-default" href="${SITE}${suffix}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="MyFaceFate" />
  <meta property="og:locale" content="${T.ogLocale}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta name="twitter:card" content="summary" />
  <meta name="theme-color" content="#16123a" />
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔮</text></svg>" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?${T.fonts}&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/css/style.css" />
  <link rel="stylesheet" href="/css/pages.css" />
${T.css ? `  <link rel="stylesheet" href="${P}/${T.css}" />\n` : ""}  ${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n  ")}
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2164050743743017" crossorigin="anonymous"></script>
  <!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "9964d6d828b445daaa1b8f120ada983a"}'></script><!-- End Cloudflare Web Analytics -->
  <script src="/js/lang-suggest.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="logo" href="${P}/"><span class="logo-mark">相</span><span class="logo-text">MyFace<em>Fate</em><small>${esc(T.tagline)}</small></span></a>
      <details class="lang-menu">
        <summary>🌐 ${T.menu} ▾</summary>
        <ul>
${menu}
        </ul>
      </details>
      <nav class="tabs">
        <a class="tab" href="${P}/">${T.nav.read}</a>
        <a class="tab" href="${P}/parts">${T.nav.parts}</a>
        <a class="tab" href="${P}/fortune">${T.nav.fortune}</a>
        <a class="tab" href="${P}/figures">${T.nav.figures}</a>
        <a class="tab" href="${P}/shapes">${T.nav.shapes}</a>
      </nav>
    </div>
  </header>
  <div class="wrap"><div class="ad-slot ad-top" data-ad="top"></div></div>
  <main class="wrap article">
    <nav class="crumbs">${bc.map((c, i) => (i < bc.length - 1 ? `<a href="${c.path}">${esc(c.name)}</a>` : `<span>${esc(c.name)}</span>`)).join(" › ")}</nav>
    <header class="art-head">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
      <h1>${h1}</h1>
      <p class="lead">${esc(lead ?? desc)}</p>
    </header>
    ${body}
    <section class="cta">
      <div><b>${esc(T.cta.q)}</b><span>${esc(T.cta.sub)}</span></div>
      <a class="btn btn-primary btn-xl" href="${P}/">${T.cta.btn}</a>
    </section>
    <section class="more card">
      <h2>${T.moreTitle}</h2>
      <div class="link-grid">
        <a href="${P}/parts">${T.more.parts}</a><a href="${P}/fortune">${T.more.fortune}</a><a href="${P}/figures">${T.more.figures}</a>
        <a href="${P}/shapes">${T.more.shapes}</a><a href="${P}/palaces">${T.more.palaces}</a><a href="${P}/books">${T.more.books}</a><a href="${P}/guide">📚 ${GUIDE[lang].label}</a>
      </div>
    </section>
    <p class="disclaimer">${esc(T.disclaimer)}</p>
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div>
        <p class="f-logo"><span class="logo-mark sm">相</span> MyFace<em>Fate</em></p>
        <p class="small">${esc(T.footTag)}</p>
      </div>
      <p class="small links"><a href="${P}/about">${T.about}</a> · <a href="${P}/privacy">${T.privacy}</a> · <a href="${P}/terms">${T.terms}</a> · <a href="${P}/contact">${CONTACT[lang].label}</a> · <a href="${P}/guide">${GUIDE[lang].label}</a> · ${footLangs} · © 2026 MyFaceFate</p>
    </div>
  </footer>
  <script type="module">import { fillAds } from "/js/ads.js"; fillAds();</script>
</body>
</html>
`;
}
const adMid = `<div class="ad-slot ad-infeed" data-ad="infeed"></div>`;

// ── build one language ──────────────────────────────────────────
async function build(lang) {
  const T = L[lang], P = pre(lang), base = join(ROOT, T.dir);
  const C = await import(pathToFileURL(join(base, "js/content.js")).href);
  const { FIGURES } = await import(pathToFileURL(join(base, "js/figures.js")).href);
  const { BOOKS, FACE_SHAPES, PALACES, FIVE_ORGANS, PART_READINGS, EAR_TYPES, FORTUNES, FORTUNE_LINES, AGE_LINES, MAKEUP_TIPS, GROOMING_TIPS, METRIC_LABELS } = C;
  const LABEL = (k) => METRIC_LABELS[k] || (k === "ear" ? FIVE_ORGANS.ear.name : k);
  const partName = (pk) => (pk === "ear" ? FIVE_ORGANS.ear.name : PART_READINGS[pk].name);
  const partEmoji = (pk) => (pk === "ear" ? "👂" : PART_READINGS[pk].emoji);
  const fortuneByShort = (k) => FORTUNES.find((f) => f.short === k);
  const fortunesForPart = (pk) => FORTUNES.filter((f) => Object.keys(f.weights).some((m) => METRIC_PART[m] === pk));
  const partsForFortune = (f) => [...new Set(Object.keys(f.weights).map((m) => METRIC_PART[m]).filter(Boolean))];
  const article = (headline, path, extra = {}) => ({ "@context": "https://schema.org", "@type": "Article", headline, inLanguage: T.htmlLang, author: { "@type": "Organization", name: "MyFaceFate" }, publisher: { "@type": "Organization", name: "MyFaceFate" }, mainEntityOfPage: SITE + P + path, dateModified: TODAY, ...extra });
  const bars = (obj, color) => `<div class="fbars">${Object.entries(obj).map(([k, v]) => {
    const f = fortuneByShort(k);
    return `<div><span>${f ? `<a href="${P}/fortune/${f.id}">${esc(k)}</a>` : esc(k)}</span><i><b style="width:${v}%;background:${color}"></b></i><em>${v}</em></div>`;
  }).join("")}</div>`;

  // Famous faces
  for (const f of FIGURES) {
    const shape = FACE_SHAPES[f.shape];
    const related = FIGURES.filter((x) => x.id !== f.id && (x.shape === f.shape || x.region === f.region))
      .sort((a, b) => (b.shape === f.shape) - (a.shape === f.shape)).slice(0, 6);
    const art = FIG_ART[lang]?.[f.id];
    const src = FIG_ART.en[f.id]?.src;
    const secs = (list) => list.map((x) => `
    <section class="card prose">
      <h2>${esc(x.h)}</h2>
${x.p.map((t) => `      <p>${esc(t)}</p>`).join("\n")}
    </section>`).join("");
    const top = Object.entries(f.fortunes).sort((a, b) => b[1] - a[1])[0];
    const body = `
    <section class="card fig-hero" style="--c:${f.color}">
      <div class="av">${f.emoji}</div>
      <div>
        <p class="meta">${esc(f.era)} · ${esc(f.role)} · ${T.region[f.region]} · ${T.gender[f.gender]}</p>
        <p class="shape">${shape.emoji} ${esc(shape.name)} · ${esc(shape.alias)}</p>
        <div class="tagrow">${f.parts.map((p) => `<span>${esc(p)}</span>`).join("")}</div>
      </div>
    </section>
    <section class="card prose">
      <h2>${esc(T.fig.h2Reading(f.name))}</h2>
      <p>${esc(f.text)}</p>
    </section>${art ? secs(art.s.slice(0, 2)) : ""}
    ${adMid}${art ? secs(art.s.slice(2)) : ""}
    <section class="card">
      <h2>${esc(T.fig.h2Lucks)}</h2>
      ${bars(f.fortunes, f.color)}
      <p class="note">${T.fig.note(esc(top[0]))}</p>
    </section>
    <section class="card prose">
      <h2>${esc(T.fig.h2Shape(shape))}</h2>
      <p>${esc(shape.text)}</p>
      <p><a href="${P}/shapes#${f.shape}">${esc(T.fig.allShapes)}</a></p>
    </section>
${art && src ? `    <section class="card">
      <h2>${esc(T.fig.h2Sources)}</h2>
      <ul>${src.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul>
    </section>
` : ""}    <section class="card">
      <h2>${esc(T.fig.h2Similar)}</h2>
      <div class="link-grid">${related.map((x) => `<a href="${P}/figures/${x.id}">${x.emoji} ${esc(x.name)} <small>${esc(FACE_SHAPES[x.shape].alias)}</small></a>`).join("")}</div>
    </section>`;
    const suffix = `/figures/${f.id}`;
    emit(lang, suffix, page(lang, {
      suffix, title: T.fig.title(f.name, shape), desc: clip(`${f.parts.join(" · ")}. ${f.text}`, 155), lead: T.fig.lead(f),
      h1: `${f.emoji} ${esc(f.name)}`, eyebrow: T.fig.eyebrow,
      crumbs: [{ name: T.figHub.h1.replace(/^\S+\s/, ""), path: `${P}/figures` }, { name: f.name, path: P + suffix }],
      body, jsonld: [article(T.fig.h2Reading(f.name), suffix, { about: { "@type": "Person", name: f.name } })],
    }));
  }
  {
    const group = (key, list) => list.length ? `<section class="card"><h2>${esc(T.figHub.groups[key])} <small>${T.figHub.count(list.length)}</small></h2><div class="fig-list">${list.map((f) => `
      <a class="fig-item" href="${P}/figures/${f.id}" style="--c:${f.color}"><span class="av">${f.emoji}</span><span><b>${esc(f.name)}</b><small>${esc(f.role)} · ${esc(FACE_SHAPES[f.shape].alias)}</small></span></a>`).join("")}</div></section>` : "";
    const body = [
      group("legend-m", FIGURES.filter((f) => f.region === "legend" && f.gender === "m")),
      group("legend-f", FIGURES.filter((f) => f.region === "legend" && f.gender === "f")), adMid,
    ].join("\n");
    emit(lang, "/figures", page(lang, { suffix: "/figures", title: T.figHub.title, desc: T.figHub.desc, h1: T.figHub.h1, eyebrow: T.figHub.eyebrow, crumbs: [{ name: T.figHub.h1.replace(/^\S+\s/, ""), path: `${P}/figures` }], body }));
  }

  // Features
  for (const [pk, slug] of Object.entries(PART_SLUG)) {
    const name = partName(pk);
    const Pr = PART_READINGS[pk];
    const organ = ORGAN_OF[pk] ? FIVE_ORGANS[ORGAN_OF[pk]] : null;
    const pals = (PALACES_OF[pk] || []).map((id) => PALACES.find((x) => x.id === id)).filter(Boolean);
    const fs = fortunesForPart(pk);
    let main;
    if (pk === "ear") {
      main = `<section class="card prose"><h2>${esc(T.part.earOfficial)}</h2><p>${esc(T.part.earIntro)}</p></section>
    <section class="card"><h2>${esc(T.part.earTypes)}</h2><div class="type-list">${Object.values(EAR_TYPES).filter((e) => e.text).map((e) => `<div><b>${esc(e.label)}</b><p>${esc(e.text)}</p></div>`).join("")}</div></section>`;
    } else {
      const metrics = Object.entries(Pr).filter(([, v]) => typeof v === "object");
      main = `<section class="card prose"><h2>${esc(T.part.h2Basics(name))}</h2><p>${esc(Pr.intro)}</p></section>
    ${metrics.map(([mk, t]) => `<section class="card"><h2>${esc(T.part.h2Metric(LABEL(mk)))}</h2><div class="type-list">${["hi", "mid", "lo"].map((lv) => `<div><b>${esc(T.part.lv[lv])}</b><p>${esc(t[lv])}</p></div>`).join("")}</div>
      ${MAKEUP_TIPS[mk] ? `<p class="tipline">💄 <b>${esc(T.part.makeup)}:</b> ${esc(MAKEUP_TIPS[mk].lo)}<br />💈 <b>${esc(T.part.grooming)}:</b> ${esc((GROOMING_TIPS[mk] || MAKEUP_TIPS[mk]).lo)}</p>` : ""}</section>`).join("\n")}
    <section class="card prose"><h2>🍀 ${esc(T.part.h2Outro)}</h2><p>${esc(Pr.outro)}</p></section>`;
    }
    const body = `
    ${organ ? `<section class="card organ-box"><b>${esc(organ.name)} · ${esc(organ.title)}</b><span>${esc(organ.role)}</span></section>` : ""}
    ${main}
    ${adMid}
    ${pals.length ? `<section class="card"><h2>${esc(T.part.h2Palaces(name))}</h2><div class="type-list">${pals.map((x) => `<div><b>${esc(x.name)} · ${esc(x.place)}</b><p>${esc(x.meaning)}</p></div>`).join("")}</div><p><a href="${P}/palaces">${esc(T.part.allPalaces)}</a></p></section>` : ""}
    ${fs.length ? `<section class="card"><h2>${esc(T.part.h2Lucks(name))}</h2><div class="link-grid">${fs.map((f) => `<a href="${P}/fortune/${f.id}">${f.emoji} ${esc(f.name)}</a>`).join("")}</div></section>` : ""}
    <section class="card"><h2>${esc(T.part.h2Other)}</h2><div class="link-grid">${Object.entries(PART_SLUG).filter(([k]) => k !== pk).map(([k, s]) => `<a href="${P}/parts/${s}">${partEmoji(k)} ${esc(T.part.link(partName(k)))}</a>`).join("")}</div></section>`;
    const first = pk === "ear" ? EAR_TYPES.lobe.text : Pr.intro;
    const suffix = `/parts/${slug}`;
    emit(lang, suffix, page(lang, {
      suffix, title: T.part.title(name), desc: clip(`${organ ? organ.title + " · " + organ.role + ". " : ""}${first}`, 155), lead: T.part.lead(name),
      h1: `${partEmoji(pk)} ${esc(T.part.link(name))}`, eyebrow: T.part.eyebrow,
      crumbs: [{ name: T.partHub.h1.replace(/^\S+\s/, ""), path: `${P}/parts` }, { name: T.part.link(name), path: P + suffix }],
      body, jsonld: [article(T.part.title(name).split(" | ")[0], suffix)],
    }));
  }
  emit(lang, "/parts", page(lang, {
    suffix: "/parts", title: T.partHub.title, desc: T.partHub.desc, h1: T.partHub.h1, eyebrow: T.partHub.eyebrow, crumbs: [{ name: T.partHub.h1.replace(/^\S+\s/, ""), path: `${P}/parts` }],
    body: `<section class="card prose"><h2>${esc(T.partHub.h2)}</h2><p>${esc(T.partHub.text)}</p></section>
  <section class="card"><div class="part-cards">${Object.entries(PART_SLUG).map(([k, s]) => {
      const o = ORGAN_OF[k] ? FIVE_ORGANS[ORGAN_OF[k]] : null;
      return `<a href="${P}/parts/${s}"><span class="em">${partEmoji(k)}</span><b>${esc(T.part.link(partName(k)))}</b><small>${esc(o ? o.title : PART_READINGS[k].organ)}</small></a>`;
    }).join("")}</div></section>`,
  }));

  // Lucks
  for (const f of FORTUNES) {
    const lines = FORTUNE_LINES[f.id] || {};
    const parts = partsForFortune(f);
    const tipKeys = Object.keys(f.weights).filter((k) => MAKEUP_TIPS[k]).slice(0, 3);
    const body = `
    <section class="card prose"><h2>${esc(T.fortune.h2Classic)}</h2><p>${esc(f.classic)}</p></section>
    <section class="card"><h2>${esc(T.fortune.h2Features)}</h2>
      <div class="type-list">${Object.keys(f.weights).map((k) => {
        const Ln = lines[k]; if (!Ln || (!Ln.hi && !Ln.lo)) return "";
        const part = METRIC_PART[k];
        return `<div><b>${esc(LABEL(k))}${part ? ` · <a href="${P}/parts/${PART_SLUG[part]}">${esc(T.fortune.partLink(T.part.link(partName(part))))}</a>` : ""}</b>${Ln.hi ? `<p>▲ ${esc(Ln.hi)}</p>` : ""}${Ln.lo ? `<p>▼ ${esc(Ln.lo)}</p>` : ""}</div>`;
      }).join("")}</div></section>
    ${adMid}
    ${AGE_LINES[f.id] ? `<section class="card"><h2>${esc(T.fortune.h2Age)}</h2><div class="type-list">${["early", "mid", "late"].map((s) => `<div><b>${esc(T.fortune.age[s])}</b><p>${esc(AGE_LINES[f.id][s])}</p></div>`).join("")}</div></section>` : ""}
    <section class="card prose"><h2>${esc(T.fortune.h2Tip)}</h2><p>${esc(f.tip)}</p>
      ${tipKeys.map((k) => `<p class="tipline">💄 <b>${esc(T.fortune.makeupOf(LABEL(k)))}:</b> ${esc(MAKEUP_TIPS[k].lo)}<br />💈 <b>${esc(T.fortune.grooming)}:</b> ${esc((GROOMING_TIPS[k] || MAKEUP_TIPS[k]).lo)}</p>`).join("")}</section>
    <section class="card"><h2>${esc(T.fortune.h2Related)}</h2><div class="link-grid">${parts.map((p) => `<a href="${P}/parts/${PART_SLUG[p]}">${partEmoji(p)} ${esc(T.part.link(partName(p)))}</a>`).join("")}</div></section>
    <section class="card"><h2>${esc(T.fortune.h2Other)}</h2><div class="link-grid">${FORTUNES.filter((x) => x.id !== f.id).map((x) => `<a href="${P}/fortune/${x.id}">${x.emoji} ${esc(x.name)}</a>`).join("")}</div></section>`;
    const suffix = `/fortune/${f.id}`;
    emit(lang, suffix, page(lang, {
      suffix, title: T.fortune.title(f), desc: clip(f.classic, 155), lead: T.fortune.lead(f),
      h1: `${f.emoji} ${esc(f.name)}`, eyebrow: T.fortune.eyebrow,
      crumbs: [{ name: T.fortuneHub.h1.replace(/^\S+\s/, ""), path: `${P}/fortune` }, { name: f.name, path: P + suffix }],
      body, jsonld: [article(T.fortune.title(f).split(" | ")[0], suffix)],
    }));
  }
  emit(lang, "/fortune", page(lang, {
    suffix: "/fortune", title: T.fortuneHub.title, desc: T.fortuneHub.desc, h1: T.fortuneHub.h1, eyebrow: T.fortuneHub.eyebrow, crumbs: [{ name: T.fortuneHub.h1.replace(/^\S+\s/, ""), path: `${P}/fortune` }],
    body: `<section class="card"><div class="part-cards">${FORTUNES.map((f) => `<a href="${P}/fortune/${f.id}" style="--c:${f.color}"><span class="em">${f.emoji}</span><b>${esc(f.name)}</b><small>${esc(Object.keys(f.weights).slice(0, 3).map(LABEL).join(" · "))}</small></a>`).join("")}</div></section>`,
  }));

  // Face shapes · Twelve Palaces · three classics
  emit(lang, "/shapes", page(lang, {
    suffix: "/shapes", title: T.shapes.title, desc: T.shapes.desc, h1: T.shapes.h1, eyebrow: T.shapes.eyebrow, crumbs: [{ name: T.shapes.h1.replace(/^\S+\s/, ""), path: `${P}/shapes` }],
    body: Object.entries(FACE_SHAPES).map(([k, s], i) => {
      const figs = FIGURES.filter((f) => f.shape === k);
      return `<section class="card prose" id="${k}" style="border-top:5px solid ${s.color}"><h2>${s.emoji} ${esc(s.name)} · ${esc(s.alias)}</h2><p>${esc(s.text)}</p>
      ${figs.length ? `<p class="note">${esc(T.shapes.figs)}</p><div class="link-grid">${figs.map((f) => `<a href="${P}/figures/${f.id}">${f.emoji} ${esc(f.name)}</a>`).join("")}</div>` : ""}</section>${i === 2 ? adMid : ""}`;
    }).join("\n"),
  }));
  emit(lang, "/palaces", page(lang, {
    suffix: "/palaces", title: T.palaces.title, desc: T.palaces.desc, h1: T.palaces.h1, eyebrow: T.palaces.eyebrow, crumbs: [{ name: T.palaces.h1.replace(/^\S+\s/, ""), path: `${P}/palaces` }],
    body: `<section class="card prose"><p>${esc(T.palaces.intro)}</p></section>
  <section class="card"><div class="type-list">${PALACES.map((x) => `<div><b>${esc(x.name)} · ${esc(x.place)}</b><p>${esc(x.meaning)}</p></div>`).join("")}</div></section>${adMid}
  <section class="card prose"><h2>${esc(T.palaces.zonesTitle)}</h2><p>${T.palaces.zonesText}</p></section>`,
  }));
  emit(lang, "/books", page(lang, {
    suffix: "/books", title: T.books.title, desc: T.books.desc, h1: T.books.h1, eyebrow: T.books.eyebrow, crumbs: [{ name: T.books.h1.replace(/^\S+\s/, ""), path: `${P}/books` }],
    body: BOOKS.map((b) => `<section class="card prose" style="border-top:5px solid ${b.color}"><h2>${esc(b.name)} <small>${esc(b.hanja)} · ${esc(b.era)}</small></h2><p>${esc(b.desc)}</p><div class="tagrow">${b.key.map((k) => `<span>${esc(k)}</span>`).join("")}</div></section>`).join("\n"),
  }));
}

// Contact page
function buildContact(lang) {
  const K = CONTACT[lang], P = pre(lang);
  const mail = `<a href="mailto:3318phgy@gmail.com"><b>3318phgy@gmail.com</b></a>`;
  const body = `
    <section class="card prose"><h2>${esc(K.howH)}</h2><p>${esc(K.how)}: ${mail}<br />${esc(K.operator)}: <b>Gyungyeun Hwang</b></p></section>
    <section class="card"><h2>${esc(K.whatH)}</h2><div class="type-list">${K.what.map((w) => `<div><p>${esc(w)}</p></div>`).join("")}</div></section>
    <section class="card prose"><h2>${esc(K.whenH)}</h2><p>${esc(K.when)}</p></section>
    <section class="card prose"><h2>🔒 ${esc(K.privH)}</h2><p>${esc(K.priv)}</p></section>`;
  emit(lang, "/contact", page(lang, { suffix: "/contact", title: K.title, desc: K.desc, lead: K.lead, h1: K.h1, eyebrow: K.eyebrow, crumbs: [{ name: K.label, path: `${P}/contact` }], body }));
}

// Guide essays
function buildGuide(lang) {
  const G = GUIDE[lang], P = pre(lang);
  const hubBody = `<section class="card prose"><p>${esc(G.hub.intro)}</p></section>
    <section class="card"><div class="type-list">${G.items.map((a) => `<div><b><a href="${P}/guide/${a.slug}">${a.emoji} ${esc(a.title)}</a></b><p>${esc(a.desc)}</p><p><a href="${P}/guide/${a.slug}">${esc(G.hub.read)}</a></p></div>`).join("")}</div></section>`;
  emit(lang, "/guide", page(lang, { suffix: "/guide", title: G.hub.title, desc: G.hub.desc, h1: G.hub.h1, eyebrow: G.hub.eyebrow, crumbs: [{ name: G.label, path: `${P}/guide` }], body: hubBody }));
  G.items.forEach((a, i) => {
    const others = G.items.filter((x) => x.slug !== a.slug);
    const body = `<section class="card prose">${a.ps.map((t) => `<p>${t}</p>`).join("")}</section>${i % 2 === 0 ? adMid : ""}
    <section class="card"><h2>${esc(G.hub.h1.replace(/^\S+\s/, ""))}</h2><div class="link-grid">${others.map((x) => `<a href="${P}/guide/${x.slug}">${x.emoji} ${esc(x.title)}</a>`).join("")}</div></section>`;
    emit(lang, `/guide/${a.slug}`, page(lang, {
      suffix: `/guide/${a.slug}`, title: `${a.title} | MyFaceFate`, desc: a.desc, h1: `${a.emoji} ${esc(a.title)}`, eyebrow: G.label,
      crumbs: [{ name: G.label, path: `${P}/guide` }, { name: a.title, path: `${P}/guide/${a.slug}` }], body,
      jsonld: [{ "@context": "https://schema.org", "@type": "Article", headline: a.title, inLanguage: L[lang].htmlLang, author: { "@type": "Person", name: "Gyungyeun Hwang" }, publisher: { "@type": "Organization", name: "MyFaceFate" }, mainEntityOfPage: SITE + P + `/guide/${a.slug}`, dateModified: TODAY }],
    }));
  });
}

for (const lang of LANG_ORDER) { await build(lang); buildContact(lang); buildGuide(lang); }

// ── sitemaps (every edition, with hreflang alternates) ─────────
const hubs = [["/", "1.0"], ["/figures", "0.8"], ["/parts", "0.8"], ["/fortune", "0.8"], ["/shapes", "0.7"], ["/palaces", "0.7"], ["/books", "0.6"], ["/guide", "0.8"]];
const leaves = OUT.en.filter((p) => /^\/(figures|parts|fortune|guide)\//.test(p)).map((p) => [p, "0.7"]);
const legal = [["/about", "0.5"], ["/contact", "0.4"], ["/privacy", "0.3"], ["/terms", "0.3"]];
for (const lang of LANG_ORDER) {
  const P = pre(lang);
  const entry = ([s, pr]) => {
    const loc = SITE + P + (s === "/" ? "/" : s);
    const alts = LANG_ORDER.map((l) => `\n    <xhtml:link rel="alternate" hreflang="${L[l].hreflang}" href="${SITE}${pre(l)}${s === "/" ? "/" : s}" />`).join("");
    return `  <url><loc>${loc}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority>${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${s === "/" ? "/" : s}" /></url>`;
  };
  writeFileSync(join(ROOT, L[lang].dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...hubs, ...leaves, ...legal].map(entry).join("\n")}
</urlset>
`);
}
console.log(LANG_ORDER.map((l) => `${l}: ${OUT[l].length} pages`).join(" · "));
