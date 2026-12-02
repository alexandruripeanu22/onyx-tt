/* =========================================================
   ASISTENTUL ONYX
   Un asistent ghidat, pe bază de reguli. Fiecare răspuns
   adaugă puncte la stil (ofensiv / allround / defensiv)
   și la înclinație (viteză / efect / control).
   La final recomandă una dintre cele 6 palete ONYX.
   ========================================================= */

const INTREBARI = [
  {
    text: "Salut! Hai să vedem ce fel de jucător ești. De cât timp joci tenis de masă?",
    variante: [
      { text: "De mai puțin de 6 luni", puncte: { allround: 2, control: 2 }, incepator: true },
      { text: "Între 6 luni și 2 ani", puncte: { allround: 1 } },
      { text: "De peste 2 ani", puncte: {} },
      { text: "Am fost legitimat la un club", puncte: { ofensiv: 1 } },
    ],
  },
  {
    text: "Unde stai de obicei în timpul unui schimb?",
    variante: [
      { text: "Lipit de masă", puncte: { ofensiv: 2, viteza: 1 } },
      { text: "La un pas în spatele mesei", puncte: { allround: 2 } },
      { text: "Departe de masă, la 2-3 metri", puncte: { defensiv: 2, efect: 1 } },
    ],
  },
  {
    text: "Cum câștigi cele mai multe puncte?",
    variante: [
      { text: "Atac primul și închei repede", puncte: { ofensiv: 2, viteza: 1 } },
      { text: "Construiesc punctul și atac când apare ocazia", puncte: { allround: 2, efect: 1 } },
      { text: "Returnez tot până greșește adversarul", puncte: { defensiv: 2, control: 1 } },
    ],
  },
  {
    text: "Care e lovitura ta preferată?",
    variante: [
      { text: "Lovitura plată, tare (smash)", puncte: { ofensiv: 1, viteza: 3 } },
      { text: "Top-spinul, cu mult efect", puncte: { ofensiv: 1, efect: 3 } },
      { text: "Blocajul și împingerea", puncte: { allround: 1, control: 3 } },
      { text: "Tăietura de departe", puncte: { defensiv: 2, efect: 2 } },
    ],
  },
  {
    text: "Dacă ar fi să alegi un singur lucru la paletă, ce ar fi?",
    variante: [
      { text: "Viteză: mingea să plece ca din pușcă", puncte: { viteza: 3 } },
      { text: "Efect: mingea să sară ciudat", puncte: { efect: 3 } },
      { text: "Control: să pun mingea unde vreau", puncte: { control: 3 } },
      { text: "Echilibru: puțin din toate", puncte: { allround: 2, control: 1 } },
    ],
  },
  {
    text: "Cum pierzi cele mai multe puncte?",
    variante: [
      { text: "Mingea îmi iese în afara mesei", puncte: { control: 2 } },
      { text: "Mingea îmi rămâne în fileu", puncte: { viteza: 2 } },
      { text: "Adversarul îmi atacă ușor retururile", puncte: { efect: 2 } },
      { text: "Nu știu sigur", puncte: { allround: 1 } },
    ],
  },
  {
    text: "Ultima întrebare: ce simți într-un schimb lung, de 10 lovituri?",
    variante: [
      { text: "Îmi pierd răbdarea și vreau să lovesc tare", puncte: { ofensiv: 1, viteza: 1 } },
      { text: "Mă simt bine, așa îmi place", puncte: { defensiv: 1, control: 1 } },
      { text: "Depinde de adversar", puncte: { allround: 1 } },
    ],
  },
];

let raspunsuri = []; // indexul variantei alese la fiecare întrebare

/* ---------- Calculul rezultatului ---------- */
function calculeaza(alegeri) {
  const s = { ofensiv: 0, allround: 0, defensiv: 0, viteza: 0, efect: 0, control: 0 };
  let incepator = false;
  alegeri.forEach((idx, i) => {
    const v = INTREBARI[i].variante[idx];
    Object.entries(v.puncte).forEach(([k, n]) => (s[k] += n));
    if (v.incepator) incepator = true;
  });

  // stilul cu cele mai multe puncte; la egalitate câștigă allround (mai sigur pentru un amator)
  const ordine = ["allround", "ofensiv", "defensiv"];
  const stil = ordine.reduce((a, b) => (s[b] > s[a] ? b : a));

  // înclinația: viteză față de efect/control
  let id;
  if (stil === "ofensiv") id = s.viteza > s.efect ? "blitz" : "vortex";
  else if (stil === "allround") id = s.viteza > Math.max(s.efect, s.control) ? "pulse" : "balance";
  else id = s.control >= s.efect ? "wall" : "shadow";

  // un începător care iese atacant de viteză primește Pulse: viteză, dar mai iertătoare
  let nota = "";
  if (incepator && id === "blitz") {
    id = "pulse";
    nota = "Ai un stil de atacant de viteză, dar joci de puțin timp. Îți recomandăm Pulse, care e rapidă, dar te iartă mai mult la greșeli. Când te simți sigur pe lovituri, poți trece la Blitz.";
  }

  // alternativa: cealaltă paletă din același stil
  const perechi = { blitz: "vortex", vortex: "blitz", pulse: "balance", balance: "pulse", wall: "shadow", shadow: "wall" };
  const alternativa = nota ? "blitz" : perechi[id];

  const totalStil = s.ofensiv + s.allround + s.defensiv || 1;
  const totalIncl = s.viteza + s.efect + s.control || 1;
  return {
    paletaId: id, alternativaId: alternativa, stil, nota, scoruri: s,
    procente: {
      ofensiv: Math.round((s.ofensiv / totalStil) * 100),
      allround: Math.round((s.allround / totalStil) * 100),
      defensiv: Math.round((s.defensiv / totalStil) * 100),
      viteza: Math.round((s.viteza / totalIncl) * 100),
      efect: Math.round((s.efect / totalIncl) * 100),
      control: Math.round((s.control / totalIncl) * 100),
    },
  };
}

const EXPLICATII_STIL = {
  ofensiv: "Îți place să iei inițiativa și să închei punctul repede. Joci aproape de masă și cauți lovitura de atac.",
  allround: "Ești undeva la mijloc: ataci când ai ocazia și te aperi când trebuie. E stilul cel mai flexibil.",
  defensiv: "Ai răbdare și câștigi punctele prin siguranță. Lași adversarul să riște și să greșească.",
};

/* ---------- Afișarea conversației ---------- */
function bulaAsistent(html) {
  return `<div class="bula bula-asistent">${html}</div>`;
}
function bulaJucator(text) {
  return `<div class="bula bula-jucator">${esc(text)}</div>`;
}

/* animăm doar ultimele mesaje, nu toată conversația */
function marcheazaNoi(conv, n) {
  [...conv.children].slice(-n).forEach((b) => b.classList.add("noua"));
}

function afiseaza() {
  const conv = document.getElementById("conversatie");
  const zona = document.getElementById("raspunsuri");
  const pas = raspunsuri.length;

  let html = "";
  for (let i = 0; i < pas; i++) {
    html += bulaAsistent(esc(INTREBARI[i].text));
    html += bulaJucator(INTREBARI[i].variante[raspunsuri[i]].text);
  }

  document.getElementById("bara-progres").style.width = (pas / INTREBARI.length) * 100 + "%";
  document.getElementById("reia").hidden = pas === 0;

  if (pas < INTREBARI.length) {
    html += bulaAsistent(esc(INTREBARI[pas].text));
    conv.innerHTML = html;
    marcheazaNoi(conv, pas > 0 ? 2 : 1);
    document.getElementById("stare-asistent").textContent = `Întrebarea ${pas + 1} din ${INTREBARI.length}`;
    zona.innerHTML = `
      <div class="variante">
        ${INTREBARI[pas].variante.map((v, i) => `<button class="varianta" type="button" data-varianta="${i}">${esc(v.text)}</button>`).join("")}
      </div>
      ${pas > 0 ? '<button class="buton-text" type="button" id="inapoi">← Înapoi la întrebarea anterioară</button>' : ""}`;
    const prima = zona.querySelector(".varianta");
    if (pas > 0 && prima) prima.focus({ preventScroll: true });
  } else {
    const r = calculeaza(raspunsuri);
    const p = paletaOnyx(r.paletaId);
    const alt = paletaOnyx(r.alternativaId);
    salveaza(CHEI.profil, {
      paletaId: p.id, profil: p.profil, stil: r.stil, inclinatie: p.inclinatie,
      procente: r.procente, data: new Date().toISOString(),
    });
    document.getElementById("stare-asistent").textContent = "Gata, am rezultatul";
    html += bulaAsistent(`Mulțumesc! Pe baza răspunsurilor tale, ești un <strong>${esc(p.profil.toLowerCase())}</strong>.`);
    conv.innerHTML = html;
    marcheazaNoi(conv, 2);
    zona.innerHTML = rezultatHtml(r, p, alt);
  }
  conv.lastElementChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function bara(eticheta, procent, clasa) {
  return `<div class="bara-valoare"><span>${eticheta}</span><span class="bara ${clasa || ""}"><span style="width:${procent}%"></span></span><strong>${procent}%</strong></div>`;
}

function rezultatHtml(r, p, alt) {
  return `
    <div class="rezultat-asistent">
      <div class="profil-rezultat">
        <span class="eticheta eticheta-promovat">Profilul tău</span>
        <h2>${esc(p.profil)}</h2>
        <p>${EXPLICATII_STIL[r.stil]}</p>
        <h3>Stilul tău</h3>
        ${bara("Ofensiv", r.procente.ofensiv, "bara-rosie")}
        ${bara("Allround", r.procente.allround, "bara-rosie")}
        ${bara("Defensiv", r.procente.defensiv, "bara-rosie")}
        <h3>Ce cauți la o paletă</h3>
        ${bara("Viteză", r.procente.viteza)}
        ${bara("Efect", r.procente.efect)}
        ${bara("Control", r.procente.control)}
      </div>

      <div class="paleta-rezultat">
        <span class="eticheta">Paleta recomandată</span>
        <div class="desen-onyx">${imagineOnyx(p)}</div>
        <h3>${esc(p.nume)}</h3>
        <p>${esc(p.descriere)}</p>
        ${r.nota ? `<p class="nota-asistent">${esc(r.nota)}</p>` : ""}
        ${bareValori(p.valori)}
        <p class="pret-mare">${formatPret(p.pret)}</p>
        <div class="butoane-rezultat">
          <button class="buton buton-rosu" type="button" data-comanda-onyx="${p.id}">Comandă ${esc(p.nume)}</button>
          <a class="buton buton-contur" href="${linkProdusOnyx(p.id)}">Vezi pagina paletei</a>
        </div>
      </div>
    </div>

    <div class="alternativa">
      ${miniPozaOnyx(alt)}
      <div>
        <strong>Te tentează altceva? ${esc(alt.nume)}</strong>
        <span>${esc(alt.profil)}, ${formatPret(alt.pret)}. ${alt.inclinatie === "viteza" ? "Aceeași familie, dar mai rapidă." : "Aceeași familie, cu mai mult " + (alt.inclinatie === "efect" ? "efect." : "control.")}</span>
      </div>
      <a class="buton buton-contur buton-mic" href="${linkProdusOnyx(alt.id)}">Vezi paleta</a>
    </div>
    <p style="text-align:center;margin-top:18px"><a href="echipament.html?arata=onyx">Vezi toată gama ONYX</a> · rezultatul a fost salvat${utilizatorCurent() ? ' și în <a href="cont.html">contul tău</a>' : ""}</p>`;
}

document.addEventListener("DOMContentLoaded", () => {
  afiseaza();
  const zona = document.getElementById("raspunsuri");
  activeazaCarduriOnyx(zona);

  zona.addEventListener("click", (e) => {
    const v = e.target.closest("[data-varianta]");
    if (v) { raspunsuri.push(Number(v.dataset.varianta)); afiseaza(); return; }
    if (e.target.id === "inapoi") { raspunsuri.pop(); afiseaza(); }
  });
  document.getElementById("reia").addEventListener("click", () => { raspunsuri = []; afiseaza(); });
});
