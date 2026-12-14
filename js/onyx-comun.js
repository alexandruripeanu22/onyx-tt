/* =========================================================
   ONYX: detaliile unei palete și formularul de comandă
   Folosite atât în pagina ONYX, cât și în asistent.
   ========================================================= */

const COST_LIVRARE = 19;            // lei
const LIVRARE_GRATUITA_PESTE = 500; // lei

function paletaOnyx(id) {
  return PALETE_ONYX.find((p) => p.id === id);
}

function culoareOnyx(id) {
  return CULORI_ONYX.find((c) => c.id === id) || CULORI_ONYX[0];
}

function profilSalvat() {
  return citeste(CHEI.profil, null);
}

/* Imaginea paletei: poza din img/onyx/<id>.jpg dacă există,
   altfel desenul SVG. Când pui pozele, ele apar automat. */
function imagineOnyx(p) {
  return `<img src="img/onyx/${p.id}.jpg" alt="${esc(p.nume)}" loading="lazy" onerror="this.remove()">${paletaOnyxSVG(p)}<img class="poza-hover" src="img/onyx/${p.id}-2.jpg" alt="" loading="lazy" onerror="this.remove()">`;
}

/* Galeria din fereastra de detalii: <id>.jpg și <id>-2.jpg.
   Miniaturile apar doar pentru pozele care există. */
function galerieOnyx(p) {
  const poze = [`img/onyx/${p.id}.jpg`, `img/onyx/${p.id}-2.jpg`];
  return `
    <div class="galerie-onyx">
      <div class="desen-onyx">
        <img id="onyx-mare" src="${poze[0]}" alt="${esc(p.nume)}" onerror="this.remove()">${paletaOnyxSVG(p)}
      </div>
      <div class="miniaturi-onyx">
        ${poze.map((src, i) => `<button type="button" class="miniatura" data-poza-onyx="${src}" aria-pressed="${i === 0}" aria-label="Poza ${i + 1}"><img src="${src}" alt="" onerror="this.closest('.miniaturi-onyx').remove()"></button>`).join("")}
      </div>
    </div>`;
}

function bulineCulori(p) {
  return `
    <div class="buline-culori">
      <span>Fața colorată, +${PRET_CULOARE} lei:</span>
      ${CULORI_ONYX.slice(1).map((c) => `<button type="button" class="bulina" style="--c:${c.hex}" title="${esc(c.nume)}" aria-label="Comandă ${esc(p.nume)} cu fața ${esc(c.nume.toLowerCase())}" data-comanda-onyx="${p.id}" data-culoare="${c.id}"></button>`).join("")}
    </div>`;
}

function cardOnyx(p, recomandata) {
  return `
    <article class="card-onyx ${recomandata ? "recomandata" : ""}" id="paleta-${p.id}">
      ${recomandata ? '<span class="eticheta eticheta-promovat eticheta-colt">Recomandată pentru tine</span>' : ""}
      <a class="desen-onyx" href="${linkProdusOnyx(p.id)}" tabindex="-1" aria-hidden="true">${imagineOnyx(p)}</a>
      <div class="corp">
        <span class="eticheta">${STILURI_ONYX[p.stil]} · ${INCLINATII_ONYX[p.inclinatie]}</span>
        <h3><a class="link-titlu" href="${linkProdusOnyx(p.id)}">${esc(p.nume)}</a></h3>
        <p class="nota-card">${stele(notaMedieOnyx(p.id))} <span>${recenziiOnyx(p.id).length} recenzii</span></p>
        <p class="profil-onyx">${esc(p.profil)}</p>
        ${bareValori(p.valori)}
        ${bulineCulori(p)}
        <div class="subsol-card-onyx">
          <span class="pret">${formatPret(p.pret)}</span>
          <a class="buton buton-contur buton-mic" href="${linkProdusOnyx(p.id)}">Detalii</a>
          <button class="buton buton-rosu buton-mic" type="button" data-comanda-onyx="${p.id}">Comandă</button>
        </div>
        <button class="buton buton-albastru buton-mic buton-adauga-cos" type="button" data-cos-onyx="${p.id}">${ICON_COS} Adaugă în coș</button>
      </div>
    </article>`;
}

function blocGarantie() {
  return `
    <div class="garantie">
      <strong>${esc(GARANTIE_ONYX.titlu)}</strong>
      <span>${esc(GARANTIE_ONYX.text)}</span>
    </div>`;
}

/* Pagina proprie a fiecărei palete */
function linkProdusOnyx(id) {
  return `produs-onyx.html?id=${encodeURIComponent(id)}`;
}
function deschideDetaliiOnyx(id) {
  location.href = linkProdusOnyx(id);
}

/* ---------- Poza reală, recolorată în culoarea aleasă ----------
   Folosim poza pe care se vede fața roșie și înlocuim roșul
   cu noua culoare, păstrând luminile și umbrele din poză. */
function pozaFataRosie(p) {
  return p.culori.fata === "#d7202c" ? `img/onyx/${p.id}.jpg` : `img/onyx/${p.id}-2.jpg`;
}

function hexInRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbInHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  return [h, max ? d / max : 0, max];
}
function hsvInRgb(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

const _pozeRecolorate = {};
function pozaRecolorata(p, culoareId) {
  const src = pozaFataRosie(p);
  if (!culoareId || culoareId === "rosu") return Promise.resolve(src);
  const cheie = p.id + ":" + culoareId;
  if (_pozeRecolorate[cheie]) return _pozeRecolorate[cheie];
  // dacă există o poză făcută special pentru culoare (ex. blitz-verde.jpg), o folosim pe ea
  const pozaProprie = `img/onyx/${p.id}-${culoareId}.jpg`;
  _pozeRecolorate[cheie] = new Promise((gata, esec) => {
    const test = new Image();
    test.onload = () => gata(pozaProprie);
    test.onerror = () => recoloreaza(gata, esec);
    test.src = pozaProprie;
  });
  return _pozeRecolorate[cheie];

  function recoloreaza(gata, esec) {
    const img = new Image();
    img.onload = () => {
      try {
        const lat = Math.min(900, img.naturalWidth);
        const inal = Math.round(img.naturalHeight * lat / img.naturalWidth);
        const cv = document.createElement("canvas");
        cv.width = lat; cv.height = inal;
        const cx = cv.getContext("2d");
        cx.drawImage(img, 0, 0, lat, inal);
        const date = cx.getImageData(0, 0, lat, inal);
        const px = date.data;
        const [ht, st, vt] = rgbInHsv(...hexInRgb(culoareOnyx(culoareId).hex));
        for (let i = 0; i < px.length; i += 4) {
          const [h, s, v] = rgbInHsv(px[i], px[i + 1], px[i + 2]);
          const eRosu = (h < 22 || h > 335) && s > 0.42 && v > 0.18;
          if (!eRosu) continue;
          // cât de „roșu” e pixelul: margini mai moi
          const forta = Math.min(1, (s - 0.42) / 0.2);
          const [r, g, b] = hsvInRgb(ht, Math.min(1, st * (0.6 + 0.4 * s)), Math.min(1, vt * Math.min(1.15, v / 0.78)));
          px[i] = px[i] * (1 - forta) + r * forta;
          px[i + 1] = px[i + 1] * (1 - forta) + g * forta;
          px[i + 2] = px[i + 2] * (1 - forta) + b * forta;
        }
        cx.putImageData(date, 0, 0);
        gata(cv.toDataURL("image/jpeg", 0.88));
      } catch (e) { esec(e); } // de ex. pagina deschisă direct din fișier, fără Live Server
    };
    img.onerror = esec;
    img.src = src;
  }
}

/* Pune într-un <img> poza paletei în culoarea aleasă.
   Dacă poza lipsește, afișează desenul. */
function afiseazaPozaColorata(container, p, culoareId) {
  const hex = culoareOnyx(culoareId).hex;
  const desen = () => { container.innerHTML = paletaOnyxSVG(p, null, hex); };
  pozaRecolorata(p, culoareId)
    .then((src) => {
      const img = new Image();
      img.alt = `${p.nume}, negru și ${culoareOnyx(culoareId).nume.toLowerCase()}`;
      img.onload = () => { container.innerHTML = ""; container.appendChild(img); };
      img.onerror = desen;
      img.src = src;
    })
    .catch(desen); // recolorarea nu merge dacă pagina e deschisă direct din fișier (fără Live Server)
}

/* ---------- Recenziile paletelor ONYX ---------- */
function recenziiOnyx(id) {
  let toate = citeste(CHEI.recenziiOnyx, null);
  if (!toate) { toate = recenziiOnyxDemo(); salveaza(CHEI.recenziiOnyx, toate); }
  return id ? toate.filter((r) => r.paletaId === id) : toate;
}

function recenziiOnyxDemo() {
  const zile = (n) => new Date(Date.now() - n * 86400000).toISOString();
  const r = (paletaId, autor, nivel, nota, text, n, verificat) =>
    ({ id: idNou(), paletaId, autor, nivel, nota, text, creat: zile(n), verificat, autorEmail: "demo@exemplu.ro" });
  return [
    r("blitz", "Andrei M.", "Avansat", 5, "Foarte rapidă pentru banii ăștia. Loviturile plate ies tari și joase. Am avut nevoie de câteva antrenamente ca să mă obișnuiesc cu viteza.", 6, true),
    r("blitz", "Cristian P.", "Hobby", 4, "Îmi place la atac, dar la blocaj trebuie să fiu atent, mingea pleacă repede. Pentru cine vine de la o paletă de magazin poate fi prea mult la început.", 21, true),
    r("vortex", "Ioana D.", "Avansat", 5, "Fețele prind foarte bine mingea, top-spinul are mult efect. Cea mai bună alegere din gamă pentru mine.", 9, true),
    r("vortex", "Mihai S.", "Hobby", 4, "Efect mult și control bun. Greutatea e ok, nu obosește mâna după o oră de joc.", 30, false),
    r("pulse", "Radu T.", "Hobby", 5, "Am trecut de la o paletă din set și diferența e mare. Pot ataca, dar nu greșesc atât de des.", 4, true),
    r("pulse", "Elena V.", "Începător", 4, "Echilibrată, o recomand pentru cine joacă de câteva luni. Husa e de calitate.", 17, true),
    r("balance", "George I.", "Începător", 5, "Prima mea paletă serioasă. Mingea stă pe masă mult mai des decât înainte.", 3, true),
    r("balance", "Ana C.", "Hobby", 4, "Foarte iertătoare la greșeli. Dacă vrei să ataci tare, s-ar putea să ți se pară lentă.", 25, false),
    r("wall", "Vlad N.", "Hobby", 5, "Blochez aproape orice. Exact ce căutam pentru stilul meu de joc, care e mai mult de apărare.", 11, true),
    r("wall", "Sorin B.", "Fost legitimat", 4, "Control excelent, viteză mică, cum era de așteptat. Pentru apărători e o alegere foarte bună la prețul ăsta.", 40, true),
    r("shadow", "Daniel R.", "Avansat", 5, "Tăieturile au mult efect, adversarii pun des mingea în fileu. Foarte mulțumit.", 8, true),
    r("shadow", "Florin G.", "Hobby", 4, "Bună pentru jocul de departe de masă. Mi-ar fi plăcut să fie puțin mai ușoară.", 33, false),
  ];
}

function notaMedieOnyx(id) {
  const l = recenziiOnyx(id);
  return l.length ? l.reduce((s, x) => s + x.nota, 0) / l.length : 0;
}

function totalComanda(p, cantitate, culoareId, extraIds) {
  const pretBucata = p.pret + (culoareId && culoareId !== "rosu" ? PRET_CULOARE : 0);
  const palete = pretBucata * cantitate;
  const extra = EXTRA_ONYX.filter((x) => extraIds.includes(x.id));
  const sumaExtra = extra.reduce((s, x) => s + x.pret, 0);
  const economie = extra.reduce((s, x) => s + (x.pretNormal - x.pret), 0);
  const subtotal = palete + sumaExtra;
  const livrare = subtotal >= LIVRARE_GRATUITA_PESTE ? 0 : COST_LIVRARE;
  return { pretBucata, palete, sumaExtra, economie, subtotal, livrare, total: subtotal + livrare, extra };
}

function deschideComandaOnyx(id, culoareInitiala) {
  const p = paletaOnyx(id);
  const u = utilizatorCurent();
  const culoareStart = culoareOnyx(culoareInitiala).id;
  deschideDialog(`Comandă ${p.nume}`, `
    <form id="form-comanda" novalidate>
      <div class="rezumat-comanda">
        <div class="poza-comanda" id="previzualizare"></div>
        <div>
          <strong>${esc(p.nume)}</strong><br>
          <span style="color:var(--text-slab)">${esc(p.profil)} · asamblată, cu husă</span>
        </div>
        <div style="margin-left:auto">
          <label for="o-cantitate">Bucăți</label>
          <select id="o-cantitate" name="cantitate" style="width:80px">
            <option>1</option><option>2</option><option>3</option>
          </select>
        </div>
      </div>

      <fieldset class="grup-comanda">
        <legend>Culoarea feței colorate</legend>
        <div class="alegere-culori">
          ${CULORI_ONYX.map((c) => `
            <label class="alegere-culoare">
              <input type="radio" name="culoare" value="${c.id}" ${c.id === culoareStart ? "checked" : ""}>
              <span class="bulina" style="--c:${c.hex}" aria-hidden="true"></span>
              <span>${esc(c.nume)}<small>${c.id === "rosu" ? "inclus" : "+" + PRET_CULOARE + " lei"}</small></span>
            </label>`).join("")}
        </div>
        <p class="ajutor">Cealaltă față rămâne neagră. Combinațiile cu negru sunt permise și în concursuri.</p>
      </fieldset>

      <fieldset class="grup-comanda">
        <legend>Adaugă la comandă, cu reducere</legend>
        ${EXTRA_ONYX.map((x) => `
          <label class="optiune-extra">
            <input type="checkbox" name="extra" value="${x.id}">
            <span>${esc(x.nume)}</span>
            <span class="pret-extra"><s>${formatPret(x.pretNormal)}</s> <strong>${formatPret(x.pret)}</strong></span>
          </label>`).join("")}
      </fieldset>

      <div class="camp-dublu">
        <div class="camp">
          <label for="o-nume">Nume și prenume</label>
          <input id="o-nume" name="nume" required autocomplete="name" value="${esc(u ? u.nume : "")}">
        </div>
        <div class="camp">
          <label for="o-telefon">Telefon</label>
          <input id="o-telefon" name="telefon" type="tel" required autocomplete="tel" placeholder="07xx xxx xxx">
        </div>
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="o-email">Email</label>
          <input id="o-email" name="email" type="email" required autocomplete="email" value="${esc(u ? u.email : "")}">
        </div>
        <div class="camp">
          <label for="o-oras">Oraș</label>
          <select id="o-oras" name="oras">${optiuni(ORASE, u ? u.oras : "București")}</select>
        </div>
      </div>
      <div class="camp">
        <label for="o-adresa">Adresa de livrare</label>
        <input id="o-adresa" name="adresa" required autocomplete="street-address" placeholder="Strada, numărul, blocul, apartamentul">
      </div>
      <fieldset class="camp" style="border:none;padding:0;margin:0 0 14px">
        <legend style="font-weight:600;font-size:.92rem;margin-bottom:6px">Plata</legend>
        <label class="optiune-plata"><input type="radio" name="plata" value="Ramburs la curier" checked> Ramburs, la curier</label>
        <label class="optiune-plata"><input type="radio" name="plata" value="Card la livrare"> Card, la livrare</label>
      </fieldset>
      <div class="total-comanda" id="total-comanda" aria-live="polite"></div>
      ${blocGarantie()}
      <p class="ajutor">Comanda este simulată în acest proiect: nu se plătește și nu se livrează nimic.</p>
      <p class="eroare" id="o-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
        <button class="buton buton-rosu" type="submit">Plasează comanda</button>
      </div>
    </form>`, (d) => {
    const form = d.querySelector("#form-comanda");
    const alegeri = () => ({
      cant: Number(form.cantitate.value),
      culoare: form.querySelector('[name="culoare"]:checked').value,
      extra: [...form.querySelectorAll('[name="extra"]:checked')].map((x) => x.value),
    });
    const actualizeaza = () => {
      const a = alegeri();
      const t = totalComanda(p, a.cant, a.culoare, a.extra);
      if (actualizeaza.culoare !== a.culoare) {
        actualizeaza.culoare = a.culoare;
        afiseazaPozaColorata(d.querySelector("#previzualizare"), p, a.culoare);
      }
      d.querySelector("#total-comanda").innerHTML = `
        <span>${a.cant} × ${esc(p.nume)}${a.culoare !== "rosu" ? ", " + esc(culoareOnyx(a.culoare).nume.toLowerCase()) : ""}</span><span>${formatPret(t.palete)}</span>
        ${t.extra.map((x) => `<span>${esc(x.nume)}</span><span>${formatPret(x.pret)}</span>`).join("")}
        <span>Livrare</span><span>${t.livrare ? formatPret(t.livrare) : "gratuită"}</span>
        ${t.economie ? `<span class="economie">Economisești</span><span class="economie">${formatPret(t.economie)}</span>` : ""}
        <strong>Total</strong><strong>${formatPret(t.total)}</strong>`;
    };
    actualizeaza();
    form.addEventListener("change", actualizeaza);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const date = Object.fromEntries(new FormData(form));
      const probleme = [];
      if (!date.nume.trim()) probleme.push("numele");
      if (date.telefon.replace(/\D/g, "").length < 10) probleme.push("un telefon de 10 cifre");
      if (!/\S+@\S+\.\S+/.test(date.email)) probleme.push("un email valid");
      if (date.adresa.trim().length < 8) probleme.push("adresa completă");
      const eroare = d.querySelector("#o-eroare");
      if (probleme.length) {
        eroare.textContent = "Mai trebuie: " + probleme.join(", ") + ".";
        eroare.hidden = false;
        return;
      }
      const a = alegeri();
      const t = totalComanda(p, a.cant, a.culoare, a.extra);
      const culoare = culoareOnyx(a.culoare);
      const numar = "ONX-" + Date.now().toString().slice(-6);
      DB.adauga("comenzi", {
        numar, paletaId: p.id, paleta: p.nume, cantitate: a.cant,
        culoare: culoare.nume, extra: t.extra.map((x) => x.nume), total: t.total,
        nume: date.nume.trim(), telefon: date.telefon, email: date.email.trim(),
        oras: date.oras, adresa: date.adresa.trim(), plata: date.plata,
        status: "Plasată", autorEmail: u ? u.email : date.email.trim(),
      });
      deschideDialog("Comanda a fost plasată", `
        <div class="confirmare">
          <h3>Mulțumim, ${esc(date.nume.split(" ")[0])}!</h3>
          <p>Comanda <strong>${numar}</strong> pentru ${a.cant} × ${esc(p.nume)} (negru și ${esc(culoare.nume.toLowerCase())})${t.extra.length ? ", plus " + t.extra.map((x) => esc(x.nume.toLowerCase())).join(", ") : ""} a fost înregistrată.
          Total: <strong>${formatPret(t.total)}</strong>, plata ${esc(date.plata.toLowerCase())}.</p>
          <p style="margin:0">Livrare estimată în 2-3 zile lucrătoare la adresa din ${esc(date.oras)}. Ai ${GARANTIE_ONYX.zile} de zile să o încerci.
          ${u ? 'Comanda apare și în <a href="cont.html">contul tău</a>.' : ""}</p>
        </div>
        <div class="subsol-dialog"><button class="buton buton-negru" type="button" onclick="inchideDialog()">Închide</button></div>`);
    });
  });
}

/* Butoanele „Detalii”, „Comandă” și bulinele de culoare de pe carduri */
function activeazaCarduriOnyx(container) {
  container.addEventListener("click", (e) => {
    const det = e.target.closest("[data-detalii-onyx]");
    if (det) { deschideDetaliiOnyx(det.dataset.detaliiOnyx); return; }
    const cos = e.target.closest("[data-cos-onyx]");
    if (cos) { adaugaPaletaInCos(cos.dataset.cosOnyx, "rosu"); return; }
    const com = e.target.closest("[data-comanda-onyx]");
    if (com) deschideComandaOnyx(com.dataset.comandaOnyx, com.dataset.culoare);
  });
}

/* ---------- Coșul ---------- */
function adaugaPaletaInCos(id, culoare) {
  const p = paletaOnyx(id);
  adaugaInCos(id, culoare || "rosu");
  const c = culoareOnyx(culoare);
  arataNotificare(`
    <span>${ICON_COS}</span>
    <span><strong>${esc(p.nume)}</strong> (negru și ${esc(c.nume.toLowerCase())}) a fost adăugată în coș.</span>
    <a class="buton buton-rosu buton-mic" href="cos.html">Vezi coșul</a>`);
}

/* Prețurile din coș: fiecare rând, extra-urile bifate, livrarea și totalul */
function totalCos(cos, extraIds) {
  const randuri = cos.map((r) => {
    const p = paletaOnyx(r.id);
    if (!p) return null;
    const pretBucata = p.pret + (r.culoare !== "rosu" ? PRET_CULOARE : 0);
    return { ...r, p, culoareObj: culoareOnyx(r.culoare), pretBucata, suma: pretBucata * r.cantitate };
  }).filter(Boolean);
  const palete = randuri.reduce((s, r) => s + r.suma, 0);
  const extra = EXTRA_ONYX.filter((x) => (extraIds || []).includes(x.id));
  const sumaExtra = extra.reduce((s, x) => s + x.pret, 0);
  const economie = extra.reduce((s, x) => s + (x.pretNormal - x.pret), 0);
  const subtotal = palete + sumaExtra;
  const livrare = !randuri.length || subtotal >= LIVRARE_GRATUITA_PESTE ? 0 : COST_LIVRARE;
  return { randuri, palete, extra, sumaExtra, economie, subtotal, livrare, total: subtotal + livrare,
    bucati: randuri.reduce((s, r) => s + r.cantitate, 0) };
}
