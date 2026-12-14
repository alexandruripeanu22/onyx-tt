/* =========================================================
   ELEMENTE COMUNE TUTUROR PAGINILOR
   Antetul, subsolul, fereastra de autentificare,
   notificările și câteva funcții ajutătoare.
   ========================================================= */

/* Logo: o paletă roșie cu o minge albă */
const LOGO_SVG = `
<svg viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="17" cy="17" r="13" fill="#d7202c"/>
  <circle cx="17" cy="17" r="13" fill="none" stroke="#fff" stroke-width="2"/>
  <rect x="24" y="26" width="6" height="13" rx="2.5" transform="rotate(-45 27 32)" fill="#16181c" stroke="#fff" stroke-width="1.5"/>
  <circle cx="32" cy="9" r="5" fill="#fff"/>
</svg>`;

const PAGINI = [
  { fisier: "index.html", nume: "Acasă" },
  { fisier: "comunitate.html", nume: "Comunitate" },
  { fisier: "echipament.html", nume: "Echipament" },
  { fisier: "recenzii.html", nume: "Forum" },
  { fisier: "evenimente.html", nume: "Evenimente" },
  { fisier: "despre.html", nume: "Despre noi" },
];

function paginaCurenta() {
  const p = location.pathname.split("/").pop();
  return p === "" ? "index.html" : p;
}

/* ---------- Funcții ajutătoare ---------- */
function esc(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function formatPret(lei) {
  return Number(lei).toLocaleString("ro-RO") + " lei";
}

function formatData(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("ro-RO", { day: "numeric", month: "long" });
}

function timpScurs(iso) {
  const zile = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (zile <= 0) return "azi";
  if (zile === 1) return "ieri";
  return `acum ${zile} zile`;
}

function stele(nota) {
  const n = Math.round(nota);
  return `<span class="stele" aria-label="${nota} din 5 stele">${"★".repeat(n)}<span class="stea-goala">${"★".repeat(5 - n)}</span></span>`;
}

function optiuni(lista, selectat, primaEticheta) {
  let html = primaEticheta !== undefined ? `<option value="">${esc(primaEticheta)}</option>` : "";
  lista.forEach((v) => {
    html += `<option value="${esc(v)}" ${v === selectat ? "selected" : ""}>${esc(v)}</option>`;
  });
  return html;
}

function parametruUrl(nume) {
  return new URLSearchParams(location.search).get(nume) || "";
}

/* Iconițe simple pentru categoriile de echipament (când nu există poză) */
function iconCategorie(categorie) {
  const culori = { Lemn: "#b07a3c", Fețe: "#d7202c", "Paletă completă": "#d7202c" };
  const c = culori[categorie] || "#12355b";
  if (["Lemn", "Fețe", "Paletă completă"].includes(categorie)) {
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="44" cy="40" rx="30" ry="33" fill="${c}"/>
      <rect x="38" y="66" width="13" height="30" rx="5" fill="#16181c"/>
      <circle cx="80" cy="22" r="9" fill="#fff" stroke="#c9d1dc"/></svg>`;
  }
  if (["Tricouri", "Pantaloni"].includes(categorie)) {
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M30 18 L42 12 Q50 22 58 12 L70 18 L86 34 L74 44 L70 40 L70 88 L30 88 L30 40 L26 44 L14 34 Z" fill="${c}"/></svg>`;
  }
  if (categorie === "Încălțăminte") {
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M12 60 L14 40 L40 44 Q52 58 72 58 Q88 60 90 72 L90 78 L12 78 Z" fill="${c}"/>
      <rect x="12" y="76" width="78" height="8" rx="3" fill="#16181c"/></svg>`;
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="30" fill="#fff" stroke="${c}" stroke-width="6"/>
    <path d="M30 40 Q50 52 70 40" fill="none" stroke="${c}" stroke-width="3"/></svg>`;
}

/* Desenul unei palete ONYX (fața, spatele care se vede puțin și mânerul cu logo) */
function paletaOnyxSVG(p, latime, culoareFata) {
  // culoareFata înlocuiește fața roșie (upgrade-ul de culoare)
  const c = { ...p.culori };
  if (culoareFata) {
    if (c.fata === "#d7202c") c.fata = culoareFata;
    if (c.spate === "#d7202c") c.spate = culoareFata;
  }
  return `<svg viewBox="0 0 200 260" ${latime ? `width="${latime}"` : ""} role="img" aria-label="Paleta ${esc(p.nume)}">
    <ellipse cx="108" cy="92" rx="74" ry="82" fill="${c.spate}"/>
    <ellipse cx="100" cy="88" rx="74" ry="82" fill="#c8a06a"/>
    <ellipse cx="100" cy="88" rx="70" ry="78" fill="${c.fata}"/>
    <rect x="84" y="158" width="32" height="96" rx="10" fill="${c.maner}"/>
    <rect x="84" y="158" width="32" height="12" fill="${c.accent}"/>
    <text x="100" y="236" transform="rotate(-90 100 236)" fill="#ffffff" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="20" letter-spacing="2">ONYX</text>
  </svg>`;
}

/* Poză mică a paletei (cu desenul ca rezervă dacă poza lipsește) */
function miniPozaOnyx(p) {
  return `<div class="desen-mic poza-mini"><img src="img/onyx/${p.id}.jpg" alt="" onerror="this.remove()">${paletaOnyxSVG(p)}</div>`;
}

/* Bare pentru viteză, efect și control */
function bareValori(v) {
  return ["viteza", "efect", "control"].map((k) => `
    <div class="bara-valoare">
      <span>${INCLINATII_ONYX[k]}</span>
      <span class="bara" role="img" aria-label="${INCLINATII_ONYX[k]} ${v[k]} din 10"><span style="width:${v[k] * 10}%"></span></span>
      <strong>${v[k]}</strong>
    </div>`).join("");
}

/* ---------- Notificare scurtă ---------- */
function notifica(mesaj) {
  let el = document.querySelector(".notificare");
  if (!el) {
    el = document.createElement("div");
    el.className = "notificare";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = mesaj;
  el.classList.add("vizibila");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("vizibila"), 2800);
}

/* ---------- Ferestre (dialog) ---------- */
function deschideDialog(titlu, continutHtml, laDeschidere) {
  let d = document.getElementById("dialog-general");
  if (!d) {
    d = document.createElement("dialog");
    d.id = "dialog-general";
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    document.body.appendChild(d);
  }
  d.innerHTML = `
    <div class="cap-dialog">
      <h2>${esc(titlu)}</h2>
      <button class="inchide" type="button" aria-label="Închide">×</button>
    </div>
    <div class="corp-dialog">${continutHtml}</div>`;
  d.querySelector(".inchide").addEventListener("click", () => d.close());
  d.showModal();
  if (laDeschidere) laDeschidere(d);
  return d;
}

function inchideDialog() {
  const d = document.getElementById("dialog-general");
  if (d && d.open) d.close();
}

/* ---------- Cont (simulat) ---------- */
function utilizatorCurent() {
  return citeste(CHEI.utilizator, null);
}

function initiale(nume) {
  return nume.split(" ").filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join("");
}

function formularAutentificare() {
  return `
    <p>Ai nevoie de un cont ca să postezi anunțuri, recenzii și mesaje pe forum. Durează 10 secunde.</p>
    <form id="form-autentificare" novalidate>
      <div class="camp">
        <label for="a-nume">Numele tău</label>
        <input id="a-nume" name="nume" required placeholder="ex. Andrei Popescu" autocomplete="name">
      </div>
      <div class="camp">
        <label for="a-email">Email</label>
        <input id="a-email" name="email" type="email" required placeholder="nume@exemplu.ro" autocomplete="email">
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="a-oras">Orașul</label>
          <select id="a-oras" name="oras" required>${optiuni(ORASE, "", "Alege orașul")}</select>
        </div>
        <div class="camp">
          <label for="a-nivel">Nivelul de joc</label>
          <select id="a-nivel" name="nivel" required>${optiuni(NIVELURI, "", "Alege nivelul")}</select>
        </div>
      </div>
      <p class="eroare" id="a-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-rosu" type="submit">Intră în cont</button>
      </div>
    </form>`;
}

function ceAutentificare(dupa) {
  const u = utilizatorCurent();
  if (u) { dupa(u); return; }
  deschideDialog("Intră în cont", formularAutentificare(), (d) => {
    d.querySelector("#form-autentificare").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      const date = Object.fromEntries(new FormData(f));
      const eroare = d.querySelector("#a-eroare");
      if (!date.nume.trim() || !/\S+@\S+\.\S+/.test(date.email) || !date.oras || !date.nivel) {
        eroare.textContent = "Completează toate câmpurile, cu o adresă de email validă.";
        eroare.hidden = false;
        return;
      }
      const utilizator = { nume: date.nume.trim(), email: date.email.trim(), oras: date.oras, nivel: date.nivel };
      salveaza(CHEI.utilizator, utilizator);
      inchideDialog();
      afiseazaAntet();
      notifica(`Bine ai venit, ${utilizator.nume.split(" ")[0]}!`);
      if (dupa) dupa(utilizator);
    });
  });
}

/* ---------- SEO pentru paginile generate din JavaScript ----------
   Actualizează titlul, descrierea, adresa canonică și previzualizarea
   la distribuire, și adaugă date structurate (Schema.org) pentru Google. */
function seteazaMeta(selector, atribut, valoare) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    const m = selector.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(atribut, valoare);
}
function seteazaSEO({ titlu, descriere, cale, imagine, date }) {
  const url = SITE.url + (cale || "");
  if (titlu) {
    document.title = titlu;
    seteazaMeta('meta[property="og:title"]', "content", titlu);
  }
  if (descriere) {
    const d = descriere.length > 158 ? descriere.slice(0, 155).replace(/\s+\S*$/, "") + "..." : descriere;
    seteazaMeta('meta[name="description"]', "content", d);
    seteazaMeta('meta[property="og:description"]', "content", d);
  }
  seteazaMeta('link[rel="canonical"]', "href", url);
  seteazaMeta('meta[property="og:url"]', "content", url);
  if (imagine) seteazaMeta('meta[property="og:image"]', "content", SITE.url + imagine);
  (date || []).forEach((obiect) => {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", ...obiect });
    document.head.appendChild(s);
  });
}
function firimituri(lista) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: lista.map(([nume, cale], i) => ({ "@type": "ListItem", position: i + 1, name: nume, item: SITE.url + cale })),
  };
}

/* ---------- Iconița din tab-ul browserului ---------- */
(function () {
  const l = document.createElement("link");
  l.rel = "icon"; l.type = "image/png"; l.href = "img/logo/favicon.png";
  document.head.appendChild(l);
})();

/* ---------- Antet și subsol ---------- */
function afiseazaAntet() {
  const antet = document.getElementById("antet");
  if (!antet) return;
  const curenta = document.body.dataset.pagina || paginaCurenta();
  const u = utilizatorCurent();
  antet.className = "antet";
  const link = (p) => `<li><a href="${p.fisier}" ${p.fisier === curenta ? 'aria-current="page"' : ""}>${p.nume}</a></li>`;
  const stanga = PAGINI.slice(0, 3), dreapta = PAGINI.slice(3);
  antet.innerHTML = `
    <div class="container">
      <button class="buton-meniu" type="button" aria-expanded="false" aria-controls="meniu-principal">
        <span aria-hidden="true">☰</span> Meniu
      </button>
      <nav class="meniu" id="meniu-principal" aria-label="Meniul principal">
        <ul class="meniu-stanga">${stanga.map(link).join("")}</ul>
        <a class="logo" href="index.html"><img src="img/logo/logo-inchis.png" alt="${esc(SITE.nume)}, pagina principală" onerror="this.outerHTML=LOGO_SVG"></a>
        <ul class="meniu-dreapta">${dreapta.map(link).join("")}</ul>
      </nav>
      <div class="antet-cont">
        <a class="buton-cos" href="cos.html" ${curenta === "cos.html" ? 'aria-current="page"' : ""} aria-label="Coșul de cumpărături">
          ${ICON_COS}<span class="numar-cos" id="numar-cos" hidden></span>
        </a>
        ${u
          ? `<a class="buton buton-rosu buton-mic" href="cont.html" ${curenta === "cont.html" ? 'aria-current="page"' : ""}>Contul meu</a>`
          : `<button class="buton buton-rosu buton-mic" type="button" id="buton-intra">Intră în cont</button>`}
      </div>
    </div>`;

  const butonMeniu = antet.querySelector(".buton-meniu");
  const meniu = antet.querySelector(".meniu");
  butonMeniu.addEventListener("click", () => {
    const deschis = meniu.classList.toggle("deschis");
    butonMeniu.setAttribute("aria-expanded", deschis);
  });
  // pe prima pagină antetul e transparent peste arenă și devine închis la derulare
  if (document.body.classList.contains("pagina-acasa")) {
    const verifica = () => antet.classList.toggle("derulat", window.scrollY > 40);
    window.addEventListener("scroll", verifica, { passive: true });
    verifica();
  }
  actualizeazaNumarCos();
  const intra = antet.querySelector("#buton-intra");
  if (intra) intra.addEventListener("click", () => ceAutentificare(() => (location.href = "cont.html")));
}

/* ---------- Coșul de cumpărături ONYX ----------
   Fiecare rând din coș: { id: paleta, culoare, cantitate }.
   Același model în aceeași culoare se adună pe un singur rând. */
const ICON_COS = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 4h2.2l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="20" r="1.5" fill="currentColor"/><circle cx="17.5" cy="20" r="1.5" fill="currentColor"/></svg>';
const MAX_BUCATI_RAND = 5;

function citesteCos() {
  return citeste(CHEI.cos, []);
}

function salveazaCos(cos) {
  salveaza(CHEI.cos, cos);
  actualizeazaNumarCos();
}

function bucatiInCos() {
  return citesteCos().reduce((s, r) => s + r.cantitate, 0);
}

function adaugaInCos(id, culoare = "rosu", cantitate = 1) {
  const cos = citesteCos();
  const rand = cos.find((r) => r.id === id && r.culoare === culoare);
  if (rand) rand.cantitate = Math.min(MAX_BUCATI_RAND, rand.cantitate + cantitate);
  else cos.push({ id, culoare, cantitate: Math.min(MAX_BUCATI_RAND, cantitate) });
  salveazaCos(cos);
}

function actualizeazaNumarCos() {
  const el = document.getElementById("numar-cos");
  if (!el) return;
  const n = bucatiInCos();
  el.textContent = n;
  el.hidden = n === 0;
  el.classList.remove("salt");
  void el.offsetWidth; // repornește animația
  if (n) el.classList.add("salt");
}

/* Mesaj scurt în colțul ecranului, ex. „Adăugat în coș” */
function arataNotificare(html) {
  let n = document.getElementById("notificare");
  if (!n) {
    n = document.createElement("div");
    n.id = "notificare";
    n.className = "notificare";
    n.setAttribute("role", "status");
    document.body.appendChild(n);
  }
  n.innerHTML = html;
  n.classList.add("vizibila");
  clearTimeout(arataNotificare.t);
  arataNotificare.t = setTimeout(() => n.classList.remove("vizibila"), 4000);
}

function afiseazaSubsol() {
  const subsol = document.getElementById("subsol");
  if (!subsol) return;
  subsol.className = "subsol";
  const an = new Date().getFullYear();
  subsol.innerHTML = `
    <div class="container">
      <div class="subsol-coloane">
        <div class="subsol-firma">
          <a class="logo-subsol" href="index.html"><img src="img/logo/logo-inchis.png" alt="${esc(SITE.nume)}"></a>
          <p><strong>${esc(FIRMA.denumire)}</strong><br>
          CUI: ${esc(FIRMA.cui)} · Nr. Reg. Com.: ${esc(FIRMA.regCom)}<br>
          Sediu: ${esc(FIRMA.sediu)}</p>
          <p><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a><br>${esc(SITE.telefon)}</p>
        </div>
        <div>
          <h4>Informații utile</h4>
          <ul>
            <li><a href="legal.html#termeni">Termeni și condiții</a></li>
            <li><a href="legal.html#confidentialitate">Politica de confidențialitate</a></li>
            <li><a href="legal.html#cookies">Politica de cookies</a></li>
            <li><a href="legal.html#livrare">Livrare și plată</a></li>
            <li><a href="legal.html#retur">Retur și garanție</a></li>
          </ul>
        </div>
        <div>
          <h4>Protecția consumatorului</h4>
          <ul>
            <li><a href="https://anpc.ro" target="_blank" rel="noopener">ANPC, Autoritatea Națională pentru Protecția Consumatorilor</a></li>
          </ul>
          <a class="insigna-anpc" href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener" title="Soluționarea alternativă a litigiilor">
            <span class="anpc-sigla">ANPC</span>
            <span><strong>SAL</strong>Soluționarea alternativă a litigiilor</span>
          </a>
        </div>
      </div>
      <div class="subsol-jos">
        <p>© ${an} ${esc(FIRMA.denumire)}. Toate drepturile rezervate.</p>
        <div class="retele" aria-label="Rețele sociale">
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21 7.3c-.1-1.6-.4-3-1.6-4.2S16.8 1.6 15.2 1.5C13.6 1.4 10.4 1.4 8.8 1.5 7.2 1.6 5.8 1.9 4.6 3.1S3.1 5.7 3 7.3c-.1 1.6-.1 4.8 0 6.4.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 4.8.1 6.4 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-4.8 0-6.4z" fill="currentColor"/></svg></a>
          <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M14 8V6c0-.8.2-1.3 1.4-1.3H17V1.2C16.7 1.1 15.6 1 14.4 1 11.8 1 10 2.6 10 5.5V8H7v3.6h3V23h4V11.6h3l.5-3.6H14z" fill="currentColor"/></svg></a>
          <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15V9l5.8 3-5.8 3z" fill="currentColor"/></svg></a>
        </div>
      </div>
      <p class="nota-demo">Proiect pentru materia Marketing Online. Datele firmei, anunțurile, produsele și recenziile afișate inițial sunt exemple demonstrative.</p>
    </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  document.title = document.title.replace("{nume}", SITE.nume);
  document.querySelectorAll("[data-nume-site]").forEach((el) => (el.textContent = SITE.nume));
  afiseazaAntet();
  afiseazaSubsol();
});
