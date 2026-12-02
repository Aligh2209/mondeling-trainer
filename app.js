// Mondeling-trainer staatsexamen havo 2027. Alles draait lokaal; voortgang staat in localStorage.
const KEY = "mondeling-trainer-v1";
let state = { stats: {}, boeken: { nl: [], en: [], ar: [] }, sims: [] };
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) state = Object.assign(state, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const app = $("#app");
const vakById = (id) => VAKKEN.find((v) => v.id === id);
const isAr = (s) => /[؀-ۿ]/.test(s);
const dirAttr = (s) => (isAr(s) ? ' dir="rtl" lang="ar"' : "");

// ---------- vragen per onderdeel (incl. boekvragen) ----------
function vragenVoor(vak, od) {
  const lijst = od.vragen.map((q, i) => ({ key: `${vak.id}.${od.id}.${i}`, v: q[0], h: q[1] }));
  if (od.boeken) {
    const titels = (state.boeken[od.boeken] || []).filter(Boolean);
    titels.forEach((t, ti) => od.boekVragen.forEach((q, qi) => {
      lijst.push({ key: `${vak.id}.${od.id}.b${ti}.${qi}.${t}`, v: q[0].replace("{t}", t), h: q[1] });
    }));
  }
  return lijst;
}
function gewicht(key) {
  const s = state.stats[key];
  if (!s) return 4;
  return Math.max(0.4, 1 + 3 * s.f + 1.5 * s.t - 1 * s.g);
}
function kies(lijst, vermijd) {
  const pool = lijst.filter((q) => !vermijd.has(q.key));
  const bron = pool.length ? pool : lijst;
  const tot = bron.reduce((a, q) => a + gewicht(q.key), 0);
  let r = Math.random() * tot;
  for (const q of bron) { r -= gewicht(q.key); if (r <= 0) return q; }
  return bron[bron.length - 1];
}
function beoordeel(key, w) {
  const s = state.stats[key] || { g: 0, t: 0, f: 0 };
  s[w]++; s.last = w; state.stats[key] = s; save();
}
function voortgang(vak) {
  let tot = 0, goed = 0;
  vak.onderdelen.forEach((od) => vragenVoor(vak, od).forEach((q) => { tot++; const s = state.stats[q.key]; if (s && s.last === "g") goed++; }));
  return { tot, goed, pct: tot ? Math.round((goed / tot) * 100) : 0 };
}

// ---------- geluid bij einde timer ----------
let audio = null;
function piep() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach((t) => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.2, audio.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + t + 0.3);
      o.start(audio.currentTime + t); o.stop(audio.currentTime + t + 0.3);
    });
  } catch (e) {}
}

// ---------- timer ----------
let tick = null;
function stopTimer() { if (tick) clearInterval(tick); tick = null; }
function startTimer(sec, el, onEnd) {
  stopTimer();
  const eind = Date.now() + sec * 1000;
  const upd = () => {
    const rest = Math.max(0, Math.round((eind - Date.now()) / 1000));
    el.textContent = `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, "0")}`;
    el.classList.toggle("bijna", rest <= 60 && rest > 0);
    if (rest === 0) { stopTimer(); el.classList.add("om"); el.textContent = "Tijd om"; piep(); onEnd && onEnd(); }
  };
  upd(); tick = setInterval(upd, 250);
}

// ---------- weergaven ----------
function dagenTot(d) { const n = new Date(); n.setHours(0, 0, 0, 0); return Math.ceil((d - n) / 864e5); }

function home() {
  stopTimer();
  const d = dagenTot(new Date(2027, 6, 12));
  const totSims = state.sims.length;
  app.innerHTML = `
  <header class="kop">
    <div class="eyebrow">Staatsexamen havo 2027 &middot; mondelingen in Zwolle, 12–24 juli</div>
    <h1>Mondeling-trainer</h1>
    <p class="lead">Oefen alle 9 mondelingen met de echte onderdelen, tijden en wegingen uit de DUO-vakinformatie 2027. Antwoord altijd <b>hardop</b>, alsof de examinator tegenover je zit.</p>
  </header>
  <div class="stats">
    <div class="stat"><b>${d > 0 ? d : 0}</b><span>dagen tot 12 juli</span></div>
    <div class="stat"><b>9</b><span>mondelingen</span></div>
    <div class="stat"><b>${totSims}</b><span>proefmondelingen gedaan</span></div>
  </div>
  <a class="kaart examenlink" href="#gids">
    <span class="eyebrow">Begin hier · alle examenstof</span>
    <h3>Leergids</h3>
    <span>Per vak alles wat er op het examen komt, uit de officiële syllabus 2027 en de DUO-vakinformatie: uitleg, begrippen, jaartallen en toetsvragen.</span>
  </a>
  <a class="kaart examenlink" href="#examens">
    <span class="eyebrow">12 mei – 1 juni · 12 schriftelijke examens</span>
    <h3>Schriftelijke examens</h3>
    <span>Rooster, wat er getoetst wordt, quizzen (drogredenen, signaalwoorden, tijdvakken), begrippen, rekentrainer, schrijftrainer en je scores op oude examens.</span>
  </a>
  <section>
    <h2>Kies een mondeling</h2>
    <div class="grid">${VAKKEN.map((v) => {
      const p = voortgang(v);
      return `<a class="vakkaart" href="#vak-${v.id}" style="--vk:${v.kleur}">
        <span class="vnaam">${esc(v.naam)}</span>
        <span class="vmeta">${v.duur} min${v.voorbereiding ? ` + ${v.voorbereiding} min voorbereiding` : ""}</span>
        <span class="pbar"><i style="width:${p.pct}%"></i></span>
        <span class="vmeta">${p.goed} van ${p.tot} vragen beheerst</span></a>`;
    }).join("")}</div>
  </section>
  <section class="kaart">
    <h3>Je boeken invullen</h3>
    <p>Bij Nederlands, Engels en Arabisch gaat een groot deel over je eigen boeken. Vul je titels in, dan krijg je per boek de vragen die de examinator kan stellen.</p>
    <a class="knop" href="#boeken">Boeken invullen</a>
  </section>
  <section class="kaart">
    <h3>Zo werkt het</h3>
    <ul>
      <li><b>Vragen oefenen:</b> je krijgt één vraag. Antwoord hardop, kijk dan naar de antwoordpunten en geef aan of je het wist. Vragen die je niet wist, komen vaker terug.</li>
      <li><b>Proefmondeling:</b> het hele mondeling in de echte volgorde, met een timer per onderdeel. Doe dit vanaf juni 2 à 3 keer per week, liefst met iemand die de vragen voorleest.</li>
      <li>Je voortgang blijft bewaard in deze browser.</li>
    </ul>
    <p class="klein">Bron voor onderdelen, tijden en wegingen: DUO, vakinformatie staatsexamen havo 2027. De antwoordpunten zijn een geheugensteun; leer de stof uit je lesboek.</p>
  </section>`;
}

function vakView(id) {
  stopTimer();
  const v = vakById(id); if (!v) return home();
  const p = voortgang(v);
  app.innerHTML = `
  <a class="terug" href="#">← Alle mondelingen</a>
  <header class="kop" style="--vk:${v.kleur}">
    <div class="eyebrow">Mondeling &middot; ${v.duur} minuten${v.voorbereiding ? ` + ${v.voorbereiding} min voorbereiding` : ""}</div>
    <h1 class="vktitel">${esc(v.naam)}</h1>
    <p>${p.goed} van ${p.tot} vragen beheerst (${p.pct}%)</p>
  </header>
  <a class="knop groot" href="#sim-${v.id}">Start proefmondeling (${v.duur + v.voorbereiding} min)</a>
  ${v.casus ? `<section class="kaart"><h3>Voorbereidingslokaal (${v.voorbereiding} min)</h3><p>${esc(v.casus)}</p></section>` : ""}
  <section>
    <h2>Onderdelen</h2>
    <div class="lijst">${v.onderdelen.map((od) => {
      const qs = vragenVoor(v, od);
      const goed = qs.filter((q) => (state.stats[q.key] || {}).last === "g").length;
      const geenBoeken = od.boeken && !(state.boeken[od.boeken] || []).filter(Boolean).length;
      return `<div class="kaart od">
        <div class="odkop"><h3>${esc(od.naam)}</h3><span class="tag">${od.min} min &middot; weging ${esc(od.weging)}</span></div>
        <p>${esc(od.uitleg)}</p>
        ${geenBoeken ? `<p class="let">Je hebt nog geen boeken ingevuld. <a href="#boeken">Vul ze in</a> voor vragen per boek.</p>` : ""}
        <div class="rij"><a class="knop" href="#oefen-${v.id}-${od.id}">Vragen oefenen</a><span class="klein">${goed} van ${qs.length} beheerst</span></div>
      </div>`;
    }).join("")}</div>
  </section>`;
}

// ----- losse vragen oefenen -----
function oefenView(vid, oid) {
  stopTimer();
  const v = vakById(vid); const od = v && v.onderdelen.find((o) => o.id === oid);
  if (!od) return home();
  const lijst = vragenVoor(v, od);
  const gehad = new Set();
  let q = null, n = 0;
  app.innerHTML = `
  <a class="terug" href="#vak-${v.id}">← ${esc(v.naam)}</a>
  <header class="kop" style="--vk:${v.kleur}"><div class="eyebrow">${esc(v.naam)} &middot; vragen oefenen</div><h1>${esc(od.naam)}</h1></header>
  ${GIDSLINK[v.id + "." + od.id] ? `<a class="knop licht" href="#${GIDSLINK[v.id + "." + od.id]}">Snap je het niet? Lees eerst de uitleg in de leergids</a>` : ""}
  <div class="kaart vraagkaart">
    <div class="eyebrow" id="teller"></div>
    <p class="vraag" id="vraag"></p>
    <button class="knop licht" id="toon">Toon antwoordpunten</button>
    <div class="hint" id="hint" hidden></div>
    <div class="beoordeel" id="beoordeel">
      <span class="klein">Wist je het?</span>
      <button class="knop goed" data-w="g">Ja</button>
      <button class="knop twijfel" data-w="t">Twijfel</button>
      <button class="knop fout" data-w="f">Nee</button>
    </div>
  </div>
  <p class="klein">Antwoord eerst hardop, zonder te kijken. Pas daarna de antwoordpunten openen.</p>`;
  const volgende = () => {
    q = kies(lijst, gehad); gehad.add(q.key); n++;
    $("#teller").textContent = `Vraag ${n} · ${lijst.length} vragen in dit onderdeel`;
    const fv = formulering(q.v); $("#vraag").innerHTML = `<span${dirAttr(fv)}>${esc(fv)}</span>`;
    $("#hint").innerHTML = hintHTML(q.v, q.h); $("#hint").hidden = true;
    if (gehad.size >= lijst.length) gehad.clear();
  };
  $("#toon").onclick = () => { $("#hint").hidden = false; };
  $("#beoordeel").onclick = (e) => { const w = e.target.dataset.w; if (!w) return; beoordeel(q.key, w); volgende(); };
  volgende();
}

// ----- proefmondeling -----
function simView(vid) {
  stopTimer();
  const v = vakById(vid); if (!v) return home();
  const fases = [];
  if (v.voorbereiding) fases.push({ type: "prep", naam: "Voorbereidingslokaal", min: v.voorbereiding });
  v.onderdelen.forEach((od) => fases.push({ type: "od", od, naam: od.naam, min: od.min }));
  let fi = -1, q = null; const gehad = new Set(); let lijst = [];
  app.innerHTML = `
  <a class="terug" href="#vak-${v.id}">← Stoppen</a>
  <header class="kop" style="--vk:${v.kleur}"><div class="eyebrow">Proefmondeling</div><h1>${esc(v.naam)}</h1></header>
  <ol class="fasen">${fases.map((f, i) => `<li id="f${i}">${esc(f.naam)} <span>${f.min} min</span></li>`).join("")}</ol>
  <div class="kaart sim">
    <div class="simkop"><h2 id="fnaam"></h2><div class="timer" id="timer"></div></div>
    <p id="fuitleg"></p>
    <div id="vraagblok" hidden>
      <p class="vraag" id="vraag"></p>
      <button class="knop licht" id="toon">Toon antwoordpunten</button>
      <div class="hint" id="hint" hidden></div>
      <div class="beoordeel" id="beoordeel">
        <span class="klein">Wist je het?</span>
        <button class="knop goed" data-w="g">Ja</button>
        <button class="knop twijfel" data-w="t">Twijfel</button>
        <button class="knop fout" data-w="f">Nee</button>
      </div>
    </div>
    <div class="rij"><button class="knop" id="verder">Start</button></div>
  </div>`;
  const toonVraag = () => {
    q = kies(lijst, gehad); gehad.add(q.key);
    const fv = formulering(q.v); $("#vraag").innerHTML = `<span${dirAttr(fv)}>${esc(fv)}</span>`;
    $("#hint").innerHTML = hintHTML(q.v, q.h); $("#hint").hidden = true;
  };
  const naarFase = (i) => {
    fi = i;
    document.querySelectorAll(".fasen li").forEach((li, j) => { li.className = j < i ? "klaar" : j === i ? "nu" : ""; });
    if (i >= fases.length) return einde();
    const f = fases[i];
    $("#fnaam").textContent = f.naam;
    $("#timer").className = "timer";
    if (f.type === "prep") {
      $("#fuitleg").textContent = v.casus;
      $("#vraagblok").hidden = true;
    } else {
      $("#fuitleg").textContent = f.od.oefening || f.od.uitleg;
      lijst = vragenVoor(v, f.od); gehad.clear();
      $("#vraagblok").hidden = false; toonVraag();
    }
    $("#verder").textContent = i === fases.length - 1 ? "Afronden" : "Volgend onderdeel";
    startTimer(f.min * 60, $("#timer"));
  };
  const einde = () => {
    stopTimer();
    $(".sim").innerHTML = `
      <h2>Klaar</h2>
      <p>Welk cijfer zou je jezelf geven voor dit proefmondeling? Wees streng: zou een examinator het een voldoende geven?</p>
      <div class="rij"><label for="cijfer">Cijfer</label><input id="cijfer" type="number" min="1" max="10" step="0.5" value="6"></div>
      <label for="notitie">Wat ging minder goed? (voor de volgende keer)</label>
      <textarea id="notitie" rows="3"></textarea>
      <div class="rij"><button class="knop" id="bewaar">Bewaar en terug</button></div>`;
    $("#bewaar").onclick = () => {
      state.sims.push({ vak: v.id, datum: new Date().toISOString().slice(0, 10), cijfer: parseFloat($("#cijfer").value) || null, notitie: $("#notitie").value });
      save(); location.hash = `#vak-${v.id}`;
    };
  };
  $("#verder").onclick = () => { piepInit(); naarFase(fi + 1); };
  $("#toon").onclick = () => { $("#hint").hidden = false; };
  $("#beoordeel").onclick = (e) => { const w = e.target.dataset.w; if (!w) return; beoordeel(q.key, w); toonVraag(); };
  $("#fnaam").textContent = "Klaar om te beginnen?";
  $("#fuitleg").textContent = `Dit duurt ${v.duur + v.voorbereiding} minuten. Zet je telefoon op stil. Antwoord hardop. Druk op "Volgend onderdeel" als je eerder klaar bent.`;
}
function piepInit() { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) {} }

// ----- boeken -----
function boekenView() {
  stopTimer();
  const groepen = [
    ["nl", "Nederlands: je 8 romans", 8, "Bijv. Het gouden ei"],
    ["en", "Engels: je romans, toneelstuk en YA/graphic novel", 4, "Bijv. Animal Farm"],
    ["ar", "Arabisch: je 4 boeken", 4, "Bijv. عائد إلى حيفا"],
  ];
  app.innerHTML = `
  <a class="terug" href="#">← Alle mondelingen</a>
  <header class="kop"><div class="eyebrow">Literatuurdossiers</div><h1>Je boeken</h1>
  <p>Vul de titels in van de boeken op je lijst. De trainer maakt er per boek vragen van: thema, perspectief, tijd, personages, titel, genre, periode en je mening.</p></header>
  ${groepen.map(([k, naam, n, vb]) => `
    <section class="kaart"><h3>${naam}</h3>
      <div class="boeken">${Array.from({ length: n }, (_, i) => `<input id="b-${k}-${i}" data-k="${k}" data-i="${i}" placeholder="${esc(vb)}" value="${esc((state.boeken[k] || [])[i] || "")}"${k === "ar" ? ' dir="auto"' : ""}>`).join("")}</div>
    </section>`).join("")}
  <p class="klein" id="opgeslagen">Wordt automatisch bewaard.</p>`;
  app.oninput = (e) => {
    const el = e.target; if (!el.dataset.k) return;
    const arr = state.boeken[el.dataset.k] || []; arr[+el.dataset.i] = el.value.trim(); state.boeken[el.dataset.k] = arr; save();
  };
}

// ---------- router ----------
function route() {
  app.oninput = null;
  const h = location.hash.slice(1);
  let m;
  if (typeof examRoute === "function" && examRoute(h)) { window.scrollTo(0, 0); return; }
  if (typeof gidsRoute === "function" && gidsRoute(h)) { window.scrollTo(0, 0); return; }
  if ((m = h.match(/^vak-(\w+)$/))) vakView(m[1]);
  else if ((m = h.match(/^oefen-(\w+)-(\w+)$/))) oefenView(m[1], m[2]);
  else if ((m = h.match(/^sim-(\w+)$/))) simView(m[1]);
  else if (h === "boeken") boekenView();
  else home();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
