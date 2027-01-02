/* The Studio's creative editor. One document per ad (edit_doc.py writes it): layers for every picture, line, card and rule, plus
   shots and sound for films. The page passes in how to open files and how to save. Nothing here names a brand. */
(function () {
"use strict";
const $h = (tag, at, kids) => { const n = document.createElement(tag); for (const k in at || {}) { const v = at[k]; if (v == null || v === false) continue; if (k === "text") n.textContent = v; else if (k === "html") n.innerHTML = v; else if (k === "class") n.className = v; else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v); else if (k === "value") n.value = v; else n.setAttribute(k, v === true ? "" : v); } (kids || []).forEach(c => { if (c != null && c !== false) n.appendChild(typeof c === "object" ? c : document.createTextNode(String(c))); }); return n; };
const uid = p => (p || "l") + Math.random().toString(36).slice(2, 9), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100, clone = o => JSON.parse(JSON.stringify(o));
const rad = d => (d || 0) * Math.PI / 180;
const FPS = 30;
const FONTS = {   // made by fonts/more.py. key in a layer's f: [family, name in the list, lightest, heaviest, group]
  "tt": ["TikTok Sans", "TikTok Sans", 300, 900, "TikTok"],
  "ttc": ["TikTok Sans Condensed", "TikTok Sans Condensed", 300, 900, "TikTok"],
  "tte": ["TikTok Sans Expanded", "TikTok Sans Expanded", 300, 900, "TikTok"],
  "": ["Sen", "Sen", 400, 800, "Brand"],
  "ui": ["Inter", "Phone (Inter)", 100, 900, "Phone"],
  "mont": ["Montserrat", "Montserrat", 100, 900, "Clean sans"],
  "hank": ["Hanken Grotesk", "Hanken Grotesk", 100, 900, "Clean sans"],
  "inst": ["Instrument Sans", "Instrument Sans", 400, 700, "Clean sans"],
  "work": ["Work Sans", "Work Sans", 100, 900, "Clean sans"],
  "assi": ["Assistant", "Assistant", 200, 800, "Clean sans"],
  "chiv": ["Chivo", "Chivo", 100, 900, "Clean sans"],
  "arch": ["Archivo Wide", "Archivo Wide", 100, 900, "Clean sans"],
  "syne": ["Syne", "Syne", 400, 800, "Clean sans"],
  "poppins": ["Poppins", "Poppins", 300, 700, "Clean sans"],
  "dmsans": ["DM Sans", "DM Sans", 100, 1000, "Clean sans"],
  "figtree": ["Figtree", "Figtree", 300, 900, "Clean sans"],
  "outfit": ["Outfit", "Outfit", 100, 900, "Clean sans"],
  "manrope": ["Manrope", "Manrope", 200, 800, "Clean sans"],
  "plusjakartasans": ["Plus Jakarta Sans", "Plus Jakarta Sans", 200, 800, "Clean sans"],
  "bevietnampro": ["Be Vietnam Pro", "Be Vietnam Pro", 300, 700, "Clean sans"],
  "urbanist": ["Urbanist", "Urbanist", 100, 900, "Clean sans"],
  "lexend": ["Lexend", "Lexend", 100, 900, "Clean sans"],
  "sora": ["Sora", "Sora", 100, 800, "Clean sans"],
  "raleway": ["Raleway", "Raleway", 100, 900, "Clean sans"],
  "jost": ["Jost", "Jost", 100, 900, "Clean sans"],
  "josefinsans": ["Josefin Sans", "Josefin Sans", 100, 700, "Clean sans"],
  "spacegrotesk": ["Space Grotesk", "Space Grotesk", 300, 700, "Clean sans"],
  "bricolagegrotesque": ["Bricolage Grotesque", "Bricolage Grotesque", 200, 800, "Clean sans"],
  "nunito": ["Nunito", "Nunito", 200, 1000, "Soft and round"],
  "quicksand": ["Quicksand", "Quicksand", 300, 700, "Soft and round"],
  "bebasneue": ["Bebas Neue", "Bebas Neue", 400, 400, "Tall and bold"],
  "anton": ["Anton", "Anton", 400, 400, "Tall and bold"],
  "oswald": ["Oswald", "Oswald", 200, 700, "Tall and bold"],
  "leaguespartan": ["League Spartan", "League Spartan", 100, 900, "Tall and bold"],
  "barlowcondensed": ["Barlow Condensed", "Barlow Condensed", 300, 700, "Tall and bold"],
  "playfairdisplay": ["Playfair Display", "Playfair Display", 400, 900, "Serif"],
  "cormorantgaramond": ["Cormorant Garamond", "Cormorant Garamond", 300, 700, "Serif"],
  "instrumentserif": ["Instrument Serif", "Instrument Serif", 400, 400, "Serif"],
  "dmserifdisplay": ["DM Serif Display", "DM Serif Display", 400, 400, "Serif"],
  "librecaslondisplay": ["Libre Caslon Display", "Libre Caslon Display", 400, 400, "Serif"],
  "fraunces": ["Fraunces", "Fraunces", 100, 900, "Serif"],
  "lora": ["Lora", "Lora", 400, 700, "Serif"],
  "caveat": ["Caveat", "Caveat", 400, 700, "Handwritten"],
  "patrickhand": ["Patrick Hand", "Patrick Hand", 400, 400, "Handwritten"],
  "kalam": ["Kalam", "Kalam", 300, 700, "Handwritten"],
  "gochihand": ["Gochi Hand", "Gochi Hand", 400, 400, "Handwritten"],
  "shadowsintolight": ["Shadows Into Light", "Shadows Into Light", 400, 400, "Handwritten"],
  "coveredbyyourgrace": ["Covered By Your Grace", "Covered By Your Grace", 400, 400, "Handwritten"],
  "reeniebeanie": ["Reenie Beanie", "Reenie Beanie", 400, 400, "Handwritten"],
  "nothingyoucoulddo": ["Nothing You Could Do", "Nothing You Could Do", 400, 400, "Handwritten"],
  "homemadeapple": ["Homemade Apple", "Homemade Apple", 400, 400, "Handwritten"],
  "dancingscript": ["Dancing Script", "Dancing Script", 400, 700, "Handwritten"],
  "permanentmarker": ["Permanent Marker", "Permanent Marker", 400, 400, "Handwritten"],
  "courierprime": ["Courier Prime", "Courier Prime", 400, 700, "Typewriter"],
  "specialelite": ["Special Elite", "Special Elite", 400, 400, "Typewriter"],
  "mac-helveticaneue": ["Helvetica Neue", "Helvetica Neue", 300, 700, "On this Mac"],
  "mac-avenir": ["Avenir", "Avenir", 300, 900, "On this Mac"],
  "mac-avenirnext": ["Avenir Next", "Avenir Next", 400, 900, "On this Mac"],
  "mac-avenirnextcondensed": ["Avenir Next Condensed", "Avenir Next Condensed", 400, 900, "On this Mac"],
  "mac-futura": ["Futura", "Futura", 500, 700, "On this Mac"],
  "mac-gillsans": ["Gill Sans", "Gill Sans", 300, 700, "On this Mac"],
  "mac-optima": ["Optima", "Optima", 400, 900, "On this Mac"],
  "mac-dinalternate": ["DIN Alternate", "DIN Alternate", 700, 700, "On this Mac"],
  "mac-dincondensed": ["DIN Condensed", "DIN Condensed", 700, 700, "On this Mac"],
  "mac-arial": ["Arial", "Arial", 400, 700, "On this Mac"],
  "mac-arialnarrow": ["Arial Narrow", "Arial Narrow", 400, 700, "On this Mac"],
  "mac-arialblack": ["Arial Black", "Arial Black", 900, 900, "On this Mac"],
  "mac-arialroundedmtbold": ["Arial Rounded MT Bold", "Arial Rounded MT Bold", 400, 400, "On this Mac"],
  "mac-impact": ["Impact", "Impact", 400, 400, "On this Mac"],
  "mac-trebuchetms": ["Trebuchet MS", "Trebuchet MS", 400, 700, "On this Mac"],
  "mac-verdana": ["Verdana", "Verdana", 400, 700, "On this Mac"],
  "mac-galvji": ["Galvji", "Galvji", 400, 700, "On this Mac"],
  "mac-skia": ["Skia", "Skia", 400, 400, "On this Mac"],
  "mac-ptsans": ["PT Sans", "PT Sans", 400, 700, "On this Mac"],
  "mac-phosphate": ["Phosphate", "Phosphate", 400, 400, "On this Mac"],
  "mac-copperplate": ["Copperplate", "Copperplate", 300, 700, "On this Mac"],
  "mac-didot": ["Didot", "Didot", 400, 700, "On this Mac"],
  "mac-bodoni72": ["Bodoni 72", "Bodoni 72", 400, 700, "On this Mac"],
  "mac-baskerville": ["Baskerville", "Baskerville", 400, 700, "On this Mac"],
  "mac-bigcaslon": ["Big Caslon", "Big Caslon", 500, 500, "On this Mac"],
  "mac-cochin": ["Cochin", "Cochin", 400, 700, "On this Mac"],
  "mac-hoeflertext": ["Hoefler Text", "Hoefler Text", 400, 900, "On this Mac"],
  "mac-palatino": ["Palatino", "Palatino", 400, 700, "On this Mac"],
  "mac-charter": ["Charter", "Charter", 400, 900, "On this Mac"],
  "mac-georgia": ["Georgia", "Georgia", 400, 700, "On this Mac"],
  "mac-timesnewroman": ["Times New Roman", "Times New Roman", 400, 700, "On this Mac"],
  "mac-rockwell": ["Rockwell", "Rockwell", 400, 700, "On this Mac"],
  "mac-americantypewriter": ["American Typewriter", "American Typewriter", 300, 700, "On this Mac"],
  "mac-couriernew": ["Courier New", "Courier New", 400, 700, "On this Mac"],
  "mac-menlo": ["Menlo", "Menlo", 400, 700, "On this Mac"],
  "mac-noteworthy": ["Noteworthy", "Noteworthy", 300, 700, "On this Mac"],
  "mac-bradleyhand": ["Bradley Hand", "Bradley Hand", 700, 700, "On this Mac"],
  "mac-markerfelt": ["Marker Felt", "Marker Felt", 400, 700, "On this Mac"],
  "mac-chalkboardse": ["Chalkboard SE", "Chalkboard SE", 300, 700, "On this Mac"],
  "mac-chalkduster": ["Chalkduster", "Chalkduster", 400, 400, "On this Mac"],
  "mac-signpainter": ["SignPainter", "SignPainter", 400, 400, "On this Mac"],
  "mac-snellroundhand": ["Snell Roundhand", "Snell Roundhand", 400, 900, "On this Mac"],
  "mac-savoyelet": ["Savoye LET", "Savoye LET", 400, 400, "On this Mac"],
  "mac-brushscriptmt": ["Brush Script MT", "Brush Script MT", 400, 400, "On this Mac"],
  "mac-applechancery": ["Apple Chancery", "Apple Chancery", 400, 400, "On this Mac"],
  "mac-zapfino": ["Zapfino", "Zapfino", 400, 400, "On this Mac"],
  "mac-comicsansms": ["Comic Sans MS", "Comic Sans MS", 400, 700, "On this Mac"],
  "mac-papyrus": ["Papyrus", "Papyrus", 400, 400, "On this Mac"] };
const WEIGHT = { 300: "Light", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold", 800: "Extra bold", 900: "Black" }, famOf = f => '"' + (FONTS[f || ""] || FONTS[""])[0] + '"';
/* A font of macOS exists only on a Mac: measured once, hidden where it is missing. */
const HAVE = {}, have = k => { if (FONTS[k][4] !== "On this Mac") return true; if (HAVE[k] == null) { const c = document.createElement("canvas").getContext("2d"), m = f => { c.font = "40px " + f; return c.measureText("Winter skin 10% Qagy").width; }; HAVE[k] = ["monospace", "serif"].some(b => m('"' + FONTS[k][0] + '",' + b) !== m(b)); } return HAVE[k]; };
const loadFont = (f, w) => document.fonts.load((w || 400) + " 40px " + famOf(f), "Aa“”").catch(() => 0);
const INKS = ["#33241D", "#FFF8E8", "#FFFFFF", "#F4EADA", "#EAD9C3", "#D9C4A5", "#F3CF8E", "#B7743A", "#8A5A3C", "#6D6A58", "#23361F", "#1E3A2D"];
const IC = {
  undo: "M9 4L4 9l5 5M4 9h10a5 5 0 0 1 0 11h-3", redo: "M15 4l5 5-5 5M20 9H10a5 5 0 0 0 0 11h3", text: "M5 6V4h14v2M12 4v16M9 20h6", pic: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9h.01", shape: "M4 4h10v10H4zM15 10a5 5 0 1 1-5 5", layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5", words: "M4 6h16M4 11h16M4 16h10", film: "M4 5h16v14H4zM8 5v14M16 5v14M4 12h16",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6", off: "M4 4l16 16M10 6c.7-.2 1.300-.2 2-.2 6 0 10 6.200 10 6.200s-1 1.700-3 3.400M6 8c-2.500 1.700-4 4-4 4s4 7 10 7c1.500 0 2.800-.400 4-1", lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3", open: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 6.800-1.200", up: "M12 19V5M6 11l6-6 6 6", down: "M12 5v14M6 13l6 6 6-6", copy: "M8 8h12v12H8zM16 8V4H4v12h4", bin: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",
  al: "M4 4v16M8 7h11v4H8zM8 14h7v4H8z", ac: "M12 4v16M6 7h12v4H6zM8 14h8v4H8z", ar: "M20 4v16M5 7h11v4H5zM9 14h7v4H9z", at: "M4 4h16M7 8h4v11H7zM14 8h4v7h-4z", am: "M4 12h16M7 6h4v12H7zM14 8h4v8h-4z", ab: "M4 20h16M7 5h4v11H7zM14 9h4v7h-4z", tl: "M4 6h16M4 11h10M4 16h13", tc: "M4 6h16M7 11h10M6 16h12", tr: "M4 6h16M10 11h10M7 16h13",
  play: "M7 4l13 8-13 8z", pause: "M7 4v16M17 4v16", cut: "M12 3v18M4 8h4M4 16h4M16 8h4M16 16h4", plus: "M12 5v14M5 12h14", x: "M6 6l12 12M18 6L6 18", check: "M5 12l5 5 9-10", crop: "M6 2v16h16M2 6h16v16", flip: "M12 3v18M9 7L3 17h6zM15 7l6 10h-6z", swap: "M4 8h14l-4-4M20 16H6l4 4", sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2", sound: "M4 9v6h4l5 5V4L8 9zM17 8a6 6 0 0 1 0 8" };
const ico = n => $h("span", { class: "ei", html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>' });

/* ---------- words: only bold, italic, underline, colour and line breaks survive, wherever the text came from ---------- */
function clean(html) {
  const src = new DOMParser().parseFromString("<body>" + (html || "") + "</body>", "text/html").body;
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const walk = (n, top) => [...n.childNodes].map((c, i) => {
    if (c.nodeType === 3) return esc(c.nodeValue.replace(/[\n\t]+/g, " "));
    if (c.nodeType !== 1) return "";
    const t = c.tagName; if (t === "BR") return "<br>"; if (/^(SCRIPT|STYLE|TEMPLATE|IFRAME|OBJECT)$/.test(t)) return "";
    let x = walk(c); const st = c.style || {}, w = st.fontWeight;
    if ((t === "B" || t === "STRONG" || w === "bold" || +w >= 600) && x) x = "<b>" + x + "</b>";
    if ((t === "I" || t === "EM" || st.fontStyle === "italic") && x) x = "<i>" + x + "</i>";
    if ((t === "U" || /underline/.test(st.textDecoration + (st.textDecorationLine || ""))) && x) x = "<u>" + x + "</u>";
    const col = t === "FONT" ? c.getAttribute("color") : st.color; if (col && /^(#[0-9a-f]{3,8}|rgba?\([\d., ]+\))$/i.test(col) && x) x = '<span style="color:' + col + '">' + x + "</span>";
    if (/^(DIV|P)$/.test(t) && i > 0) x = "<br>" + x.replace(/^<br>$/, "");
    return x;
  }).join("");
  return walk(src).replace(/\u00a0/g, " ");
}
const plain = html => { const d = new DOMParser().parseFromString((html || "").replace(/<br>/g, " "), "text/html").body; return d.textContent.replace(/\s+/g, " ").trim(); };

/* ---------- files: library pictures and clips, a film's own shots, and what the user uploads (kept on this computer) ---------- */
let api = null, lib = null, idb = null;
const urls = {}, imgs = {};
function db() { return idb || (idb = new Promise((ok, no) => { const q = indexedDB.open("studio-editor", 1); q.onupgradeneeded = () => q.result.createObjectStore("files"); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); })); }
const dbPut = (k, v) => db().then(d => new Promise((ok, no) => { const t = d.transaction("files", "readwrite"); t.objectStore("files").put(v, k); t.oncomplete = ok; t.onerror = () => no(t.error); }));
const dbGet = k => db().then(d => new Promise((ok, no) => { const q = d.transaction("files").objectStore("files").get(k); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }));
const need = a => { api = a; if (!document.getElementById("ed-css")) document.head.appendChild($h("style", { id: "ed-css", text: CSS_TXT }));   // the sheet draws edited ads without ever opening the editor
  return lib ? Promise.resolve(lib) : a.lib().then(x => (lib = x)); };
function again(src, k, own, doc) { if (own) return api.file("data/studio/" + doc.date + "/" + k, src === "film" ? "audio/mp4" : "video/mp4"); const ph = lib.photos.find(x => x.id === src), c = ph || lib.clips.find(x => x.id === src); return api.file("data/lib/" + c.f, ph ? "image/jpeg" : "video/mp4"); }   // a dropped connection: once more
const isUp = s => /^up:/.test(s || "");
function urlOf(src, doc) {
  const own = /^(seg:|film$)/.test(src), k = own ? doc.files[src] : src; if (urls[k]) return urls[k];
  let p;
  if (isUp(src)) p = dbGet(src).then(f => { if (!f) throw new Error("gone"); return URL.createObjectURL(f); });
  else if (own) p = api.file("data/studio/" + doc.date + "/" + k, src === "film" ? "audio/mp4" : "video/mp4");
  else { const ph = lib.photos.find(x => x.id === src), c = ph || lib.clips.find(x => x.id === src); p = c ? api.file("data/lib/" + c.f, ph ? "image/jpeg" : "video/mp4") : Promise.reject(new Error("gone")); }
  if (!isUp(src)) p = p.catch(e => { if (e.message === "gone") throw e; return new Promise(ok => setTimeout(ok, 900)).then(() => again(src, k, own, doc)); });
  urls[k] = p; p.catch(() => { delete urls[k]; }); return p;
}
function img(src, doc) { return imgs[src] || (imgs[src] = urlOf(src, doc).then(u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("picture")); i.src = u; }))).catch(e => { delete imgs[src]; throw e; }); }

/* ---------- light and colour: one matrix, used by the page (SVG filter) and by the export (pixels), so both look the same ---------- */
function matrix(L) {
  const b = 1 + (L.br || 0) / 100, c = 1 + (L.ct || 0) / 100, s = 1 + (L.sa || 0) / 100, w = (L.wm || 0) / 100, o = (1 - c) / 2;
  const lr = .213, lg = .715, lb = .072, m = [[lr + (1 - lr) * s, lg - lg * s, lb - lb * s], [lr - lr * s, lg + (1 - lg) * s, lb - lb * s], [lr - lr * s, lg - lg * s, lb + (1 - lb) * s]];
  const g = [1 + .18 * w, 1 + .02 * w, 1 - .22 * w]; return m.map((r, i) => r.map(v => v * b * c * g[i]).concat([0, o]));
}
const toned = L => !!(L.br || L.ct || L.sa || L.wm);
function tone(cv, L) {
  const x = cv.getContext("2d", { willReadFrequently: true }), d = x.getImageData(0, 0, cv.width, cv.height), p = d.data, m = matrix(L).map(r => [r[0], r[1], r[2], r[4] * 255]), [a, b, c] = m;
  for (let i = 0; i < p.length; i += 4) { const R = p[i], G = p[i + 1], B = p[i + 2]; p[i] = a[0] * R + a[1] * G + a[2] * B + a[3]; p[i + 1] = b[0] * R + b[1] * G + b[2] * B + b[3]; p[i + 2] = c[0] * R + c[1] * G + c[2] * B + c[3]; }
  x.putImageData(d, 0, 0);
}
let svgF = null;
function filterFor(L) {
  if (!toned(L)) return "";
  if (!svgF) { svgF = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svgF.setAttribute("style", "position:absolute;width:0;height:0"); document.body.appendChild(svgF); }
  const id = "tn-" + L.id; let f = svgF.querySelector("#" + CSS.escape(id));
  if (!f) { f = document.createElementNS(svgF.namespaceURI, "filter"); f.id = id; f.setAttribute("color-interpolation-filters", "sRGB"); f.appendChild(document.createElementNS(svgF.namespaceURI, "feColorMatrix")); svgF.appendChild(f); }
  f.firstChild.setAttribute("values", matrix(L).map(r => r.map(v => v.toFixed(4)).join(" ")).join(" ") + " 0 0 0 1 0"); return "url(#" + id + ")";
}

/* The Instagram story text background: one shape that hugs every line, round outside and inside corners. Shared by make.py and editor.js (keep both the same). */
function hugPath(span, base, pad, r, k) {
  k = k || 1;
  const L = []; for (const q of span.getClientRects()) { if (q.width < 1) continue; const l0 = (q.left - base.left) / k, r0 = (q.right - base.left) / k, cy = (q.top + q.height / 2 - base.top) / k, m = L.find(l => Math.abs(l.cy - cy) < q.height / k * .4); if (m) { m.l = Math.min(m.l, l0); m.r = Math.max(m.r, r0); } else L.push({ cy: cy, l: l0, r: r0 }); }
  if (!L.length) return ""; L.sort((a, b) => a.cy - b.cy);
  const lh = parseFloat(getComputedStyle(span).lineHeight) || 40, out = []; L.forEach(l => { l.l -= pad; l.r += pad; });
  for (let k = 0; k < 3; k++) for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i]; if (Math.abs(a.r - b.r) < 2 * r) a.r = b.r = Math.max(a.r, b.r); if (Math.abs(a.l - b.l) < 2 * r) a.l = b.l = Math.min(a.l, b.l); }
  const y = i => i === 0 ? L[0].cy - lh / 2 - pad * .28 : i === L.length ? L[i - 1].cy + lh / 2 + pad * .28 : L[i - 1].r > L[i].r ? L[i - 1].cy + lh / 2 + pad * .28 : L[i].cy - lh / 2 - pad * .28, P = [];
  const yl = i => i === 0 || i === L.length ? y(i) : L[i - 1].l < L[i].l ? L[i - 1].cy + lh / 2 + pad * .28 : L[i].cy - lh / 2 - pad * .28;
  L.forEach((l, i) => { P.push([l.r, y(i)], [l.r, y(i + 1)]); }); for (let i = L.length - 1; i >= 0; i--) P.push([L[i].l, yl(i + 1)], [L[i].l, yl(i)]);
  const Q = P.filter((p, i) => { const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length]; return !((Math.abs(a[0] - p[0]) < .5 && Math.abs(b[0] - p[0]) < .5) || (Math.abs(a[1] - p[1]) < .5 && Math.abs(b[1] - p[1]) < .5) || (Math.abs(a[0] - p[0]) < .5 && Math.abs(a[1] - p[1]) < .5)); });
  Q.forEach((p, i) => { const a = Q[(i + Q.length - 1) % Q.length], b = Q[(i + 1) % Q.length], da = Math.hypot(a[0] - p[0], a[1] - p[1]), db = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(r, da / 2, db / 2), s = [p[0] + (a[0] - p[0]) / da * k, p[1] + (a[1] - p[1]) / da * k], e = [p[0] + (b[0] - p[0]) / db * k, p[1] + (b[1] - p[1]) / db * k], z = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]) > 0 ? 1 : 0; out.push((i ? "L" : "M") + s[0].toFixed(1) + " " + s[1].toFixed(1) + "A" + k.toFixed(1) + " " + k.toFixed(1) + " 0 0 " + z + " " + e[0].toFixed(1) + " " + e[1].toFixed(1)); });
  return out.join("") + "Z";
}
function hugDraw(n, color, size) {
  const span = n.querySelector("span"), old = n.querySelector("svg.hug"); if (old) old.remove(); if (!color || !span) return;
  const k = n.offsetWidth ? n.getBoundingClientRect().width / n.offsetWidth : 1, b = n.getBoundingClientRect(), s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  s.setAttribute("class", "hug"); s.setAttribute("style", "position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;z-index:-1;pointer-events:none"); p.setAttribute("fill", color); p.setAttribute("d", hugPath(span, b, size * .37, size * .24, k)); s.appendChild(p); n.insertBefore(s, n.firstChild);
}

/* ---------- one layer as a page element (used on the stage, and off screen to measure text for the export) ---------- */
const bgOf = L => L.fill2 ? "linear-gradient(" + (L.ang == null ? 180 : L.ang) + "deg," + L.fill + "," + L.fill2 + ")" : L.fill || "transparent";
const shText = k => "0 0 34px rgba(24,14,8," + .6 * k + "),0 2px 10px rgba(24,14,8," + .4 * k + ")", shBox = k => "0 18px 50px rgba(0,0,0," + .35 * k + ")";
function style(n, L, H) {
  const s = n.style, k = (L.sh || 0) / 100; s.left = L.x + "px"; s.top = L.y + "px"; s.width = L.w + "px"; s.transform = L.r ? "rotate(" + L.r + "deg)" : ""; s.opacity = L.o == null ? 1 : L.o;
  s.borderRadius = L.round ? "50%" : L.rad4 ? L.rad4.join("px ") + "px" : (L.rad || 0) + "px"; s.border = L.bw ? L.bw + "px " + (L.dash ? "dashed " : "solid ") + (L.bc || "#33241D") : "none";
  if (L.k === "text") {
    s.height = "auto"; s.fontSize = L.s + "px"; s.fontFamily = famOf(L.f) + ',"Helvetica Neue",Arial,sans-serif'; s.webkitTextStroke = L.st ? L.st + "px " + (L.sc || "#000") : ""; s.paintOrder = L.st ? "stroke fill" : ""; s.fontWeight = L.b || 400; s.fontStyle = L.it ? "italic" : ""; s.textAlign = L.al || "left"; s.lineHeight = L.lh; s.letterSpacing = L.ls + "em"; s.color = L.c; s.background = L.fill || ""; s.padding = (L.py || 0) + "px " + (L.px || 0) + "px";
    s.boxShadow = L.fill && k ? shBox(k) : ""; s.textShadow = !L.fill && !L.hl && k ? shText(k) : "";
    const t = n.querySelector("span"); t.className = L.hl ? "ed-hl" : ""; t.style.background = L.hl || "";
    const v = clean(L.html); if (n._html !== v && !t.isContentEditable) { t.innerHTML = v; n._html = v; }
    t.style.position = L.hug ? "relative" : ""; if (L.hug || n.querySelector("svg.hug")) { const go = () => hugDraw(n, L.hug, L.s); go(); requestAnimationFrame(go); document.fonts.ready.then(go); }
  } else {
    s.height = L.h + "px"; s.boxShadow = k ? shBox(k) : "";
    if (L.k === "box") s.background = L.nofill ? "transparent" : bgOf(L);
    if (L.k === "pic") { const i = n.firstChild; i.style.width = L.iw + "px"; i.style.left = L.ix + "px"; i.style.top = L.iy + "px"; n.firstChild.style.filter = filterFor(L); i.style.transform = L.flip ? "scaleX(-1)" : ""; if (n._src !== L.src) { n._src = L.src; n.classList.remove("miss"); urlOf(L.src, H).then(u => { if (n._src === L.src) i.src = u; }, () => { n.classList.add("miss"); if (E && E.bU) marks(); }); } }
  }
}
function node(L, doc) { const n = $h("div", { class: "ly ly-" + L.k, "data-id": L.id }); n.appendChild(L.k === "pic" ? $h("img", { alt: "", draggable: "false" }) : $h(L.k === "text" ? "span" : "i")); style(n, L, doc); return n; }

/* ---------- drawing for the export: same boxes, and every letter where the page put it ---------- */
function rr(x, X, Y, W, H, R, round) { x.beginPath(); if (round) x.ellipse(X + W / 2, Y + H / 2, Math.abs(W / 2), Math.abs(H / 2), 0, 0, 7); else { const r = Array.isArray(R) ? R : Math.min(R || 0, W / 2, H / 2); if (x.roundRect) x.roundRect(X, Y, W, H, r); else x.rect(X, Y, W, H); } }
function paintFill(x, L, W, H) {
  if (!L.fill2) return L.fill; const a = rad(L.ang == null ? 180 : L.ang), len = Math.abs(W * Math.sin(a)) + Math.abs(H * Math.cos(a)), dx = Math.sin(a) * len / 2, dy = -Math.cos(a) * len / 2, cx = L.x + W / 2, cy = L.y + H / 2;
  const g = x.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy); g.addColorStop(0, L.fill); g.addColorStop(1, L.fill2); return g;
}
function border(x, L, H) { if (!L.bw) return; x.save(); x.strokeStyle = L.bc || "#33241D"; x.lineWidth = L.bw; if (L.dash) x.setLineDash([L.bw * 3, L.bw * 2]); rr(x, L.x + L.bw / 2, L.y + L.bw / 2, L.w - L.bw, H - L.bw, Math.max(0, (L.rad || 0) - L.bw / 2), L.round); x.stroke(); x.restore(); }
let host = null;
async function drawLayer(L, doc) {
  const cv = document.createElement("canvas"); cv.width = doc.w; cv.height = doc.h; const x = cv.getContext("2d"); let H = L.h, n = null, base = null;
  if (L.k === "text") { if (!host) { host = $h("div", { class: "ed-host" }); document.body.appendChild(host); } n = node({ ...L, r: 0, o: 1 }, doc); host.appendChild(n); base = host.getBoundingClientRect(); H = n.getBoundingClientRect().height; }
  const cx = L.x + L.w / 2, cy = L.y + H / 2; if (L.r) { x.translate(cx, cy); x.rotate(rad(L.r)); x.translate(-cx, -cy); }
  if (L.k === "box") { if (!L.nofill) { x.fillStyle = paintFill(x, L, L.w, H); rr(x, L.x, L.y, L.w, H, L.rad4 || L.rad, L.round); x.fill(); } border(x, L, H); }
  if (L.k === "pic") {
    const i = await img(L.src, doc), ih = L.iw * i.naturalHeight / i.naturalWidth; let s = i;
    if (toned(L)) { s = document.createElement("canvas"); const q = Math.min(1, 2 * L.iw / i.naturalWidth); s.width = Math.max(1, Math.round(i.naturalWidth * q)); s.height = Math.max(1, Math.round(i.naturalHeight * q)); s.getContext("2d").drawImage(i, 0, 0, s.width, s.height); tone(s, L); }
    x.save(); rr(x, L.x, L.y, L.w, H, L.rad, L.round); x.clip(); x.imageSmoothingQuality = "high"; const X = L.x + (L.bw || 0) + L.ix, Y = L.y + (L.bw || 0) + L.iy;
    if (L.flip) { x.translate(2 * X + L.iw, 0); x.scale(-1, 1); } x.drawImage(s, X, Y, L.iw, ih); x.restore(); border(x, L, H);
  }
  if (L.k === "text") {
    if (L.fill) { x.fillStyle = L.fill; rr(x, L.x, L.y, L.w, H, L.rad); x.fill(); } border(x, L, H);
    const span = n.querySelector("span"); if (L.hug) { x.fillStyle = L.hug; x.save(); x.fill(new Path2D(hugPath(span, base, L.s * .37, L.s * .24, 1))); x.restore(); } if (L.hl) { x.fillStyle = L.hl; for (const q of span.getClientRects()) { rr(x, q.left - base.left, q.top - base.top, q.width, q.height, 14); x.fill(); } }
    const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter("en", { granularity: "grapheme" }) : null, tw = document.createTreeWalker(span, NodeFilter.SHOW_TEXT), rg = document.createRange(); let t; x.textBaseline = "alphabetic";
    while ((t = tw.nextNode())) {
      const cs = getComputedStyle(t.parentElement); x.font = (cs.fontStyle === "italic" ? "italic " : "") + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily; x.fillStyle = cs.color; const asc = x.measureText("Hg").fontBoundingBoxAscent, under = !!t.parentElement.closest("u"), fs = parseFloat(cs.fontSize);
      const gs = seg ? [...seg.segment(t.nodeValue)].map(g => [g.index, g.segment]) : [...t.nodeValue].reduce((a, c) => { a.push([a.p || 0, c]); a.p = (a.p || 0) + c.length; return a; }, []);
      for (const pass of L.st ? [1, 0] : [0]) for (const [at, ch] of gs) { rg.setStart(t, at); rg.setEnd(t, at + ch.length); const q = rg.getClientRects(), b = q[q.length - 1]; if (!b || !b.width) continue; const X = b.left - base.left, Y = b.top - base.top + asc; if (ch.trim()) { if (pass) { x.lineWidth = L.st; x.lineJoin = "round"; x.strokeStyle = L.sc || "#000"; x.strokeText(ch, X, Y); } else x.fillText(ch, X, Y); } if (under) x.fillRect(X, Y + fs * .1, b.width + .5, Math.max(1, fs * .06)); }
    }
    n.remove();
  }
  return cv;
}
function stamp(x, cv, L, al) {
  const k = (L.sh || 0) / 100; x.save(); x.globalAlpha = (L.o == null ? 1 : L.o) * (al == null ? 1 : al);
  if (k && !(L.k === "text" && (L.hl || L.hug))) { const sh = L.k === "text" && !L.fill ? [[34, 0, .6], [10, 2, .4]] : [[50, 18, .35]]; sh.forEach(q => { x.shadowColor = "rgba(" + (sh.length > 1 ? "24,14,8," : "0,0,0,") + q[2] * k + ")"; x.shadowBlur = q[0]; x.shadowOffsetY = q[1]; x.drawImage(cv, 0, 0); }); }
  else x.drawImage(cv, 0, 0); x.restore();
}
const fonts = doc => { const u = {}; ((doc && doc.layers) || []).forEach(L => { if (L.k === "text") { u[(L.f || "") + "|400"] = u[(L.f || "") + "|700"] = u[(L.f || "") + "|" + (L.b || 400)] = 1; } }); return Promise.all(Object.keys(u).map(k => { const a = k.split("|"); return loadFont(a[0], a[1]); })); };
const on = (L, t) => !L.hide && (L.from == null || (t >= L.from - 1e-6 && t < L.to - 1e-6));
/* How a layer comes in: 0.35 s fade, or fade and rise */
function entry(L, t) { if (!L.an || L.from == null) return [1, 0]; const k = clamp((t - L.from) / .35, 0, 1), e = 1 - Math.pow(1 - k, 3); return [e, L.an === "rise" ? (1 - e) * 40 : 0]; }
const slow = (L, t) => L.kb ? 1 + .04 * clamp((t - L.from) / Math.max(.1, L.to - L.from), 0, 1) : 1;

async function still(doc, a, t) {
  await need(a); await fonts(doc); const cv = document.createElement("canvas"); cv.width = doc.w; cv.height = doc.h; const x = cv.getContext("2d"); x.fillStyle = doc.bg; x.fillRect(0, 0, doc.w, doc.h); t = t || 0;
  if (doc.shots) { const at = shotAt(doc, t); if (at) { const v = await openVid(at.s, doc); await seek(v, at.s.in + at.t * (at.s.sp || 1)); drawShot(x, v, at.s, doc); } }
  for (const L of doc.layers) if (on(L, t)) stamp(x, await drawLayer(L, doc), L); return cv;
}
const blobOf = (cv, type, q) => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error("export")), type, q));
async function thumbOf(doc, a) { const cv = await still(doc, a, doc.shots ? Math.min(.8, doc.dur / 2) : 0), s = document.createElement("canvas"), k = 360 / doc.w; s.width = 360; s.height = Math.round(doc.h * k); const x = s.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(cv, 0, 0, s.width, s.height); let q = .76, u; do { u = s.toDataURL("image/jpeg", q); q -= .1; } while (u.length > 27000 && q > .25); return u; }

/* ---------- film helpers ---------- */
function shotAt(doc, t) { let a = 0; for (const s of doc.shots || []) { if (t < a + s.d - 1e-6) return { s, t: Math.max(0, t - a), a }; a += s.d; } return null; }
const shotsEnd = doc => r2((doc.shots || []).reduce((n, s) => n + s.d, 0));
function openVid(s, doc) { return urlOf(s.src, doc).then(u => new Promise((ok, no) => { const v = $h("video", { muted: true, playsinline: true, preload: "auto" }); v.muted = true; v.onloadeddata = () => ok(v); v.onerror = () => no(new Error("clip")); v.src = u; v.load(); })); }
function seek(v, t) { t = clamp(t, 0, Math.max(0, v.duration - .02)); return new Promise(ok => { if (Math.abs(v.currentTime - t) < 1e-4 && v.readyState >= 2) return ok(); let done = false; const f = () => { if (!done) { done = true; v.removeEventListener("seeked", f); ok(); } }; v.addEventListener("seeked", f); setTimeout(f, 3000); v.currentTime = t; }); }
function place(s, vw, vh, W, H) { const k = Math.max(W / vw, H / vh) * (s.z || 1), w = vw * k, h = vh * k; return [(W - w) * (s.px == null ? 50 : s.px) / 100, (H - h) * (s.py == null ? 50 : s.py) / 100, w, h]; }
let toneCv = null;
function drawShot(x, v, s, doc) {
  const [X, Y, w, h] = place(s, v.videoWidth, v.videoHeight, doc.w, doc.h); let src = v; x.save(); x.imageSmoothingQuality = "high";
  if (toned(s)) { toneCv = toneCv || document.createElement("canvas"); toneCv.width = v.videoWidth; toneCv.height = v.videoHeight; toneCv.getContext("2d", { willReadFrequently: true }).drawImage(v, 0, 0); tone(toneCv, s); src = toneCv; }
  if (s.flip) { x.translate(2 * X + w, 0); x.scale(-1, 1); } x.drawImage(src, X, Y, w, h); x.restore();
}

/* ---------- MP4 writer: one H.264 track, one AAC track ---------- */
function mp4(V, A, W, H, durS) {
  const te = new TextEncoder(), u8 = a => new Uint8Array(a), u32 = n => [n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255], u16 = n => [n >> 8 & 255, n & 255];
  const cat = ps => { const n = ps.reduce((s, p) => s + p.length, 0), o = u8(n); let i = 0; for (const p of ps) { o.set(p, i); i += p.length; } return o; };
  const bx = (t, ...ps) => { const b = cat(ps.map(p => p instanceof Uint8Array ? p : u8(p))); return cat([u8(u32(b.length + 8)), te.encode(t), b]); };
  const full = (t, v, f, ...ps) => bx(t, [v, f >> 16 & 255, f >> 8 & 255, f & 255], ...ps), z = n => new Array(n).fill(0), mtx = [].concat(u32(65536), z(12), u32(65536), z(12), u32(1073741824)), TS = 1000;
  const runs = l => { const o = []; for (const v of l) { const e = o[o.length - 1]; if (e && e[1] === v) e[0]++; else o.push([1, v]); } return o; };
  const ftyp = bx("ftyp", te.encode("isom"), u32(512), te.encode("isomiso2avc1mp41")); const all = [];                      // chunks of about half a second, picture then sound
  const chunk = (tr, per) => { tr.ch = []; for (let i = 0; i < tr.s.length; i += per) tr.ch.push({ tr, at: i, n: Math.min(per, tr.s.length - i), t: i * tr.step / tr.ts }); all.push(...tr.ch); };
  V.ts = FPS * 512; V.step = 512; chunk(V, 15); const tracks = [V]; if (A) { A.ts = A.rate; A.step = 1024; chunk(A, 23); tracks.push(A); } all.sort((a, b) => a.t - b.t || (a.tr === V ? -1 : 1));
  const build = off => {
    let p = off; for (const c of all) { c.off = p; for (let i = c.at; i < c.at + c.n; i++) p += c.tr.s[i].d.length; }
    const trak = (tr, id) => {
      const vid = tr === V, md = tr.s.length * tr.step, dur = Math.round(Math.min(durS, md / tr.ts) * TS), n = tr.s.length;
      const entryBox = vid ? bx("avc1", z(6), u16(1), z(16), u16(W), u16(H), u32(4718592), u32(4718592), z(4), u16(1), z(32), u16(24), [255, 255], bx("avcC", tr.desc), bx("colr", te.encode("nclx"), u16(1), u16(1), u16(1), [0]))
        : bx("mp4a", z(6), u16(1), z(8), u16(2), u16(16), z(4), u16(tr.ts), z(2), full("esds", 0, 0, (() => { const a = [...tr.desc], dsi = [5, a.length, ...a], dc = [4, 13 + dsi.length, 0x40, 0x15, 0, 0, 0, ...u32(192000), ...u32(160000), ...dsi]; return [3, 3 + dc.length + 3, ...u16(id), 0, ...dc, 6, 1, 2]; })()));
      const pts = tr.s.map(s => s.t), sorted = [...pts].sort((a, b) => a - b), ct = vid ? pts.map((v, i) => Math.round((v - sorted[i]) / 1e6 * tr.ts)) : [], low = Math.min(0, ...ct), keys = tr.s.map((s, i) => s.key ? i + 1 : 0).filter(Boolean);
      const cr = []; tr.ch.forEach((c, i) => { const e = cr[cr.length - 1]; if (!e || e[1] !== c.n) cr.push([i + 1, c.n, 1]); });
      return bx("trak", full("tkhd", 0, 3, z(8), u32(id), z(4), u32(dur), z(8), z(4), vid ? [0, 0] : [1, 0], z(2), mtx, u32(vid ? W * 65536 : 0), u32(vid ? H * 65536 : 0)),
        bx("edts", full("elst", 0, 0, u32(1), u32(dur), u32(vid ? 0 : tr.skip || 0), [0, 1, 0, 0])),
        bx("mdia", full("mdhd", 0, 0, z(8), u32(tr.ts), u32(md), u16(21956), z(2)), full("hdlr", 0, 0, z(4), te.encode(vid ? "vide" : "soun"), z(12), te.encode(vid ? "Video" : "Sound"), [0]),
          bx("minf", vid ? full("vmhd", 0, 1, z(8)) : full("smhd", 0, 0, z(4)), bx("dinf", full("dref", 0, 0, u32(1), full("url ", 0, 1))),
            bx("stbl", full("stsd", 0, 0, u32(1), entryBox), full("stts", 0, 0, u32(1), u32(n), u32(tr.step)), ...(ct.some(v => v) ? [full("ctts", 0, 0, u32(runs(ct).length), ...runs(ct).map(r => [...u32(r[0]), ...u32(r[1] - low)]))] : []), ...(vid ? [full("stss", 0, 0, u32(keys.length), ...keys.map(u32))] : []),
              full("stsc", 0, 0, u32(cr.length), ...cr.map(e => [...u32(e[0]), ...u32(e[1]), ...u32(e[2])])), full("stsz", 0, 0, u32(0), u32(n), ...tr.s.map(s => u32(s.d.length))), full("stco", 0, 0, u32(tr.ch.length), ...tr.ch.map(c => u32(c.off)))))));
    };
    return bx("moov", full("mvhd", 0, 0, z(8), u32(TS), u32(Math.round(durS * TS)), u32(65536), [1, 0], z(10), mtx, z(24), u32(tracks.length + 1)), ...tracks.map((t, i) => trak(t, i + 1)));
  };
  const size = build(0).length, moov = build(ftyp.length + size + 8), data = []; let n = 0; for (const c of all) for (let i = c.at; i < c.at + c.n; i++) { data.push(c.tr.s[i].d); n += c.tr.s[i].d.length; }
  return new Blob([ftyp, moov, u8(u32(n + 8)), te.encode("mdat"), ...data], { type: "video/mp4" });
}
const canFilm = () => !!(window.VideoEncoder && window.AudioEncoder && window.OfflineAudioContext);
async function sound(doc) {                                          // the film's music bed, cut to length with its fade
  const a = doc.audio || {}; if (!a.src || !a.vol) return null; const raw = await urlOf(a.src, doc).then(u => fetch(u)).then(r => r.arrayBuffer()), off = new OfflineAudioContext(2, Math.ceil(doc.dur * 48000), 48000); let buf;
  try { buf = await off.decodeAudioData(raw); } catch (e) { return null; }
  const s = off.createBufferSource(), g = off.createGain(); s.buffer = buf; s.connect(g); g.connect(off.destination); g.gain.setValueAtTime(a.vol, 0); if (a.fade) { g.gain.setValueAtTime(a.vol, Math.max(0, doc.dur - a.fade)); g.gain.linearRampToValueAtTime(0, doc.dur); } s.start(0, Math.min(a.st || 0, Math.max(0, buf.duration - .1))); return off.startRendering();
}
async function film(doc, a, prog, stop) {
  if (!canFilm()) throw new Error("Films can only be exported in Chrome, Arc or Edge.");
  await need(a); await fonts(doc); const W = doc.w, H = doc.h, N = Math.round(doc.dur * FPS), cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const vids = new Map(); for (const s of doc.shots) vids.set(s.id, await openVid(s, doc)); const art = new Map(); for (const L of doc.layers) if (!L.hide) art.set(L.id, await drawLayer(L, doc));
  const V = { s: [] }, base = { codec: "avc1.640028", width: W, height: H, bitrate: 12e6, framerate: FPS, avc: { format: "avc" } }, cfg = (await VideoEncoder.isConfigSupported(base)).supported ? base : { ...base, codec: "avc1.4d0028" }; let err = null;
  const ve = new VideoEncoder({ output: (c, m) => { const d = new Uint8Array(c.byteLength); c.copyTo(d); V.s.push({ d, t: c.timestamp, key: c.type === "key" }); if (m && m.decoderConfig && m.decoderConfig.description) V.desc = bytes(m.decoderConfig.description); }, error: e => { err = e; } }); ve.configure(cfg);
  for (let f = 0; f < N; f++) {
    if (err) throw err; if (stop && stop()) { ve.close(); return null; }
    const t = f / FPS, at = shotAt(doc, t + 1e-4); x.fillStyle = doc.bg; x.fillRect(0, 0, W, H);
    if (at) { const v = vids.get(at.s.id); await seek(v, at.s.in + (at.t + .5 / FPS) * (at.s.sp || 1)); drawShot(x, v, at.s, doc); }
    for (const L of doc.layers) if (on(L, t)) { const [al, dy] = entry(L, t), z = slow(L, t); if (z !== 1 || dy) { x.save(); if (z !== 1) { x.beginPath(); x.rect(L.x, L.y, L.w, L.h); x.clip(); x.translate(L.x + L.w / 2, L.y + L.h / 2); x.scale(z, z); x.translate(-L.x - L.w / 2, -L.y - L.h / 2); } x.translate(0, dy); stamp(x, art.get(L.id), L, al); x.restore(); } else stamp(x, art.get(L.id), L, al); }
    const fr = new VideoFrame(cv, { timestamp: Math.round(f * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); ve.encode(fr, { keyFrame: f % 60 === 0 }); fr.close(); while (ve.encodeQueueSize > 6) await new Promise(r => setTimeout(r, 4)); if (prog && f % 5 === 0) prog(f / N);
  }
  await ve.flush(); ve.close(); if (err) throw err; let A = null; const pcm = await sound(doc);
  if (pcm) {
    A = { s: [], rate: 48000 }; const ae = new AudioEncoder({ output: (c, m) => { const d = new Uint8Array(c.byteLength); c.copyTo(d); A.s.push({ d, t: c.timestamp, key: true }); if (m && m.decoderConfig && m.decoderConfig.description) A.desc = bytes(m.decoderConfig.description); }, error: e => { err = e; } }); ae.configure({ codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 160000 });
    const L = pcm.getChannelData(0), R = pcm.getChannelData(1); for (let i = 0; i < L.length; i += 4800) { const n = Math.min(4800, L.length - i), d = new Float32Array(n * 2); d.set(L.subarray(i, i + n), 0); d.set(R.subarray(i, i + n), n); const ad = new AudioData({ format: "f32-planar", sampleRate: 48000, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / 48 * 1000), data: d }); ae.encode(ad); ad.close(); }
    await ae.flush(); ae.close(); if (err) throw err; if (!A.desc) A.desc = new Uint8Array([0x11, 0x90]); if (!A.s.length) A = null;
  }
  vids.forEach(v => { v.removeAttribute("src"); v.load(); }); if (prog) prog(1); return mp4(V, A, W, H, N / FPS);
}
const bytes = d => d instanceof ArrayBuffer ? new Uint8Array(d.slice(0)) : new Uint8Array(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength));

/* =====================================================  THE EDITOR  ===================================================== */
let E = null, clip = [];
const CSS_TXT = `
.ed-host{position:fixed;left:-30000px;top:0;width:1px;height:1px;visibility:hidden}
.ly{position:absolute;box-sizing:border-box;transform-origin:50% 50%;font-family:Sen,sans-serif}.ly-text>span{white-space:normal;overflow-wrap:break-word}.ly-text>span.ed-hl{display:inline;border-radius:14px;padding:.14em .42em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.ly-pic{overflow:hidden}.ly-pic>img{position:absolute;max-width:none;height:auto;display:block;user-select:none;-webkit-user-drag:none}.ly-pic.miss{background:repeating-linear-gradient(45deg,#ddd,#ddd 20px,#eee 20px,#eee 40px)}
.ed{position:fixed;inset:0;z-index:80;background:var(--bg);color:var(--ink);display:grid;grid-template:56px minmax(0,1fr) auto/300px minmax(0,1fr) 292px;font-size:13px}
.ed button{font:inherit;color:inherit;cursor:pointer}.ed button:disabled{opacity:.35;cursor:default}.ed .ei{display:inline-flex}.ed .ei svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ed :focus-visible{outline:2px solid var(--sage);outline-offset:1px}
.ed-top{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding:0 14px;border-bottom:1px solid var(--line);background:var(--surface);min-width:0}.ed-top b{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.ed-top .sp{flex:1}
.eb{border:1px solid var(--line);background:var(--surface);border-radius:9px;min-height:34px;padding:0 12px;font-weight:600!important;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap}.eb:hover:not(:disabled){background:var(--sunk)}.eb.i{padding:0;width:34px;flex:none}.eb.p{background:var(--brand);border-color:var(--brand);color:var(--on-brand)}.eb.p:hover:not(:disabled){background:var(--brand);opacity:.9}.eb[aria-pressed=true]{background:var(--sage-soft);border-color:var(--sage);color:var(--brand)}
.ed-l,.ed-r{overflow:auto;background:var(--surface);min-height:0;scrollbar-width:thin}.ed-l{border-right:1px solid var(--line);display:grid;grid-template-rows:auto minmax(0,1fr)}.ed-r{border-left:1px solid var(--line);padding:16px;display:grid;gap:18px;align-content:start}
.ed-tabs{display:flex;border-bottom:1px solid var(--line);padding:6px 8px 0;gap:2px}.ed-tabs button{flex:1;border:0;background:none;padding:8px 2px 9px;display:grid;justify-items:center;gap:4px;font-size:11px;font-weight:600;color:var(--muted);border-bottom:2px solid transparent}.ed-tabs button[aria-selected=true]{color:var(--brand);border-color:var(--brand)}
.ed-tab{padding:14px;overflow:auto;overflow-anchor:none;overscroll-behavior:contain;min-height:0;display:grid;gap:14px;align-content:start;scrollbar-width:thin}
.ed-c{position:relative;overflow:hidden;min-width:0;min-height:0;background:var(--sunk)}.ed-scroll{position:absolute;inset:0;overflow:auto;display:grid;place-items:center;padding:24px 24px 70px;scrollbar-width:thin}
.ed-wrap{position:relative;flex:none;box-shadow:0 10px 40px rgba(0,0,0,.18);touch-action:none}.ed-stage{position:absolute;left:0;top:0;transform-origin:0 0;overflow:hidden}.ed-vids,.ed-vids video{position:absolute;inset:0}.ed-vids video{inset:auto;max-width:none;object-fit:fill}
.ed-ov{position:absolute;inset:0;pointer-events:none}.ed-ov .bx{position:absolute;border:1.5px solid #3B82F6;box-sizing:border-box;transform-origin:50% 50%}.ed-ov .bx.lk{border-style:dashed}.ed-ov .hv{border-color:rgba(59,130,246,.55)}.ed-ov .hd{position:absolute;width:12px;height:12px;margin:-6px;background:#fff;border:1.5px solid #3B82F6;border-radius:3px;pointer-events:auto;touch-action:none}.ed-ov .hd::after{content:"";position:absolute;inset:-8px}.ed-ov .hd.rt{border-radius:50%;cursor:grab}.ed-ov .gl{position:absolute;background:#E11D74}.ed-ov .sz{position:absolute;left:0;right:0;background:rgba(225,29,116,.08);border:0 dashed rgba(225,29,116,.7)}
.ed-ov .mq{position:absolute;border:1px solid #3B82F6;background:rgba(59,130,246,.12)}
.ed-bar{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:4px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:4px;box-shadow:var(--shadow-lift);z-index:3;white-space:nowrap}.ed-bar .eb{border-color:transparent;min-height:32px}.ed-bar .eb.i{width:32px}.ed-bar .pc{min-width:48px;text-align:center;font-weight:600;font-variant-numeric:tabular-nums}
.es{display:grid;gap:10px}.es>h4{margin:0;font-size:12px;font-weight:700}.es+.es{border-top:1px solid var(--line);padding-top:16px}.er{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.er.t{grid-template-columns:repeat(3,minmax(0,1fr))}.er.f{display:flex;flex-wrap:wrap;gap:6px}
.ef{display:grid;gap:4px;min-width:0;font-size:11.5px;color:var(--muted)}.ef input,.ef select,.ef textarea,.ed-q{width:100%;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px;padding:7px 9px;font:inherit;font-size:13px;min-width:0}.ef textarea{resize:vertical;line-height:1.5}
.esl{display:grid;grid-template-columns:78px minmax(0,1fr) 44px;gap:8px;align-items:center;font-size:12px}.esl input[type=range]{width:100%;accent-color:var(--brand)}.esl output{text-align:right;color:var(--muted);font-variant-numeric:tabular-nums}
.esw{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}.esw button,.esw label{aspect-ratio:1;border-radius:7px;border:1px solid var(--line);padding:0;position:relative;overflow:hidden;cursor:pointer}.esw button[aria-pressed=true]{outline:2px solid var(--brand);outline-offset:1px}.esw label{background:conic-gradient(#e66,#ee6,#6e6,#6ee,#66e,#e6e,#e66)}.esw input{position:absolute;inset:0;opacity:0;cursor:pointer}
.eg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.eg button{border:0;padding:0;background:var(--sunk);border-radius:8px;overflow:hidden;aspect-ratio:4/5;min-height:0;position:relative}.eg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.eg button:hover{outline:2px solid var(--brand)}.eg span{position:absolute;right:5px;bottom:5px;background:rgba(0,0,0,.6);color:#fff;font-size:10.5px;padding:2px 6px;border-radius:9px}
.ea{display:grid;gap:7px}.ea button{border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:12px 14px;text-align:left}.ea button:hover{border-color:var(--sage)}
.ell{display:grid;gap:3px}.ell>div{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:8px;align-items:center;border-radius:8px;padding:5px 4px 5px 6px;border:1px solid transparent;cursor:grab}.ell>div:hover{background:var(--sunk)}.ell>div.s{background:var(--sage-soft);border-color:var(--sage)}.ell>div.over{box-shadow:0 -2px 0 var(--brand)}.ell>div.hid>.nm{opacity:.45}.ell .th{width:30px;height:30px;border-radius:6px;background:var(--sunk);overflow:hidden;display:grid;place-items:center;border:1px solid var(--line)}.ell .th img{width:100%;height:100%;object-fit:cover}.ell .nm{border:0;background:none;text-align:left;padding:4px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}.ell .bt{display:flex}.ell .bt button{border:0;background:none;width:26px;height:28px;padding:0;color:var(--muted);display:grid;place-items:center}.ell .bt button.on{color:var(--brand)}.ell .bt svg{width:15px;height:15px}
.ed-t{grid-column:1/-1;border-top:1px solid var(--line);background:var(--surface);padding:8px 14px 12px;display:grid;gap:8px;min-width:0}.ed-t .hd1{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.ed-t time{font-variant-numeric:tabular-nums;font-weight:600;min-width:92px}
.tl{position:relative;max-height:158px;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;touch-action:none;user-select:none}.tl .rw{position:relative;height:24px;margin-top:3px}.tl .rw.sh{height:44px;margin:0}.tl .cl{position:absolute;top:0;bottom:0;border-radius:6px;background:var(--sage-soft);border:1px solid var(--sage);overflow:hidden;font-size:11px;font-weight:600;padding:4px 10px;white-space:nowrap;cursor:grab;text-overflow:ellipsis;color:var(--ink)}.tl .sh .cl{background:var(--sunk) center/auto 100% repeat-x;color:#fff;text-shadow:0 1px 3px #000;padding:3px 9px}.tl .cl.s{outline:2px solid #3B82F6;outline-offset:-1px}.tl .cl i{position:absolute;top:0;bottom:0;width:9px;cursor:ew-resize;background:rgba(120,120,120,.35)}.tl .cl i.a{left:0}.tl .cl i.z{right:0}.tl .ph{position:absolute;top:0;width:2px;background:#E11D74;z-index:2;pointer-events:none}
.efw{display:grid;gap:10px}.eb.efb{width:100%;justify-content:space-between;font-size:15px}.efs{width:100%;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--ink);padding:9px 11px;font-size:13px}.efs[hidden]{display:none}.efl button{content-visibility:auto;contain-intrinsic-size:auto 38px}.efl{display:grid;gap:1px;max-height:min(420px,48vh);overflow-y:auto;overflow-anchor:none;overscroll-behavior:contain;border:1px solid var(--line);border-radius:9px;padding:4px;position:relative}.efl[hidden]{display:none}.efl [hidden]{display:none}.efl i{font-style:normal;font-size:11px;color:var(--muted);padding:8px 8px 3px}.efl button{border:0;background:none;text-align:left;font-size:16px;padding:8px;border-radius:7px;min-height:38px;color:var(--ink)}.efl button:hover{background:var(--sunk)}.efl button[aria-selected=true]{background:var(--sage-soft)}
.ed-n{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0}.ed-n b{color:var(--ink)}.ed-pop{position:absolute;right:14px;top:52px;z-index:9;width:min(320px,calc(100vw - 28px));background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow-lift);padding:8px;display:grid;gap:2px}.ed-pop button{border:0;background:none;text-align:left;padding:10px;border-radius:8px;line-height:1.4}.ed-pop button:hover{background:var(--sunk)}.ed-pop span{display:block;color:var(--muted);font-size:12px}
.ed-busy{position:absolute;inset:0;z-index:20;background:rgba(18,20,18,.55);display:grid;place-items:center}.ed-busy>div{background:var(--surface);border-radius:14px;padding:22px 26px;display:grid;gap:12px;width:min(320px,86vw)}.ed-busy i{display:block;height:6px;border-radius:3px;background:var(--brand);width:0}
.ed.drop .ed-c::after{content:"Drop your picture";position:absolute;inset:10px;border:2px dashed var(--sage);border-radius:14px;background:var(--sage-soft);opacity:.92;display:grid;place-items:center;font-size:18px;font-weight:700;z-index:5}
.ed .mob{display:none}
@media(max-width:1100px){.ed{grid-template-columns:250px minmax(0,1fr) 258px}.ed-top .opt{display:none}}
@media(max-width:820px){.ed{grid-template:52px minmax(0,1fr) auto minmax(0,40vh)/minmax(0,1fr)}.ed-top{gap:5px;padding:0 8px}.ed-top b{display:none}.ed-l,.ed-r{border:0;border-top:1px solid var(--line);grid-column:1;grid-row:4}.ed-c{grid-row:2}.ed-t{grid-row:3;padding:6px 10px}.tl{max-height:72px}.ed-r{display:none;padding-top:0}.ed.ins .ed-l{grid-template-rows:auto;overflow:hidden;align-self:start;z-index:1}.ed.ins .ed-tab{display:none}.ed.ins .ed-r{display:grid;margin-top:60px;padding-top:14px}.ed .mob{display:grid}.ed-scroll{padding:14px 14px 56px}.eg{grid-template-columns:repeat(4,minmax(0,1fr))}.ed .lbl{display:none}.ed-t .eb .lbl{display:none}}
`;
const btn = (label, o) => $h("button", { type: "button", class: "eb" + (o.cls ? " " + o.cls : "") + (o.ic && !o.show ? " i" : ""), title: o.title || (o.ic && !o.show ? label : null), "aria-label": label, "aria-pressed": o.on == null ? null : String(!!o.on), disabled: o.off, onclick: o.go, onpointerdown: o.keep ? e => e.preventDefault() : null }, [o.ic ? ico(o.ic) : null, o.ic && !o.show ? null : $h("span", { class: o.ic ? "lbl" : "", text: label })]);
const sec = (t, kids) => $h("section", { class: "es" }, [t ? $h("h4", { text: t }) : null].concat(kids));

function open(o) {
  const doc = clone(o.doc); E = { o, doc, first: clone(o.orig || o.doc), sel: [], hist: [], hi: -1, z: 1, fit: true, t: 0, tab: "add", nodes: {}, vids: {}, q: "", dirty: false, shot: null, guides: doc.h / doc.w > 1.6 };
  E.root = $h("div", { class: "ed", role: "dialog", "aria-modal": "true", "aria-label": "Edit " + o.title }); document.body.appendChild(E.root); document.body.style.overflow = "hidden";
  E.root.appendChild($h("p", { style: "grid-column:1/-1;grid-row:2;place-self:center", text: "Opening…" }));
  addEventListener("keydown", keys, true); addEventListener("resize", onSize); addEventListener("paste", onPaste, true); addEventListener("beforeunload", leave);
  return need(o.api).then(() => fonts(doc)).then(() => { build(); push(true); if (o.note) o.api.toast(o.note); }).catch(e => { console.warn(e); close(true); o.api.toast("The editor could not open. Reload the page and try again."); });
}
function leave(e) { if (E && E.dirty) e.preventDefault(); }
function close(force) {
  if (!E) return; pause(); if (E.edit) endText(); Object.values(E.vids).forEach(v => { v.pause(); v.removeAttribute("src"); }); if (E.au) E.au.pause();
  removeEventListener("keydown", keys, true); removeEventListener("resize", onSize); removeEventListener("paste", onPaste, true); removeEventListener("beforeunload", leave); E.root.remove(); document.body.style.overflow = ""; const o = E.o; E = null; if (!force || o.closed) o.closed && o.closed();
}
const by = id => E.doc.layers.find(l => l.id === id), sels = () => E.sel.map(by).filter(Boolean), one = () => E.sel.length === 1 ? by(E.sel[0]) : null, film_ = () => !!E.doc.shots;

/* history: a snapshot after every finished change; the draft is kept on this computer as you go */
function push(first) { const s = JSON.stringify(E.doc); if (E.hist[E.hi] === s) return; E.hist = E.hist.slice(0, E.hi + 1); E.hist.push(s); if (E.hist.length > 120) E.hist.shift(); E.hi = E.hist.length - 1; if (!first) { E.dirty = true; E.o.draft(E.doc); } marks(); }
function step(n) { if (E.edit) endText(); const i = E.hi + n; if (i < 0 || i >= E.hist.length) return; E.hi = i; E.doc = JSON.parse(E.hist[i]); E.sel = E.sel.filter(by); if (E.shot && !E.doc.shots.some(s => s.id === E.shot)) E.shot = null; E.crop = null; E.dirty = true; E.o.draft(E.doc); size(); all(); }
function marks() { if (!E.bU) return; E.bU.disabled = E.hi <= 0; E.bR.disabled = E.hi >= E.hist.length - 1; const n = issues(); E.bC.querySelector(".lbl").textContent = n.length ? n.length + " to check" : "All good"; E.bC.style.color = n.length ? "var(--gold)" : "var(--good)"; }
const done = () => { push(); all(); };

/* ---------- frame ---------- */
function build() {
  const R = E.root; R.textContent = "";
  R.appendChild($h("header", { class: "ed-top" }, [btn("Close", { ic: "x", go: () => close() }), $h("b", { text: E.o.title }), $h("span", { class: "sp" }),
    E.bU = btn("Undo", { ic: "undo", title: "Undo (⌘Z)", go: () => step(-1) }), E.bR = btn("Redo", { ic: "redo", title: "Redo (⇧⌘Z)", go: () => step(1) }), E.bC = btn("All good", { ic: "check", show: 1, go: e => pop(e, "check") }), $h("span", { class: "opt" }, [btn("Original", { title: "Hold to see the ad before your changes", go: () => 0 })]),
    btn("Download", { go: e => pop(e, "down") }), E.bS = btn("Save", { cls: "p", title: "Save (⌘S)", go: e => pop(e, "save") })]));
  const cmp = R.querySelector(".opt button"), peek = v => { if (v && !E.peek) { E.peek = E.doc; E.doc = clone(E.first); } else if (!v && E.peek) { E.doc = E.peek; E.peek = null; } else return; cmp.setAttribute("aria-pressed", v); size(); stage(); over(); };
  cmp.onpointerdown = () => peek(true); cmp.onpointerup = cmp.onpointerleave = cmp.onpointercancel = () => peek(false);
  R.appendChild(E.L = $h("aside", { class: "ed-l", "aria-label": "Tools" }));
  E.stage = $h("div", { class: "ed-stage" }); E.vbox = $h("div", { class: "ed-vids" }); E.ov = $h("div", { class: "ed-ov" }); E.wrap = $h("div", { class: "ed-wrap" }, [E.stage, E.ov]); E.scroll = $h("div", { class: "ed-scroll" }, [E.wrap]);
  E.zoomL = $h("span", { class: "pc" }); E.bG = btn("Guides", { on: E.guides, title: "Show the safe area and margins", go: () => { E.guides = !E.guides; E.bG.setAttribute("aria-pressed", E.guides); over(); } });
  R.appendChild($h("main", { class: "ed-c" }, [E.scroll, $h("div", { class: "ed-bar" }, [btn("−", { title: "Zoom out", cls: "i", go: () => zoom(E.z / 1.2) }), E.zoomL, btn("+", { title: "Zoom in", cls: "i", go: () => zoom(E.z * 1.2) }), btn("Fit", { go: () => { E.fit = true; size(); over(); } }), E.bG])]));
  R.appendChild(E.R = $h("aside", { class: "ed-r", "aria-label": "Settings" })); if (film_()) R.appendChild(E.T = $h("footer", { class: "ed-t" }));
  E.scroll.addEventListener("pointerdown", down); E.scroll.addEventListener("dblclick", dbl); E.scroll.addEventListener("pointermove", hover); E.scroll.addEventListener("wheel", wheel, { passive: false });
  R.addEventListener("dragover", e => { if ([...e.dataTransfer.types].includes("Files")) { e.preventDefault(); R.classList.add("drop"); } }); R.addEventListener("dragleave", e => { if (!e.relatedTarget) R.classList.remove("drop"); }); R.addEventListener("drop", e => { if (e.dataTransfer.files.length) { e.preventDefault(); R.classList.remove("drop"); upload(e.dataTransfer.files[0]); } });
  size(); all(); new ResizeObserver(() => { if (E && E.fit && !E.drag) { size(); over(); } }).observe(E.scroll);
}
function size() { const d = E.doc, r = E.scroll.getBoundingClientRect(), p = innerWidth < 820 ? [28, 74] : [56, 98]; if (E.fit) E.z = Math.max(.08, Math.min((r.width - p[0]) / d.w, (r.height - p[1]) / d.h, 1)); E.wrap.style.width = d.w * E.z + "px"; E.wrap.style.height = d.h * E.z + "px"; E.stage.style.width = d.w + "px"; E.stage.style.height = d.h + "px"; E.stage.style.transform = "scale(" + E.z + ")"; E.zoomL.textContent = Math.round(E.z * 100) + "%"; }
function onSize() { if (E && E.scroll) { size(); over(); if (E.T) line(); } }
function zoom(z) { E.fit = false; E.z = clamp(z, .1, 3); size(); over(); }
function wheel(e) { if (E.crop) { e.preventDefault(); const L = by(E.crop); scaleImg(L, 1 - e.deltaY * .0015); live(); clearTimeout(E.wt); E.wt = setTimeout(push, 400); } else if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(E.z * (1 - e.deltaY * .004)); } }
function all() { stage(); over(); left(); right(); if (E.T) line(); marks(); }
const live = () => { stage(); over(); };
function stage() {
  const d = E.doc, S = E.stage, keep = {}; S.style.background = d.bg; if (E.vbox.parentNode !== S) S.prepend(E.vbox);
  d.layers.forEach((L, i) => { let n = E.nodes[L.id]; if (!n || !n.classList.contains("ly-" + L.k)) { if (n) n.remove(); n = E.nodes[L.id] = node(L, d); } else style(n, L, d); keep[L.id] = 1; n.style.zIndex = i + 1; if (n.parentNode !== S) S.appendChild(n); const vis = !L.hide && (!film_() || on(L, E.t)); n.style.display = vis ? "" : "none"; if (vis && film_()) { const [al, dy] = entry(L, E.t), z = slow(L, E.t); if (al < 1) n.style.opacity = (L.o == null ? 1 : L.o) * al; if (dy) n.style.transform = "translateY(" + dy + "px) " + n.style.transform; if (L.k === "pic") { n.firstChild.style.transformOrigin = (L.w / 2 - L.ix) + "px " + (L.h / 2 - L.iy) + "px"; n.firstChild.style.transform = (z !== 1 ? "scale(" + z + ")" : "") + (L.flip ? " scaleX(-1)" : ""); } } if (L.k === "pic" && !L.kb) n.firstChild.style.transformOrigin = "50% 50%"; n.style.overflow = E.crop === L.id ? "visible" : ""; });
  for (const id in E.nodes) if (!keep[id]) { E.nodes[id].remove(); delete E.nodes[id]; } if (film_()) shots_();
}
const hOf = L => L.k === "text" ? (E.nodes[L.id] && E.nodes[L.id].offsetHeight) || L.s * 1.3 : L.h, box = L => ({ x: L.x, y: L.y, w: L.w, h: hOf(L) });
function over(gl, mq) {
  const O = E.ov, z = E.z, d = E.doc; O.textContent = "";
  if (E.guides) { if (d.h / d.w > 1.6) { O.appendChild($h("div", { class: "sz", style: "top:0;height:" + 270 * z + "px;border-bottom-width:1px" })); O.appendChild($h("div", { class: "sz", style: "bottom:0;height:" + (d.h - 1250) * z + "px;border-top-width:1px" })); } else O.appendChild($h("div", { style: "position:absolute;inset:" + 48 * z + "px;border:1px dashed rgba(225,29,116,.6)" })); }
  const draw = (L, cls) => { const b = box(L); return $h("div", { class: "bx " + cls + (L.lock ? " lk" : ""), style: "left:" + b.x * z + "px;top:" + b.y * z + "px;width:" + b.w * z + "px;height:" + b.h * z + "px;transform:rotate(" + (L.r || 0) + "deg)" }); };
  if (E.hov && !E.sel.includes(E.hov) && by(E.hov) && !E.drag) O.appendChild(draw(by(E.hov), "hv"));
  sels().forEach(L => { if (film_() && !on(L, E.t)) return; const n = draw(L, ""); O.appendChild(n); if (E.sel.length > 1 || L.lock || E.edit || E.crop) return;
    const hs = L.k === "text" ? [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]] : [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]], small = hOf(L) * z < 26;
    hs.filter(q => !small || (q[1] === 0 && q[0]) || (L.k !== "text" && q[0] === 0 && q[1] === 1)).forEach(([hx, hy]) => n.appendChild($h("div", { class: "hd", "data-h": hx + "," + hy, style: "left:" + (hx + 1) * 50 + "%;top:" + (hy + 1) * 50 + "%;cursor:" + (hx && hy ? (hx === hy ? "nwse" : "nesw") : hx ? "ew" : "ns") + "-resize" })));
    n.appendChild($h("div", { class: "hd rt", "data-h": "rot", title: "Turn", style: "left:50%;top:-26px" })); });
  (gl || []).forEach(g => O.appendChild($h("div", { class: "gl", style: g[0] === "x" ? "left:" + g[1] * z + "px;top:0;bottom:0;width:1px" : "top:" + g[1] * z + "px;left:0;right:0;height:1px" })));
  if (mq) O.appendChild($h("div", { class: "mq", style: "left:" + mq.x * z + "px;top:" + mq.y * z + "px;width:" + mq.w * z + "px;height:" + mq.h * z + "px" }));
}

/* ---------- picking, moving, sizing, turning ---------- */
const pt = e => { const r = E.wrap.getBoundingClientRect(); return { x: (e.clientX - r.left) / E.z, y: (e.clientY - r.top) / E.z }; };
function hit(p) { for (let i = E.doc.layers.length - 1; i >= 0; i--) { const L = E.doc.layers[i]; if (L.lock || L.hide || (film_() && !on(L, E.t))) continue; const b = box(L), a = -rad(L.r), cx = b.x + b.w / 2, cy = b.y + b.h / 2, dx = p.x - cx, dy = p.y - cy, X = dx * Math.cos(a) - dy * Math.sin(a), Y = dx * Math.sin(a) + dy * Math.cos(a), m = b.h * E.z < 14 ? 7 / E.z : 0; if (Math.abs(X) <= b.w / 2 && Math.abs(Y) <= b.h / 2 + m) return L; } return null; }
function hover(e) { if (E.drag || E.edit || e.pointerType === "touch") return; const L = hit(pt(e)), id = L ? L.id : null; if (id !== E.hov) { E.hov = id; over(); } E.scroll.style.cursor = E.crop ? "move" : L ? "move" : ""; }
function pick(ids, keep) { if (E.edit) endText(); if (E.crop && !ids.includes(E.crop)) { E.crop = null; } E.sel = ids; if (!keep) E.shot = null; E.root.classList.toggle("ins", ids.length > 0 && innerWidth <= 820); stage(); over(); left(); right(); if (E.T) line(); }
function snap(b, skip) {
  const T = 7 / E.z, d = E.doc, X = [0, d.w / 2, d.w, 56, d.w - 56], Y = [0, d.h / 2, d.h]; d.layers.forEach(L => { if (skip.includes(L.id) || L.hide || (film_() && !on(L, E.t))) return; const q = box(L); X.push(q.x, q.x + q.w / 2, q.x + q.w); Y.push(q.y, q.y + q.h / 2, q.y + q.h); });
  const best = (v, c) => { let m = null; v.forEach(a => c.forEach(t => { const k = t - a; if (Math.abs(k) < T && (!m || Math.abs(k) < Math.abs(m[0]))) m = [k, t]; })); return m; };
  return [best([b.x, b.x + b.w / 2, b.x + b.w], X), best([b.y, b.y + b.h / 2, b.y + b.h], Y)];
}
const rnd = L => { ["x", "y", "w", "h", "iw", "ix", "iy", "s"].forEach(k => { if (L[k] != null) L[k] = r1(L[k]); }); };
function down(e) {
  if (e.button || e.target.closest(".ed-bar")) return; const p = pt(e), hd = e.target.closest(".hd");
  if (E.edit) { if (E.nodes[E.edit].contains(e.target)) return; endText(); }
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); e.preventDefault(); pause();
  const go = (move, up) => { E.drag = true; const m = v => { if (v.pointerId === e.pointerId) move(pt(v), v); }, u = v => { if (v.pointerId !== e.pointerId) return; removeEventListener("pointermove", m); removeEventListener("pointerup", u); removeEventListener("pointercancel", u); E.drag = false; if (up) up(pt(v), v); }; addEventListener("pointermove", m); addEventListener("pointerup", u); addEventListener("pointercancel", u); };
  if (hd) { const L = one(), s = clone(L), b = box(L), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    if (hd.dataset.h === "rot") return go((q, v) => { let a = Math.atan2(q.y - cy, q.x - cx) * 180 / Math.PI + 90; a = (a + 540) % 360 - 180; if (v.shiftKey) a = Math.round(a / 15) * 15; else if (Math.abs(a) < 3) a = 0; L.r = Math.round(a); live(); }, done);
    const [hx, hy] = hd.dataset.h.split(",").map(Number); return go((q, v) => { resize(L, s, b, hx, hy, q.x - p.x, q.y - p.y, v); live(); }, () => { rnd(L); done(); }); }
  if (E.crop) { const L = by(E.crop), s = clone(L); if (hit(p) !== L) { E.crop = null; pick([L.id]); return; } return go(q => { L.ix = s.ix + (L.flip ? 1 : 1) * (q.x - p.x); L.iy = s.iy + q.y - p.y; cover(L); live(); }, () => { rnd(L); done(); }); }
  const L = hit(p);
  if (!L) { const had = E.sel.length; if (!e.shiftKey) pick([]); return go(q => { const m = { x: Math.min(p.x, q.x), y: Math.min(p.y, q.y), w: Math.abs(q.x - p.x), h: Math.abs(q.y - p.y) }; if (m.w + m.h < 8) return; E.sel = E.doc.layers.filter(l => { if (l.lock || l.hide || (film_() && !on(l, E.t))) return false; const b = box(l); return b.x < m.x + m.w && b.x + b.w > m.x && b.y < m.y + m.h && b.y + b.h > m.y && !(b.w >= E.doc.w && b.h >= E.doc.h * .6); }).map(l => l.id); over([], m); }, () => { if (E.sel.length || had) pick(E.sel); else { over(); if (film_()) { const a = shotAt(E.doc, E.t); if (a) { E.shot = a.s.id; right(); line(); } } } }); }
  if (e.shiftKey) { pick(E.sel.includes(L.id) ? E.sel.filter(i => i !== L.id) : E.sel.concat(L.id)); return; }
  const was = E.sel.includes(L.id); if (!was) pick([L.id]); const ls = sels().filter(l => !l.lock), st = ls.map(l => [l.x, l.y]), bs = ls.map(box), g = { x: Math.min(...bs.map(b => b.x)), y: Math.min(...bs.map(b => b.y)) }; g.w = Math.max(...bs.map(b => b.x + b.w)) - g.x; g.h = Math.max(...bs.map(b => b.y + b.h)) - g.y; let moved = false;
  go((q, v) => { let dx = q.x - p.x, dy = q.y - p.y; if (!moved && Math.hypot(dx, dy) * E.z < 4) return; moved = true; if (v.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; } const gl = []; if (!v.altKey) { const [a, b] = snap({ x: g.x + dx, y: g.y + dy, w: g.w, h: g.h }, E.sel); if (a) { dx += a[0]; gl.push(["x", a[1]]); } if (b) { dy += b[0]; gl.push(["y", b[1]]); } } ls.forEach((l, i) => { l.x = r1(st[i][0] + dx); l.y = r1(st[i][1] + dy); }); stage(); over(gl); },
    () => { if (moved) done(); else { if (was && E.sel.length > 1) pick([L.id]); over(); } });
}
function natural(L) { const n = E.nodes[L.id], i = n && n.firstChild; if (i && i.naturalWidth) return i.naturalHeight / i.naturalWidth; const p = lib.photos.find(x => x.id === L.src); return p ? p.h / p.w : L.h / L.w; }
function cover(L) { const k = natural(L); if (L.iw < L.w) L.iw = L.w; if (L.iw * k < L.h) L.iw = L.h / k; L.ix = clamp(L.ix, L.w - L.iw, 0); L.iy = clamp(L.iy, L.h - L.iw * k, 0); }
function scaleImg(L, f) { const o = L.iw, min = Math.max(L.w, L.h / natural(L)); L.iw = clamp(o * f, min, min * 6); const k = L.iw / o; L.ix = L.w / 2 - (L.w / 2 - L.ix) * k; L.iy = L.h / 2 - (L.h / 2 - L.iy) * k; cover(L); }
function resize(L, s, b, hx, hy, dx, dy, v) {
  const a = -rad(L.r), lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a); let w = Math.max(12, b.w + hx * lx), h = Math.max(1, b.h + hy * ly); const corner = hx && hy;
  if (L.k === "text") { if (corner) { const k = clamp(((b.w + hx * lx) / b.w + (b.h + hy * ly) / b.h) / 2, .15, 8); L.s = Math.max(8, Math.round(s.s * k)); const q = L.s / s.s; w = L.w = b.w * q; if (s.px) L.px = s.px * q; if (s.py) L.py = s.py * q; } else L.w = w; style(E.nodes[L.id], L, E.doc); h = hOf(L); }
  else if (corner && (L.k === "pic" ? !v.altKey : v.shiftKey)) { const k = Math.max(12 / b.w, 4 / b.h, (w / b.w + h / b.h) / 2); w = b.w * k; h = b.h * k; L.w = w; L.h = h; if (L.k === "pic") { L.iw = s.iw * k; L.ix = s.ix * k; L.iy = s.iy * k; } }
  else { L.w = w; L.h = h; if (L.k === "pic") { L.iw = s.iw; L.ix = hx < 0 ? s.ix + (w - b.w) : s.ix; L.iy = hy < 0 ? s.iy + (h - b.h) : s.iy; cover(L); } }
  const mx = (w - b.w) * hx / 2, my = (h - b.h) * (hy || (L.k === "text" ? 1 : 0)) / 2, c = rad(L.r), CX = b.x + b.w / 2 + mx * Math.cos(c) - my * Math.sin(c), CY = b.y + b.h / 2 + mx * Math.sin(c) + my * Math.cos(c); L.x = CX - w / 2; L.y = CY - h / 2;
}
function dbl(e) { if (e.target.closest(".ed-bar")) return; const L = hit(pt(e)); if (!L) return; if (L.k === "text") startText(L); else if (L.k === "pic") cropOn(L); }
function cropOn(L) { E.sel = [L.id]; E.crop = E.crop === L.id ? null : L.id; live(); right(); }

/* ---------- typing on the ad ---------- */
function startText(L) { if (E.sel[0] !== L.id || E.sel.length > 1) pick([L.id]); E.edit = L.id; const t = E.nodes[L.id].firstChild; t.contentEditable = "true"; t.spellcheck = true; t.style.outline = "none"; t.style.cursor = "text"; t.style.userSelect = "text"; t.focus(); const r = document.createRange(); r.selectNodeContents(t); const s = getSelection(); s.removeAllRanges(); s.addRange(r); t.oninput = () => { L.html = clean(t.innerHTML); over(); }; t.onblur = () => setTimeout(() => { if (E && E.edit === L.id && !E.root.contains(document.activeElement)) endText(); }, 0); over(); right(); }
function endText() { const L = by(E.edit), n = E.nodes[E.edit]; E.edit = null; if (!n) return; const t = n.firstChild; t.oninput = t.onblur = null; t.contentEditable = "false"; t.style.cursor = ""; getSelection().removeAllRanges(); if (L) { L.html = clean(t.innerHTML).replace(/(<br>)+$/, ""); n._html = null; if (!plain(L.html)) { E.doc.layers = E.doc.layers.filter(x => x !== L); E.sel = []; } } push(); all(); }
/* bold, italic, underline or colour: the marked words while typing, else the whole line */
function fmt(cmd, val) { if (E.edit && !getSelection().isCollapsed) { document.execCommand("styleWithCSS", false, true); document.execCommand(cmd, false, val); by(E.edit).html = clean(E.nodes[E.edit].firstChild.innerHTML); return true; } return false; }

function keys(e) {
  if (!E || !E.scroll) return; const t = e.target, typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName), k = e.key, m = e.metaKey || e.ctrlKey, eat = () => { e.preventDefault(); e.stopPropagation(); }; if (e.key === "/" || e.key === "Escape") e.stopPropagation();
  if (E.busy) { if (k !== "Tab") eat(); return; }
  if (m && k.toLowerCase() === "s") { eat(); if (E.edit) endText(); save(); return; }
  if (k === "Escape") { eat(); const P = E.root.querySelector(".ed-pop"); if (P) P.remove(); else if (E.edit) endText(); else if (typing) t.blur(); else if (E.crop) { E.crop = null; live(); right(); } else if (E.sel.length || E.shot) pick([]); return; }
  if (E.edit && t.isContentEditable) { if (k === "Enter") { eat(); document.execCommand("insertLineBreak"); } else if (m && k.toLowerCase() === "z") e.stopPropagation(); return; }
  if (typing && !(t.type === "range" || t.type === "checkbox")) return;
  if (m && k.toLowerCase() === "z") { eat(); step(e.shiftKey ? 1 : -1); } else if (m && k.toLowerCase() === "y") { eat(); step(1); }
  else if (m && k.toLowerCase() === "d") { eat(); dup(); } else if (m && k.toLowerCase() === "c") { if (E.sel.length) { eat(); clip = clone(sels()); } } else if (m && k.toLowerCase() === "x") { if (E.sel.length) { eat(); clip = clone(sels()); del(); } }
  else if (m && k.toLowerCase() === "a") { eat(); pick(E.doc.layers.filter(l => !l.lock && !l.hide && (!film_() || on(l, E.t))).map(l => l.id)); }
  else if (m && (k === "=" || k === "+")) { eat(); zoom(E.z * 1.2); } else if (m && k === "-") { eat(); zoom(E.z / 1.2); } else if (m && k === "0") { eat(); E.fit = true; size(); over(); }
  else if (k === "Delete" || k === "Backspace") { eat(); if (E.shot) delShot(); else del(); } else if (k === "]" || k === "[") { eat(); order(k === "]" ? 1 : -1); }
  else if (k === " " && film_() && t.tagName !== "BUTTON") { eat(); toggle(); } else if (k === "Enter" && one() && t.tagName !== "BUTTON") { const L = one(); eat(); if (L.k === "text") startText(L); else if (L.k === "pic") cropOn(L); }
  else if (/^Arrow/.test(k) && t.type !== "range") { const n = e.shiftKey ? 10 : 1, dx = k === "ArrowLeft" ? -n : k === "ArrowRight" ? n : 0, dy = k === "ArrowUp" ? -n : k === "ArrowDown" ? n : 0; if (E.crop) { eat(); const L = by(E.crop); L.ix += dx; L.iy += dy; cover(L); live(); } else if (E.sel.length) { eat(); sels().forEach(L => { if (!L.lock) { L.x += dx; L.y += dy; } }); live(); } else if (film_() && dx) { eat(); go_(E.t + dx / FPS); } else return; clearTimeout(E.kt); E.kt = setTimeout(() => { if (E) { push(); right(); } }, 350); }
}
function onPaste(e) {
  if (!E || !E.scroll) return; const t = e.target; if (t.isContentEditable) { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData.getData("text/plain") || "").replace(/\s*\n\s*/g, " ")); return; } if (/^(INPUT|TEXTAREA)$/.test(t.tagName)) return;
  const f = [...e.clipboardData.files].find(x => /^image\//.test(x.type)); if (f) { e.preventDefault(); upload(f); } else if (clip.length) { e.preventDefault(); add(clip.map(L => ({ ...clone(L), x: L.x + 24, y: L.y + 24 })), true); }
}

/* ---------- actions ---------- */
function add(ls, asIs) { ls = [].concat(ls); ls.forEach(L => { L.id = uid(); if (film_() && !(asIs && L.from != null)) { const a = shotAt(E.doc, E.t); L.from = r2(a ? a.a : Math.min(E.t, shotsEnd(E.doc))); L.to = r2(a ? a.a + a.s.d : E.doc.dur); } if (!film_()) { delete L.from; delete L.to; } E.doc.layers.push(L); }); pick(ls.map(L => L.id)); push(); all(); return ls[0]; }
function dup() { if (E.sel.length) add(sels().map(L => ({ ...clone(L), x: L.x + 24, y: L.y + 24 })), true); }
function del() { if (!E.sel.length) return; const ids = E.sel.filter(i => !by(i).lock); E.doc.layers = E.doc.layers.filter(L => !ids.includes(L.id)); E.crop = null; pick([]); done(); }
function order(n) { const l = E.doc.layers, ids = E.sel; (n > 0 ? [...ids].sort((a, b) => l.indexOf(by(b)) - l.indexOf(by(a))) : [...ids].sort((a, b) => l.indexOf(by(a)) - l.indexOf(by(b)))).forEach(id => { const i = l.indexOf(by(id)), j = clamp(i + n, 0, l.length - 1), [x] = l.splice(i, 1); l.splice(j, 0, x); }); done(); }
function align(w) { const ls = sels().filter(l => !l.lock), bs = ls.map(box), many = ls.length > 1, x0 = many ? Math.min(...bs.map(b => b.x)) : 0, y0 = many ? Math.min(...bs.map(b => b.y)) : 0, x1 = many ? Math.max(...bs.map(b => b.x + b.w)) : E.doc.w, y1 = many ? Math.max(...bs.map(b => b.y + b.h)) : E.doc.h; ls.forEach((L, i) => { const b = bs[i]; if (w === "al") L.x = x0; if (w === "ac") L.x = (x0 + x1 - b.w) / 2; if (w === "ar") L.x = x1 - b.w; if (w === "at") L.y = y0; if (w === "am") L.y = (y0 + y1 - b.h) / 2; if (w === "ab") L.y = y1 - b.h; rnd(L); }); done(); }
function spread(v) { const ls = sels().sort((a, b) => v ? a.y - b.y : a.x - b.x), bs = ls.map(box), k = v ? "h" : "w", p = v ? "y" : "x", tot = bs.reduce((s, b) => s + b[k], 0), a = bs[0][p], z = bs[bs.length - 1][p] + bs[bs.length - 1][k], gap = (z - a - tot) / (ls.length - 1); let at = a; ls.forEach((L, i) => { L[p] = r1(at); at += bs[i][k] + gap; }); done(); }
function usePic(p) { const k = p.h / p.w, L = one(); if (L && L.k === "pic") { L.src = p.id; L.iw = Math.max(L.w, L.h / k); L.ix = (L.w - L.iw) / 2; L.iy = (L.h - L.iw * k) / 2; ["br", "ct", "sa", "wm"].forEach(q => delete L[q]); rnd(L); done(); return; } const w = 520, h = Math.min(700, w * k), iw = Math.max(w, h / k); add({ k: "pic", src: p.id, x: (E.doc.w - w) / 2, y: (E.doc.h - h) / 2, w, h: r1(h), iw: r1(iw), ix: r1((w - iw) / 2), iy: r1((h - iw * k) / 2) }); }
function upload(f) { if (!f) return; if (/^audio\//.test(f.type)) return upSound(f); if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(f.type)) return E.o.api.toast("Use a JPG, PNG or WebP picture."); const id = uid("up:"); dbPut(id, f).then(() => img(id, E.doc)).then(i => usePic({ id, w: i.naturalWidth, h: i.naturalHeight }), () => E.o.api.toast("This picture could not be opened.")); }
function upSound(f) { const id = uid("up:"); dbPut(id, f).then(() => { E.doc.audio = { ...(E.doc.audio || {}), src: id, st: 0, vol: 1, fade: .6, name: f.name.slice(0, 40) }; done(); }, () => E.o.api.toast("This sound could not be opened.")); }
function format(h) { const d = E.doc, o = d.h; if (o === h) return; d.layers.forEach(L => { const H = hOf(L), full = L.w >= d.w * .98 && H >= o * .5; if (full && L.k !== "text") { const end = L.y + H; if (L.y <= 1 && end >= o - 1) L.h = h; else { L.y = L.y * h / o; L.h = H * h / o; } if (L.k === "pic") { const k = natural(L); L.iw = Math.max(L.w, L.h / k); L.ix = (L.w - L.iw) / 2; L.iy = (L.h - L.iw * k) / 2; } } else { const c = L.y + H / 2; L.y = clamp(c * h / o - H / 2, Math.min(L.y, 0), Math.max(0, h - H)); } rnd(L); }); d.h = h; E.guides = h / d.w > 1.6; E.bG.setAttribute("aria-pressed", E.guides); E.fit = true; size(); done(); }

/* ---------- what to look at before it runs ---------- */
function issues() {
  const d = E.doc, out = [], ban = lib.ban ? new RegExp(lib.ban, "i") : null, txt = d.layers.filter(L => L.k === "text" && !L.hide), nm = L => "“" + plain(L.html).replace(/[“”]/g, "").slice(0, 34) + "”";
  txt.forEach(L => { const b = box(L), w = ban && plain(L.html).match(ban); if (L.s < (lib.minType || 27)) out.push([L, nm(L) + " is small for a phone", "Make it " + (lib.minType || 27) + " or more"]); if (!L.r && (b.x < -1 || b.y < -1 || b.x + b.w > d.w + 1 || b.y + b.h > d.h + 1)) out.push([L, nm(L) + " runs off the ad", "Move it inside or make it narrower"]); if (w) out.push([L, "“" + w[0] + "” is on the never-say list", nm(L)]); if (d.h / d.w > 1.6 && (b.y < 240 || b.y + b.h > d.h - 440) && (L.from == null || L.from < shotsEnd(d))) out.push([L, nm(L) + " sits under the app's buttons", "Keep words between the pink areas"]); });
  if (ban) ["primary", "headline"].forEach(k => { const w = ((d.copy || {})[k] || "").match(ban); if (w) out.push([null, "“" + w[0] + "” is on the never-say list", k === "primary" ? "In the primary text" : "In the headline"]); });
  for (let i = 0; i < txt.length; i++) for (let j = i + 1; j < txt.length; j++) { const A = txt[i], B = txt[j], a = box(A), b = box(B); if (A.r || B.r || (A.from != null && B.from != null && (A.from >= B.to || B.from >= A.to))) continue; const y = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y), x = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x); if (x > 6 && y > Math.min(A.s, B.s) * .45) out.push([B, nm(B) + " overlaps " + nm(A), "Give them more room"]); }
  d.layers.forEach(L => { if (L.k !== "pic" || L.hide) return; if (E.nodes[L.id] && E.nodes[L.id].classList.contains("miss")) out.push([L, "A picture did not load", "Reload the page, or replace it from Pictures"]); if (L.flip) out.push([L, "This picture is flipped", "Check that no label reads backwards"]); const p = lib.photos.find(q => q.id === L.src), n = E.nodes[L.id], w = p ? p.w : n && n.firstChild.naturalWidth; if (w && L.iw / w > 1.7) out.push([L, "This picture will look soft", "It is stretched " + (L.iw / w).toFixed(1) + " times"]); }); return out;
}
function pop(e, kind) {
  const old = E.root.querySelector(".ed-pop"); if (old) { old.remove(); if (old.dataset.k === kind) return; } if (E.edit) endText(); const P = $h("div", { class: "ed-pop", "data-k": kind }), it = (t, s, go) => P.appendChild($h("button", { type: "button", onclick: () => { P.remove(); go(); } }, [$h("b", { text: t }), $h("span", { text: s })]));
  if (kind === "check") { const l = issues(); if (!l.length) P.appendChild($h("p", { class: "ed-n", style: "padding:10px", text: "Nothing to fix: sizes, edges, overlaps and wording are fine." })); l.forEach(([L, t, s]) => it(t, s, () => { if (L) { if (L.from != null && !on(L, E.t)) go_(L.from + .01); pick([L.id]); } else { E.tab = "words"; left(); } })); }
  if (kind === "down") { if (film_()) { it("Film, MP4", "1080 × " + E.doc.h + ", ready for Ads Manager", () => out("mp4")); it("This frame, JPG", "For a cover", () => out("jpg")); } else { it("JPG", "1080 × " + E.doc.h + ", ready for Ads Manager", () => out("jpg")); it("PNG", "Sharpest text, bigger file", () => out("png")); } }
  if (kind === "save") { it("Save", "Replaces this ad in the Studio, for everyone", () => save()); it("Save as a new ad", "Keeps this one and adds a version", () => save(true)); if (E.o.edited) it("Back to the agent's version", "Removes the saved changes", () => busy("Restoring…", E.o.reset().then(ok => { if (ok) { E.dirty = false; close(); } }))); }
  E.root.appendChild(P); setTimeout(() => { const f = v => { if (!P.contains(v.target)) { if (!v.target.closest || !v.target.closest(".ed-top")) P.remove(); removeEventListener("pointerdown", f, true); } }; addEventListener("pointerdown", f, true); }, 0);
}
function busy(t, p, bar) { const i = $h("i"), B = $h("div", { class: "ed-busy" }, [$h("div", { role: "status" }, [$h("b", { text: t }), bar ? $h("div", { style: "background:var(--sunk);border-radius:3px" }, [i]) : null, bar ? btn("Cancel", { go: () => { E.stop = true; } }) : null])]); E.busy = true; E.stop = false; E.root.appendChild(B); const end = () => { B.remove(); if (E) E.busy = false; }; const q = typeof p === "function" ? p(v => { i.style.width = v * 100 + "%"; }) : p; return q.then(v => { end(); return v; }, e => { end(); throw e; }); }
function drop(b, name) { const u = URL.createObjectURL(b), a = $h("a", { href: u, download: name }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
function out(t) { pause(); const n = E.o.file, d = clone(E.doc), a = E.o.api, stop = () => !E || E.stop; const p = t === "mp4" ? busy("Making the film…", pr => film(d, a, pr, stop), true) : busy("Making the picture…", still(d, a, E.t).then(c => blobOf(c, t === "png" ? "image/png" : "image/jpeg", .95))); p.then(b => { if (b) { drop(b, n + "." + t); a.toast("Downloaded"); } }, e => a.toast(e.message && /only be/.test(e.message) ? e.message : "The download did not work. Try again.")); }
function save(asNew) { if (E.edit) endText(); pause(); const d = clone(E.doc); return busy("Saving…", thumbOf(d, E.o.api).then(th => E.o.save(d, th, asNew))).then(ok => { if (ok && E) { E.dirty = false; if (asNew) close(); else E.o.edited = true; } }, e => { console.warn(e); E.o.api.toast("Could not save. Your changes are still here."); }); }

/* ---------- left: add, pictures, layers, ad text ---------- */
function left() {
  const S = E.L, tabs = [["add", "Add", "plus"], ["pics", "Pictures", "pic"]].concat(film_() ? [["clips", "Clips", "film"]] : [], [["layers", "Layers", "layers"], ["words", "Ad text", "words"]]), keep = E.tabEl && E.tabEl.dataset.t === E.tab ? E.tabEl.scrollTop : 0;
  if (S.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && E.tabEl && E.tabEl.dataset.t === E.tab) return;
  S.textContent = ""; S.appendChild($h("div", { class: "ed-tabs", role: "tablist" }, tabs.map(t => $h("button", { type: "button", role: "tab", "aria-selected": String(E.tab === t[0] && !E.root.classList.contains("ins")), onclick: () => { E.tab = t[0]; E.root.classList.remove("ins"); left(); } }, [ico(t[2]), t[1]])).concat($h("button", { type: "button", class: "mob", role: "tab", "aria-selected": String(E.root.classList.contains("ins")), onclick: () => { E.root.classList.add("ins"); left(); } }, [ico("sun"), "Edit"]))));
  S.appendChild(E.tabEl = $h("div", { class: "ed-tab", "data-t": E.tab }, { add: tAdd, pics: tPics, clips: tClips, layers: tLayers, words: tWords }[E.tab]())); E.tabEl.scrollTop = keep;
}
function tAdd() {
  const dark = (() => { const b = E.doc.layers.filter(L => L.k === "text").map(L => L.c); return b[0] || "#33241D"; })(), T = (o, st) => ({ k: "text", x: 90, y: Math.round(E.doc.h * .4), w: 760, s: 32, b: 400, al: "left", lh: 1.34, ls: -.01, c: dark, ...o }), t = (label, css, o) => $h("button", { type: "button", style: css, text: label, onclick: () => { startText(add(T(o))); } }), s = (label, o) => btn(label, { go: () => add({ x: 290, y: Math.round(E.doc.h / 2 - 200), w: 500, h: 400, k: "box", fill: "#FFF8E8", ...o }) });
  return [$h("div", { class: "ea" }, [t("Headline", "font-size:21px;font-weight:700;letter-spacing:-.025em", { s: 48, b: 700, lh: 1.16, ls: -.025, html: "Your headline" }), t("Line of text", "font-size:15px", { html: "One plain line" }), t("“A buyer's words”", "font-size:15px", { html: "“Paste a real review here.”<br>Name, Amazon" }), t("Offer line", "font-size:13px;font-weight:700", { s: 28, html: "<b>Product, $0.</b> Subscribe &amp; save 10%", y: E.doc.h - 120 }), t("Button", "font-size:12px;font-weight:700;letter-spacing:.09em;text-align:center;background:#111;color:#fff;border-radius:0", { x: 300, w: 480, s: 27, b: 700, al: "center", lh: 1.32, ls: .09, c: "#FFFFFF", fill: "#111111", px: 30, py: 24, rad: 0, html: "SUBSCRIBE &amp; SAVE 10%" }), t("Phone caption", "font-size:15px;font-weight:700;text-align:center", { s: 50, b: 700, x: 110, w: 860, al: "center", lh: 1.5, ls: -.015, c: "#33241D", hl: "#FFF8E8", html: "Caption" })]),
    sec("Shapes", [$h("div", { class: "er" }, [s("Card", { rad: 8 }), s("Circle", { w: 300, h: 300, x: 390, round: 1 }), s("Line", { h: 2, w: 800, x: 140, fill: "#CDB797" }), s("Colour block", { x: 0, w: E.doc.w, h: 360, y: E.doc.h - 360 }), s("Outline", { nofill: 1, bw: 3, bc: "#FFF8E8" }), s("Shade", { x: 0, w: E.doc.w, h: Math.round(E.doc.h * .45), y: Math.round(E.doc.h * .55), fill: "#33241D00", fill2: "#33241DCC", ang: 180 })])]),
    sec("Products", [$h("div", { class: "eg" }, lib.photos.filter(p => /^cut-/.test(p.id)).map(p => $h("button", { type: "button", title: p.alt, "aria-label": "Add " + p.alt, onclick: () => { E.sel = []; usePic(p); } }, [thumb(p.t)])))])];
}
const lazy = window.IntersectionObserver ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { lazy.unobserve(e.target); e.target._go(); } }), { rootMargin: "300px" }) : null;
function thumb(f) { const i = $h("img", { alt: "" }); i._go = () => api.file("data/lib/" + f, "image/webp").then(u => { i.src = u; }, () => 0); if (lazy) lazy.observe(i); else i._go(); return i; }
function finder(ph, list, cell, first) { const g = $h("div", { class: "eg" }), show = () => { const q = E.q.toLowerCase().split(/\s+/).filter(Boolean); g.textContent = ""; const l = list.filter(p => q.every(w => (p.alt + " " + p.id).toLowerCase().includes(w))); l.forEach(p => g.appendChild(cell(p))); if (!l.length) g.appendChild($h("p", { class: "ed-n", style: "grid-column:1/-1", text: "Nothing found. Try “aloe”, “horse” or “shower”." })); }; show(); return first.concat([$h("input", { class: "ed-q", type: "search", placeholder: ph, "aria-label": ph, value: E.q, oninput: e => { E.q = e.target.value; show(); } }), g]); }
const fileBtn = (t, acc, go, p) => { const i = $h("input", { type: "file", accept: acc, hidden: true, onchange: e => { go(e.target.files[0]); e.target.value = ""; } }); return $h("div", null, [i, $h("button", { type: "button", class: "eb" + (p ? " p" : ""), style: "width:100%", text: t, onclick: () => i.click() })]); };
function tPics() { const L = one(), rep = L && L.k === "pic"; return finder("Search our photos", lib.photos, p => $h("button", { type: "button", title: p.alt, "aria-label": (rep ? "Use " : "Add ") + p.alt, onclick: () => usePic(p) }, [thumb(p.t)]), [$h("p", { class: "ed-n" }, [rep ? $h("b", { text: "Replaces the selected picture." }) : "Select a picture on the ad to replace it, or add a new one."]), fileBtn("Upload a picture", "image/jpeg,image/png,image/webp,image/avif", upload)]); }
function tClips() { const s = E.shot && E.doc.shots.find(q => q.id === E.shot); return finder("Search our clips", lib.clips, c => $h("button", { type: "button", title: c.alt, "aria-label": (s ? "Use " : "Add ") + c.alt, onclick: () => useClip(c) }, [thumb(c.t), $h("span", { text: Math.round(c.dur) + " s" })]), [$h("p", { class: "ed-n" }, [s ? $h("b", { text: "Replaces the selected shot." }) : "Adds a shot after the current one. Select a shot to replace it."])]); }
const label = L => L.name || (L.k === "text" ? plain(L.html) || "Empty text" : L.k === "pic" ? (lib.photos.find(p => p.id === L.src) || { alt: "Uploaded picture" }).alt : L.round ? "Circle" : L.h <= 6 ? "Line" : L.fill2 ? "Shade" : "Card");
function tLayers() {
  const l = [...E.doc.layers].reverse(), g = $h("div", { class: "ell" }), flip = (L, k) => e => { e.stopPropagation(); L[k] = !L[k]; if (!L[k]) delete L[k]; done(); };
  l.forEach(L => { const p = L.k === "pic" && lib.photos.find(q => q.id === L.src), th = $h("span", { class: "th", style: L.k === "box" ? "background:" + bgOf(L) : "" }, [p ? thumb(p.t) : L.k === "text" ? ico("text") : L.k === "pic" ? ico("pic") : null]);
    const r = $h("div", { class: (E.sel.includes(L.id) ? "s " : "") + (L.hide ? "hid" : ""), draggable: "true", onclick: e => { if (L.from != null && !on({ ...L, hide: 0 }, E.t)) go_(L.from + .01); pick(e.shiftKey || e.metaKey ? E.sel.includes(L.id) ? E.sel.filter(i => i !== L.id) : E.sel.concat(L.id) : [L.id]); }, ondragstart: e => { E.dl = L.id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", L.id); }, ondragover: e => { if (E.dl) { e.preventDefault(); r.classList.add("over"); } }, ondragleave: () => r.classList.remove("over"), ondragend: () => { E.dl = null; }, ondrop: e => { if (!E.dl) return; e.preventDefault(); e.stopPropagation(); const A = E.doc.layers, m = by(E.dl); E.dl = null; if (m === L) return left(); A.splice(A.indexOf(m), 1); A.splice(A.indexOf(L) + 1, 0, m); done(); } },
      [th, $h("button", { type: "button", class: "nm", text: label(L), ondblclick: e => { e.stopPropagation(); if (L.k === "text") startText(L); } }), $h("span", { class: "bt" }, [$h("button", { type: "button", "aria-label": L.lock ? "Unlock" : "Lock", title: L.lock ? "Unlock" : "Lock", class: L.lock ? "on" : "", onclick: flip(L, "lock") }, [ico(L.lock ? "lock" : "open")]), $h("button", { type: "button", "aria-label": L.hide ? "Show" : "Hide", title: L.hide ? "Show" : "Hide", class: L.hide ? "on" : "", onclick: flip(L, "hide") }, [ico(L.hide ? "off" : "eye")])])]); g.appendChild(r); });
  return [g, $h("p", { class: "ed-n", text: "Top of the list is in front. Drag to change the order." })];
}
function tWords() { const c = E.doc.copy = E.doc.copy || {}, f = (k, t, rows) => $h("label", { class: "ef" }, [t, $h(rows ? "textarea" : "input", { rows, value: c[k] || "", oninput: e => { c[k] = e.target.value; }, onchange: () => push() })]); return [f("primary", "Primary text", 14), f("headline", "Headline"), $h("label", { class: "ef" }, ["Button", (() => { const o = [...new Set([c.cta, "Shop now", "Subscribe", "Learn more", "Get offer", "Order now"].filter(Boolean))], s = $h("select", { onchange: e => { c.cta = e.target.value; push(); } }, o.map(v => $h("option", { value: v, text: v }))); s.value = c.cta || o[0]; return s; })()]), f("link", "Goes to")]; }

/* ---------- right: settings of what is selected ---------- */
const setAll = (k, v, f) => { sels().filter(f || (() => true)).forEach(L => { if (v == null) delete L[k]; else L[k] = v; }); live(); };
const num = (t, v, set, o) => { o = o || {}; const i = $h("input", { type: "number", value: v == null ? "" : r2(v), step: o.step || 1, min: o.min, max: o.max, "aria-label": t, oninput: e => { const n = parseFloat(e.target.value); if (!isNaN(n)) { set(clamp(n, o.min == null ? -1e5 : o.min, o.max == null ? 1e5 : o.max)); live(); } }, onchange: () => { push(); right(); if (E.T) line(); } }); return $h("label", { class: "ef" }, [t, i]); };
const sl = (t, v, a, b, set, o) => { o = o || {}; const u = o.show || (n => Math.round(n)), O = $h("output", { text: u(v) }); return $h("label", { class: "esl" }, [t, $h("input", { type: "range", min: a, max: b, step: o.step || 1, value: v, oninput: e => { const n = +e.target.value; O.textContent = u(n); set(n); live(); }, onchange: () => { push(); if (E.T) line(); } }), O]); };
const hex6 = c => { c = (c || "#000000").replace("#", ""); if (c.length < 6) c = [...c.slice(0, 3)].map(q => q + q).join(""); return "#" + c.slice(0, 6).toUpperCase(); }, alpha = c => c && c.length === 9 ? parseInt(c.slice(7), 16) / 255 : 1, withA = (c, a) => hex6(c) + (a >= .999 ? "" : Math.round(a * 255).toString(16).padStart(2, "0").toUpperCase());
function color(t, v, set, o) { o = o || {}; const cur = hex6(v), go = (c, fin) => { set(o.a ? withA(c, alpha(v)) : c); if (fin) { push(); live(); right(); } else live(); }; const g = $h("div", { class: "esw" }, INKS.map(c => $h("button", { type: "button", style: "background:" + c, title: c, "aria-label": t + " " + c, "aria-pressed": String(!!v && c === cur), onpointerdown: e => e.preventDefault(), onclick: () => go(c, true) })).concat($h("label", { title: "Any colour" }, [$h("input", { type: "color", value: cur.toLowerCase(), "aria-label": "Any colour", oninput: e => go(e.target.value.toUpperCase()), onchange: e => go(e.target.value.toUpperCase(), true) })]), window.EyeDropper ? $h("button", { type: "button", class: "", title: "Pick a colour from the ad", "aria-label": "Pick a colour from the ad", style: "display:grid;place-items:center;font-size:10px;font-weight:700", text: "Pick", onclick: () => new EyeDropper().open().then(r => go(r.sRGBHex.toUpperCase(), true), () => 0) }) : [])); return $h("div", { class: "es", style: "gap:7px" }, [$h("span", { class: "ed-n", text: t }), g, o.a ? sl("See-through", Math.round((1 - alpha(v)) * 100), 0, 100, n => { v = withA(v, 1 - n / 100); set(v); }, { show: n => n + "%" }) : null]); }
const seg = (opts, cur, go, ic) => $h("div", { class: "er f", role: "group" }, opts.map(o => btn(o[1], { ic: ic && o[2], on: cur === o[0], keep: 1, go: () => { go(o[0]); push(); live(); right(); } })));
function light(L, set) { return sec("Light and colour", [sl("Brightness", L.br || 0, -50, 50, v => set("br", v)), sl("Contrast", L.ct || 0, -50, 50, v => set("ct", v)), sl("Colour", L.sa || 0, -100, 60, v => set("sa", v)), sl("Warmth", L.wm || 0, -100, 100, v => set("wm", v)), toned(L) ? btn("Reset", { go: () => { ["br", "ct", "sa", "wm"].forEach(k => set(k, null)); done(); } }) : null]); }
function right() {
  const R = E.R, top = R.scrollTop; if (E.edit && R.contains(document.activeElement)) return; R.textContent = ""; const ls = sels(), L = ls[0], put = (...k) => k.forEach(n => n && R.appendChild(n));
  if (!L) { if (E.shot) return put(...rShot()); return put(...rDoc()); }
  if (ls.length > 1) put(sec(ls.length + " selected", [rAlign(), ls.length > 2 ? $h("div", { class: "er" }, [btn("Space across", { go: () => spread(false) }), btn("Space down", { go: () => spread(true) })]) : null]));
  if (ls.every(l => l.k === "text")) put(...rText(L)); else if (ls.length === 1 && L.k === "pic") put(...rPic(L)); else if (ls.every(l => l.k === "box")) put(...rBox(L));
  if (ls.length === 1) { const h = L.k === "text"; put(sec("Place", [rAlign(), $h("div", { class: "er t" }, [num("Left", L.x, v => { L.x = v; }), num("Top", L.y, v => { L.y = v; }), num("Turn", L.r || 0, v => { L.r = v; }, { min: -180, max: 180 }), num("Width", L.w, v => { L.w = v; if (L.k === "pic") cover(L); }, { min: 1 }), h ? null : num("Height", L.h, v => { L.h = v; if (L.k === "pic") cover(L); }, { min: 1 })])])); }
  put(sec("Look", [sl("Opacity", Math.round((L.o == null ? 1 : L.o) * 100), 0, 100, v => setAll("o", v >= 100 ? null : v / 100), { show: v => v + "%" }), L.hl ? null : sl("Shadow", L.sh || 0, 0, 100, v => setAll("sh", v || null))]));
  if (film_()) put(sec("Time", [$h("div", { class: "er" }, [num("From, seconds", L.from, v => ls.forEach(l => { l.from = Math.min(v, l.to - .1); }), { step: .1, min: 0 }), num("To, seconds", L.to, v => ls.forEach(l => { l.to = clamp(v, l.from + .1, E.doc.dur); }), { step: .1, min: 0 })]), seg([["", "Cut in"], ["fade", "Fade in"], ["rise", "Rise in"]], L.an || "", v => setAll("an", v || null)), L.k === "pic" ? seg([[0, "Still"], [1, "Slow zoom"]], L.kb ? 1 : 0, v => setAll("kb", v || null)) : null]));
  put(sec("", [$h("div", { class: "er f" }, [btn("Bring forward", { ic: "up", go: () => order(1) }), btn("Send back", { ic: "down", go: () => order(-1) }), btn("Duplicate", { ic: "copy", title: "Duplicate (⌘D)", go: dup }), btn(L.lock ? "Unlock" : "Lock", { ic: L.lock ? "lock" : "open", on: L.lock, go: () => { setAll("lock", L.lock ? null : true); done(); } }), btn("Hide", { ic: "eye", go: () => { setAll("hide", true); pick([]); done(); } }), btn("Delete", { ic: "bin", title: "Delete", go: del })])])); R.scrollTop = top;
}
const rAlign = () => $h("div", { class: "er f" }, [["al", "Left edge"], ["ac", "Centre"], ["ar", "Right edge"], ["at", "Top"], ["am", "Middle"], ["ab", "Bottom"]].map(a => btn(a[1], { ic: a[0], go: () => align(a[0]) })));
function rText(L) {
  const T = l => l.k === "text", big = L.s, tog = (k, c, onv) => () => { if (!fmt(c)) setAll(k, L[k] === onv || (k === "b" && L.b >= 600) ? (k === "b" ? 400 : null) : onv, T); if (E.edit) { over(); } else done(); };
  return [sec("Text", [E.sel.length === 1 && !E.edit ? btn("Edit the words", { cls: "p", title: "Or double-click the text", go: () => startText(L) }) : E.edit ? $h("p", { class: "ed-n", text: "Mark some words to make only those bold or coloured." }) : null,
    fontPick(L, T), sl("Size", big, 14, 140, v => setAll("s", v, T)), $h("div", { class: "er f" }, [$h("button", { type: "button", class: "eb i", style: "font-weight:800!important", "aria-label": "Bold", "aria-pressed": String(L.b >= 600), text: "B", onpointerdown: e => e.preventDefault(), onclick: tog("b", "bold", 700) }), $h("button", { type: "button", class: "eb i", style: "font-style:italic", "aria-label": "Italic", "aria-pressed": String(!!L.it), text: "I", onpointerdown: e => e.preventDefault(), onclick: tog("it", "italic", 1) }), $h("button", { type: "button", class: "eb i", style: "text-decoration:underline", "aria-label": "Underline the marked words", title: "Underline the marked words", text: "U", disabled: !E.edit, onpointerdown: e => e.preventDefault(), onclick: () => { fmt("underline"); over(); } }), ...[["left", "Left", "tl"], ["center", "Centre", "tc"], ["right", "Right", "tr"]].map(a => btn(a[1], { ic: a[2], on: (L.al || "left") === a[0], keep: 1, go: () => { setAll("al", a[0], T); push(); right(); } }))]),
    color("Colour", L.c, c => { if (!fmt("foreColor", c)) setAll("c", c, T); }), sl("Line height", L.lh, .9, 2, v => setAll("lh", v, T), { step: .02, show: v => v.toFixed(2) }), sl("Letter gap", Math.round(L.ls * 1000), -60, 120, v => setAll("ls", v / 1000, T))]),
    sec("Behind the text", [seg([["", "Nothing"], ["card", "Card"], ["hl", "Caption"], ["hug", "Story"]], L.hug ? "hug" : L.hl ? "hl" : L.fill ? "card" : "", v => sels().forEach(l => { delete l.hl; delete l.hug; delete l.fill; if (v === "hug") { l.hug = "#FAF2EF"; l.lh = 1.17; } delete l.px; delete l.py; delete l.rad; if (v === "hl") { l.hl = "#FFF8E8"; l.lh = Math.max(1.5, l.lh); } if (v === "card") { l.fill = "#FFF8E8"; l.px = 32; l.py = 26; l.rad = 8; } if (v && alpha(l.c) === 1 && /^#(FFF8E8|FFFFFF)$/i.test(l.c)) l.c = "#33241D"; })), L.hl ? color("Colour", L.hl, c => setAll("hl", c, T)) : null, L.fill ? color("Colour", L.fill, c => setAll("fill", c, T), { a: 1 }) : null, L.fill ? sl("Side room", L.px || 0, 0, 120, v => setAll("px", v, T)) : null, L.fill ? sl("Top room", L.py || 0, 0, 120, v => setAll("py", v, T)) : null, L.fill ? sl("Corners", L.rad || 0, 0, 120, v => setAll("rad", v, T)) : null])];
}
/* Each name is written in its own font. A font keeps the nearest weight it has. */
function fontPick(L, T) {
  const cur = FONTS[L.f || ""] ? L.f || "" : "", F = FONTS[cur], g = {}; Object.keys(FONTS).filter(have).forEach(k => { (g[FONTS[k][4]] = g[FONTS[k][4]] || []).push(k); });
  const set = k => { const n = FONTS[k]; sels().filter(T).forEach(l => { if (k) l.f = k; else delete l.f; l.b = clamp(l.b || 400, n[2], n[3]); }); Promise.all([loadFont(k, L.b), loadFont(k, 700)]).then(() => { if (!E) return; live(); push(); right(); }); };
  const isOpen = E.fontOn === L.id, list = $h("div", { class: "efl", role: "listbox", "aria-label": "Font", hidden: !isOpen, onscroll: () => { if (list.isConnected && !list.hidden) E.fontY = list.scrollTop; } }, [].concat(...Object.keys(g).map(t => [$h("i", { text: t })].concat(g[t].map(k => $h("button", { type: "button", role: "option", "aria-selected": String(k === cur), style: "font-family:" + famOf(k).replace(/"/g, "'") + "!important;font-weight:" + Math.min(600, FONTS[k][3]) + "!important", text: FONTS[k][1], onpointerdown: e => e.preventDefault(), onclick: () => set(k) }))))));
  const open_ = $h("button", { type: "button", class: "eb efb", "aria-haspopup": "listbox", "aria-expanded": String(isOpen), "aria-label": "Font: " + F[1], style: "font-family:" + famOf(cur).replace(/"/g, "'") + "!important", onpointerdown: e => e.preventDefault(), onclick: () => { find.hidden = list.hidden = !list.hidden; E.fontOn = list.hidden ? null : L.id; E.fontQ = ""; find.value = ""; sift(); open_.setAttribute("aria-expanded", String(!list.hidden)); if (!list.hidden) { const s = list.querySelector("[aria-selected=true]"); if (s) list.scrollTop = s.offsetTop - 60; } } }, [$h("span", { text: F[1] }), ico("down")]);
  const sift = () => { const q = (E.fontQ || "").trim().toLowerCase(); let head = null, any = 0; const shut = () => { if (head) head.hidden = !any; }; [...list.children].forEach(n => { if (n.tagName === "I") { shut(); head = n; any = 0; } else { n.hidden = !(n.textContent + " " + head.textContent).toLowerCase().includes(q); if (!n.hidden) any++; } }); shut(); };
  const find = $h("input", { class: "efs", type: "search", placeholder: "Search fonts, or a style: serif, handwritten", "aria-label": "Search fonts", hidden: !isOpen, value: E.fontQ || "", onpointerdown: () => { if (E.edit) endText(); }, oninput: e => { E.fontQ = e.target.value; sift(); list.scrollTop = 0; } }); if (isOpen) { sift(); requestAnimationFrame(() => { list.scrollTop = E.fontY || 0; }); }
  const ws = Object.keys(WEIGHT).map(Number).filter(w => w >= F[2] && w <= F[3]), near = ws.reduce((a, w) => Math.abs(w - (L.b || 400)) < Math.abs(a - (L.b || 400)) ? w : a, ws[0]), wt = $h("select", { "aria-label": "Weight", onchange: e => { setAll("b", +e.target.value, T); loadFont(cur, e.target.value).then(() => { if (E) { live(); push(); right(); } }); } }, ws.map(w => $h("option", { value: w, text: WEIGHT[w] }))); wt.value = near;
  return $h("div", { class: "efw" }, [$h("div", { class: "ef" }, ["Font", open_]), find, list, $h("label", { class: "ef" }, ["Weight", wt])]);
}
function rPic(L) {
  const min = Math.max(L.w, L.h / natural(L));
  return [sec("Picture", [$h("div", { class: "er" }, [btn("Replace", { ic: "swap", show: 1, go: () => { E.tab = "pics"; E.root.classList.remove("ins"); left(); } }), btn(E.crop ? "Done" : "Crop", { ic: "crop", show: 1, on: !!E.crop, go: () => cropOn(L) }), btn("Flip", { ic: "flip", show: 1, on: !!L.flip, go: () => { L.flip = L.flip ? undefined : 1; done(); } }), btn("Fill the ad", { go: () => { Object.assign(L, { x: 0, y: 0, w: E.doc.w, h: E.doc.h, r: 0, rad: 0 }); const k = natural(L); L.iw = Math.max(L.w, L.h / k); L.ix = (L.w - L.iw) / 2; L.iy = (L.h - L.iw * k) / 2; done(); } })]), E.crop ? $h("p", { class: "ed-n", text: "Drag the picture inside its frame. Scroll to zoom." }) : null,
    sl("Zoom", Math.round(L.iw / min * 100), 100, 600, v => scaleImg(L, min * v / 100 / L.iw), { show: v => v + "%" }), sl("Corners", L.rad || 0, 0, 300, v => { L.rad = v; }), sl("Border", L.bw || 0, 0, 40, v => { L.bw = v; L.bc = L.bc || "#FFF8E8"; }), L.bw ? color("Border colour", L.bc, c => { L.bc = c; }) : null]), light(L, (k, v) => { if (v) L[k] = v; else delete L[k]; })];
}
function rBox(L) {
  const B = l => l.k === "box";
  return [sec(L.h <= 6 ? "Line" : "Shape", [seg([["fill", "Colour"], ["fade", "Fade"], ["none", "Outline"]], L.nofill ? "none" : L.fill2 ? "fade" : "fill", v => sels().forEach(l => { delete l.nofill; delete l.fill2; if (v === "none") { l.nofill = 1; l.bw = l.bw || 3; } if (v === "fade") { l.fill2 = hex6(l.fill) + "00"; l.ang = l.ang == null ? 180 : l.ang; } })), L.nofill ? null : color(L.fill2 ? "From" : "Colour", L.fill, c => setAll("fill", c, B), { a: 1 }), L.fill2 ? color("To", L.fill2, c => setAll("fill2", c, B), { a: 1 }) : null, L.fill2 ? sl("Direction", L.ang == null ? 180 : L.ang, 0, 360, v => setAll("ang", v, B), { show: v => v + "°" }) : null,
    L.round ? null : sl("Corners", L.rad || 0, 0, 300, v => setAll("rad", v, B)), sl("Border", L.bw || 0, 0, 40, v => setAll("bw", v || null, B)), L.bw ? color("Border colour", L.bc || "#33241D", c => setAll("bc", c, B)) : null, L.bw ? seg([[0, "Solid"], [1, "Dashed"]], L.dash ? 1 : 0, v => setAll("dash", v || null, B)) : null])];
}
function rDoc() {
  const d = E.doc, a = d.audio || {};
  return [sec("Size", [seg([[1350, "Feed 4:5"], [1080, "Square 1:1"], [1920, "Story 9:16"]], d.h, format)]), sec("Background", [color("Colour", d.bg, c => { d.bg = c; })])].concat(film_() ? [sec("Sound", [seg([["film", "This film's"], ["", "None"]].concat(a.src && a.src !== "film" ? [[a.src, a.name || "Chosen"]] : []), a.src || "", v => { d.audio = { ...a, src: v, vol: a.vol || 1 }; }), a.src ? sl("Volume", Math.round((a.vol == null ? 1 : a.vol) * 100), 0, 100, v => { d.audio.vol = v / 100; if (E.au) E.au.volume = v / 100; }, { show: v => v + "%" }) : null, a.src ? $h("div", { class: "er" }, [num("Starts at, seconds", a.st || 0, v => { d.audio.st = v; }, { min: 0, step: .5 }), num("Fade out, seconds", a.fade || 0, v => { d.audio.fade = v; }, { min: 0, max: 5, step: .1 })]) : null, fileBtn("Use your own sound", "audio/*", upSound)]),
    sec("Length", [num("Film, seconds", d.dur, v => { const o = d.dur, n = Math.max(shotsEnd(d), v); d.layers.forEach(L => { if (L.to >= o - .02) L.to = r2(Math.max(L.from + .1, n)); }); d.dur = r2(n); }, { step: .1, min: 1, max: 60 }), $h("p", { class: "ed-n", text: "Shots run " + shotsEnd(d).toFixed(1) + " s." + (d.dur - shotsEnd(d) > .05 ? " The end card takes the rest." : "") })])] : [], [$h("p", { class: "ed-n", text: film_() ? "Click words or pictures to change them, or a shot below. Double-click words to type." : "Click anything on the ad to change it. Double-click words to type, or a picture to crop it." })]);
}
function rShot() {
  const s = E.doc.shots.find(q => q.id === E.shot); if (!s) return []; const set = (k, v) => { if (v == null) delete s[k]; else s[k] = v; }, max = E.lens && E.lens[s.id] || 60, i = E.doc.shots.indexOf(s);
  return [sec("Shot " + (i + 1), [$h("div", { class: "er" }, [btn("Replace", { ic: "swap", show: 1, go: () => { E.tab = "clips"; E.root.classList.remove("ins"); left(); } }), btn("Split here", { ic: "cut", show: 1, go: split }), btn("Flip", { ic: "flip", show: 1, on: !!s.flip, go: () => { set("flip", s.flip ? null : 1); done(); } }), btn("Delete", { ic: "bin", show: 1, off: E.doc.shots.length < 2, go: delShot })]),
    $h("div", { class: "er" }, [num("Length, seconds", s.d, v => ripple(s, v), { step: .1, min: .3, max: 20 }), num("Starts in clip at", s.in, v => { s.in = Math.min(v, Math.max(0, max - s.d * (s.sp || 1))); go_(shotStart(s) + .01); }, { step: .1, min: 0 })]), sl("Speed", Math.round((s.sp || 1) * 100), 50, 200, v => { s.sp = v / 100; }, { step: 5, show: v => v / 100 + "×" }),
    sl("Zoom", Math.round((s.z || 1) * 100), 100, 300, v => set("z", v / 100), { show: v => v + "%" }), sl("Left, right", s.px == null ? 50 : s.px, 0, 100, v => set("px", v)), sl("Up, down", s.py == null ? 50 : s.py, 0, 100, v => set("py", v))]), light(s, (k, v) => set(k, v || null))];
}

/* ---------- film: shots, player, track ---------- */
const shotStart = s => { let a = 0; for (const q of E.doc.shots) { if (q === s) return a; a += q.d; } return 0; };
function shots_() {
  const d = E.doc, at = shotAt(d, E.t); E.lens = E.lens || {}; const live_ = {};
  d.shots.forEach(s => { live_[s.id] = 1; let v = E.vids[s.id]; if (!v || v._src !== s.src) { if (v) v.remove(); v = E.vids[s.id] = $h("video", { muted: true, playsinline: true, preload: "auto" }); v.muted = true; v._src = s.src; v.onloadeddata = () => { if (!E) return; E.lens[s.id] = v.duration; stage(); if (!E.drag) line(); }; urlOf(s.src, d).then(u => { v.src = u; }, () => 0); E.vbox.appendChild(v); }
    const cur = at && at.s === s; v.style.visibility = cur ? "" : "hidden"; if (v.videoWidth) { const [X, Y, w, h] = place(s, v.videoWidth, v.videoHeight, d.w, d.h); Object.assign(v.style, { left: X + "px", top: Y + "px", width: w + "px", height: h + "px", transform: s.flip ? "scaleX(-1)" : "", filter: filterFor(s) }); }
    if (cur && v.readyState) { const want = s.in + at.t * (s.sp || 1); if (E.play) { v.playbackRate = s.sp || 1; if (v.paused) { v.currentTime = want; v.play().catch(() => 0); } else if (Math.abs(v.currentTime - want) > .18) v.currentTime = want; } else { if (!v.paused) v.pause(); if (Math.abs(v.currentTime - want) > .012) v.currentTime = want; } } else if (!v.paused) v.pause(); });
  for (const id in E.vids) if (!live_[id]) { E.vids[id].remove(); delete E.vids[id]; }
}
function go_(t) { E.t = clamp(t, 0, E.doc.dur - 1 / FPS); live(); head(); }
function toggle() { if (E.play) return pause(true); if (E.edit) endText(); if (E.t >= E.doc.dur - .08) E.t = 0; E.play = { a: performance.now(), t: E.t }; const a = E.doc.audio || {}; if (a.src && a.vol) urlOf(a.src, E.doc).then(u => { if (!E || !E.play) return; const n = E.au || (E.au = new Audio()); if (n._u !== u) { n.src = u; n._u = u; } n.volume = a.vol; n.currentTime = (a.st || 0) + E.t; n.play().catch(() => 0); }, () => 0); line(); requestAnimationFrame(tick); }
function tick() { if (!E || !E.play) return; const t = E.play.t + (performance.now() - E.play.a) / 1000; if (t >= E.doc.dur) { E.t = E.doc.dur - 1 / FPS; return pause(true); } E.t = t; const a = E.doc.audio || {}; if (E.au && a.fade) E.au.volume = clamp((a.vol == null ? 1 : a.vol) * Math.min(1, (E.doc.dur - t) / a.fade), 0, 1); live(); head(); requestAnimationFrame(tick); }
function pause(draw) { if (!E || !E.play) return; E.play = null; if (E.au) E.au.pause(); live(); if (draw === true || E.T) line(); }
/* changing a shot's length moves everything after it, so captions stay on their shots */
function ripple(s, d) { d = r2(Math.max(.3, d)); const max = E.lens && E.lens[s.id]; if (max) d = r2(Math.min(d, Math.max(.3, (max - s.in) / (s.sp || 1)))); const end = shotStart(s) + s.d, k = d - s.d; if (!k) return; s.d = d; E.doc.dur = r2(E.doc.dur + k); E.doc.layers.forEach(L => { if (L.from >= end - .02) { L.from = r2(L.from + k); L.to = r2(L.to + k); } else if (L.to >= end - .02) L.to = r2(Math.max(L.from + .1, L.to + k)); }); }
function useClip(c) { const s = E.shot && E.doc.shots.find(q => q.id === E.shot), at = (c.good || [0])[0] || 0; if (s) { s.src = c.id; s.in = at; s.sp = 1; ["z", "px", "py", "flip", "br", "ct", "sa", "wm"].forEach(k => delete s[k]); } else { const a = shotAt(E.doc, E.t), i = a ? E.doc.shots.indexOf(a.s) + 1 : E.doc.shots.length, n = { id: uid("s"), src: c.id, in: at, d: .3, sp: 1 }, st = E.doc.shots.slice(0, i).reduce((q, v) => q + v.d, 0); E.doc.shots.splice(i, 0, n); shift(st, .3); ripple(n, 1.5); E.shot = n.id; E.sel = []; E.t = st + .01; } done(); }
function shift(at, k) { E.doc.dur = r2(E.doc.dur + k); E.doc.layers.forEach(L => { if (L.from >= at - .02) { L.from = r2(L.from + k); L.to = r2(L.to + k); } else if (L.to > at + .02) L.to = r2(L.to + k); }); }
function delShot() { const l = E.doc.shots, s = l.find(q => q.id === E.shot); if (!s || l.length < 2) return; const a = shotStart(s), z = a + s.d; l.splice(l.indexOf(s), 1); E.doc.layers = E.doc.layers.filter(L => !(L.from >= a - .02 && L.to <= z + .02)); E.doc.dur = r2(E.doc.dur - s.d); E.doc.layers.forEach(L => { const m = t => t >= z - .02 ? t - s.d : Math.min(t, a); L.from = r2(m(L.from)); L.to = r2(Math.max(L.from + .1, m(L.to))); }); E.shot = null; E.t = Math.min(E.t, E.doc.dur - .05); done(); }
function split() { const a = shotAt(E.doc, E.t); if (!a || a.t < .3 || a.s.d - a.t < .3) return E.o.api.toast("Move the pink line to where the shot should split."); const l = E.doc.shots, n = { ...clone(a.s), id: uid("s"), in: r2(a.s.in + a.t * (a.s.sp || 1)), d: r2(a.s.d - a.t) }; a.s.d = r2(a.t); l.splice(l.indexOf(a.s) + 1, 0, n); E.shot = n.id; done(); }
const clock = t => Math.floor(t / 60) + ":" + (t % 60).toFixed(1).padStart(4, "0");
function head() { if (!E.phEl) return; E.phEl.style.left = E.t / E.doc.dur * 100 + "%"; E.tm.textContent = clock(E.t) + " / " + clock(E.doc.dur); }
function line() {
  const T = E.T, d = E.doc, old = T.querySelector(".tl"), y = old ? old.scrollTop : 0, pc = t => t / d.dur * 100 + "%"; T.textContent = "";
  T.appendChild($h("div", { class: "hd1" }, [btn(E.play ? "Pause" : "Play", { ic: E.play ? "pause" : "play", title: "Play (space)", cls: "p", go: toggle }), E.tm = $h("time"), btn("Split", { ic: "cut", show: 1, go: split }), btn("Add a shot", { ic: "plus", show: 1, go: () => { E.shot = null; E.tab = "clips"; E.root.classList.remove("ins"); left(); right(); } }), btn("Sound", { ic: "sound", show: 1, go: () => { E.root.classList.add("ins"); pick([]); if (innerWidth <= 820) { E.root.classList.add("ins"); left(); } } })]));
  const tl = $h("div", { class: "tl" }), track = (cls, kids) => $h("div", { class: "rw " + cls }, kids); let a = 0; const seekTo = e => { const r = tl.getBoundingClientRect(); go_((e.clientX - r.left) / tl.clientWidth * d.dur); };
  const grab = (e, move, up) => { e.preventDefault(); e.stopPropagation(); pause(); const x0 = e.clientX, W = tl.clientWidth, dur = d.dur; let mv = false; const m = v => { const k = (v.clientX - x0) / W * dur; if (!mv && Math.abs(v.clientX - x0) < 4) return; mv = true; move(k, v); live(); }, u = v => { removeEventListener("pointermove", m); removeEventListener("pointerup", u); removeEventListener("pointercancel", u); up(mv, v); }; addEventListener("pointermove", m); addEventListener("pointerup", u); addEventListener("pointercancel", u); };
  const near = t => { const c = [0, d.dur]; let q = 0; d.shots.forEach(s => { q += s.d; c.push(q); }); const h = c.find(v => Math.abs(v - t) < .08); return r2(h == null ? t : h); };
  tl.appendChild(track("sh", d.shots.map((s, i) => { const st = a; a += s.d; const c = $h("div", { class: "cl" + (E.shot === s.id ? " s" : ""), style: "left:" + pc(st) + ";width:" + pc(s.d), "data-s": s.id }, [String(i + 1), $h("i", { class: "z", title: "Drag to change the length", onpointerdown: e => { const o = clone(d); E.sel = []; E.shot = s.id; grab(e, k => { const base = clone(o); d.dur = base.dur; d.layers = base.layers; s.d = base.shots[i].d; ripple(s, s.d + k); c.style.width = pc(s.d); head(); }, () => done()); } })]);
    const v = E.vids[s.id]; if (v && v.videoWidth) { try { const q = $h("canvas", { width: 25, height: 44 }); q.getContext("2d").drawImage(v, 0, 0, 25, 44); c.style.backgroundImage = "linear-gradient(rgba(0,0,0,.18),rgba(0,0,0,.18)),url(" + q.toDataURL("image/jpeg", .6) + ")"; } catch (e) { } }
    c.onpointerdown = e => { if (e.target !== c) return; const r = tl.getBoundingClientRect(), t = (e.clientX - r.left) / tl.clientWidth * d.dur; grab(e, k => { c.style.transform = "translateX(" + k / d.dur * tl.clientWidth + "px)"; c.style.zIndex = 3; }, (mv, v) => { if (!mv) { E.sel = []; E.shot = s.id; E.root.classList.toggle("ins", innerWidth <= 820); go_(t); all(); return; } const to = (v.clientX - r.left) / tl.clientWidth * d.dur; let q = 0, j = 0; for (const o of d.shots) { if (o !== s && to > q + o.d / 2) j++; q += o.d; } d.shots.splice(d.shots.indexOf(s), 1); d.shots.splice(j, 0, s); E.shot = s.id; done(); }); }; return c; })));
  const rows = []; [...d.layers].filter(L => !L.hide).sort((p, q) => p.from - q.from).forEach(L => { const c = $h("div", { class: "cl" + (E.sel.includes(L.id) ? " s" : ""), style: "left:" + pc(L.from) + ";width:" + pc(L.to - L.from), text: label(L) }); c.prepend($h("i", { class: "a" }), $h("i", { class: "z" }));
    c.onpointerdown = e => { const o = [L.from, L.to], w = e.target.className, r = tl.getBoundingClientRect(), t = (e.clientX - r.left) / tl.clientWidth * d.dur; grab(e, k => { if (L.lock) return; if (w === "a") L.from = clamp(near(o[0] + k), 0, L.to - .1); else if (w === "z") L.to = clamp(near(o[1] + k), L.from + .1, d.dur); else { const s = clamp(near(o[0] + k), 0, d.dur - (o[1] - o[0])); L.from = s; L.to = r2(s + o[1] - o[0]); } c.style.left = pc(L.from); c.style.width = pc(L.to - L.from); }, mv => { if (!mv) { if (!on(L, E.t)) E.t = clamp(t, L.from + .01, L.to - .02); pick([L.id]); } else done(); }); }; let w = rows.find(q => q.end <= L.from + .001); if (!w) { rows.push(w = { n: track("", []) }); tl.appendChild(w.n); } w.end = L.to; w.n.appendChild(c); });
  tl.appendChild(E.phEl = $h("div", { class: "ph", style: "height:" + (44 + 27 * rows.length) + "px" })); tl.onpointerdown = e => { pause(); seekTo(e); const m = v => seekTo(v), u = () => { removeEventListener("pointermove", m); removeEventListener("pointerup", u); }; addEventListener("pointermove", m); addEventListener("pointerup", u); }; T.appendChild(tl); tl.scrollTop = y; head();
}
window.AdEditor = { open, still: (d, a) => still(d, a, 0).then(c => blobOf(c, "image/jpeg", .95)), film, hasUploads: d => d.layers.some(L => isUp(L.src)) || isUp((d.audio || {}).src), clean, plain, _: () => E };
})();
