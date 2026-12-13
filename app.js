"use strict";
/* Mandinka Translator v1 — offline, attested sources only.
   Honesty rule: no result means not attested. Never invent. */
const D = window.MANDINKA_DATA || { lexicon: [], phrases: [] };
let dir = "en-md"; // or "md-en"

const norm = s => (s || "").normalize("NFC").toLowerCase().trim();
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* rank: 0 exact, 1 prefix / whole-word in gloss, 2 contains; -1 no match */
function rank(q, text) {
  const t = norm(text);
  if (t === q) return 0;
  if (t.startsWith(q)) return 1;
  const words = t.split(/[^a-zà-ÿŋñ']+/i);
  if (words.includes(q)) return 1;
  if (t.includes(q)) return 2;
  return -1;
}

function search(raw) {
  const q = norm(raw);
  if (!q) return [];
  const out = [];
  for (const [hw, gloss, pos, source] of D.lexicon) {
    const r = rank(q, dir === "en-md" ? gloss : hw);
    if (r >= 0) out.push({ r, kind: "word", a: hw, b: gloss, meta: [pos, source].filter(Boolean).join(" · ") });
  }
  for (const [md, en, source, section] of D.phrases) {
    const r = rank(q, dir === "en-md" ? en : md);
    if (r >= 0) out.push({ r, kind: "phrase", a: md, b: en, meta: [section, source].filter(Boolean).join(" · ") });
  }
  out.sort((x, y) => x.r - y.r || x.a.length - y.a.length);
  return out.slice(0, 50);
}

function render() {
  const q = document.getElementById("q").value;
  const box = document.getElementById("results");
  const count = document.getElementById("count");
  if (!norm(q)) {
    count.textContent = D.lexicon.length.toLocaleString() + " words · " + D.phrases.length + " phrases · works offline";
    box.innerHTML = "";
    return;
  }
  const hits = search(q);
  if (!hits.length) {
    count.textContent = "";
    box.innerHTML = '<div class="none"><strong>Not attested in sources.</strong><br>Keep English, ask Solomon ear. This app never invents a translation.</div>';
    return;
  }
  count.textContent = hits.length + (hits.length === 50 ? "+ results, best first" : " result" + (hits.length > 1 ? "s" : ""));
  box.innerHTML = hits.map(h =>
    '<div class="card"><div class="word">' + esc(h.a) + '</div>' +
    '<div class="gloss">' + esc(h.b) + '</div>' +
    '<div class="meta"><span class="tag">' + h.kind + '</span>' + esc(h.meta) + '</div></div>'
  ).join("");
}

for (const id of ["en-md", "md-en"]) {
  document.getElementById(id).addEventListener("click", () => {
    dir = id;
    document.getElementById("en-md").classList.toggle("on", dir === "en-md");
    document.getElementById("md-en").classList.toggle("on", dir === "md-en");
    document.getElementById("q").placeholder = dir === "en-md" ? "Type a word, e.g. mother" : "Type Mandinka, e.g. baa";
    render();
  });
}
document.getElementById("q").addEventListener("input", render);
render();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
