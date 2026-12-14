/* =========================================================
   PAGINA UNEI PALETE ONYX
   produs-onyx.html?id=blitz
   Galerie, preț, alegerea culorii, specificații și recenzii.
   Recenziile pot fi scrise doar de cine e intrat în cont.
   ========================================================= */

const idPaleta = parametruUrl("id");
const paleta = paletaOnyx(idPaleta);
let culoareAleasa = "rosu";

function pozeleProdusului(p) {
  return [`img/onyx/${p.id}.jpg`, `img/onyx/${p.id}-2.jpg`];
}

function distributieNote(lista) {
  return [5, 4, 3, 2, 1].map((n) => {
    const cate = lista.filter((r) => r.nota === n).length;
    const procent = lista.length ? Math.round((cate / lista.length) * 100) : 0;
    return `<div class="rand-nota"><span>${n} ★</span><span class="bara"><span style="width:${procent}%"></span></span><span>${cate}</span></div>`;
  }).join("");
}

function cardRecenzieOnyx(r) {
  return `
    <article class="recenzie">
      <div class="cap">
        <h3>${esc(r.autor)}</h3>
        ${stele(r.nota)}
      </div>
      <p class="meta">Nivel ${esc(r.nivel)} · ${esc(timpScurs(r.creat))}${r.culoare && r.culoare !== "Roșu clasic" ? " · varianta " + esc(r.culoare.toLowerCase()) : ""}${r.verificat ? ' · <span class="client-verificat">✓ Client verificat</span>' : ""}</p>
      <p style="margin:0">${esc(r.text)}</p>
    </article>`;
}

function afiseazaRecenzii() {
  const lista = recenziiOnyx(paleta.id).sort((a, b) => new Date(b.creat) - new Date(a.creat));
  const medie = notaMedieOnyx(paleta.id);
  document.getElementById("zona-recenzii").innerHTML = `
    <div class="sumar-recenzii">
      <div class="medie">
        <span class="nota-mare">${lista.length ? medie.toFixed(1).replace(".", ",") : "-"}</span>
        ${stele(medie)}
        <span>${lista.length} ${lista.length === 1 ? "recenzie" : "recenzii"}</span>
      </div>
      <div class="distributie">${distributieNote(lista)}</div>
      <div class="scrie">
        <p>Ai jucat cu ${esc(paleta.nume)}? Spune-le și altor amatori cum ți se pare.</p>
        <button class="buton buton-rosu" type="button" id="scrie-recenzie">Scrie o recenzie</button>
      </div>
    </div>
    <div class="lista-recenzii-onyx">
      ${lista.length ? lista.map(cardRecenzieOnyx).join("") : '<div class="gol"><strong>Încă nu există recenzii.</strong>Fii primul care scrie una.</div>'}
    </div>`;
  document.querySelector(".nota-produs").innerHTML = `${stele(medie)} <a href="#recenzii">${lista.length} recenzii</a>`;
}

/* Fereastra care apare când nu ești intrat în cont */
function cereAutentificarePentruRecenzie() {
  deschideDialog("Intră în cont ca să scrii o recenzie", `
    <div class="mesaj-autentificare">
      <div class="icon-lacat" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="34" height="34"><rect x="5" y="10" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>
      </div>
      <p>Recenziile pot fi scrise doar din contul tău personal. Așa știm că fiecare părere vine de la un jucător real, iar dacă ai comandat paleta, recenzia ta primește eticheta <strong>„Client verificat”</strong>.</p>
      <p class="ajutor">Nu ai cont? Îl faci în câteva secunde, din aceeași fereastră.</p>
    </div>
    <div class="subsol-dialog">
      <button class="buton buton-contur" type="button" onclick="inchideDialog()">Mai târziu</button>
      <button class="buton buton-rosu" type="button" id="mergi-la-cont">Intră în cont</button>
    </div>`, (d) => {
    d.querySelector("#mergi-la-cont").addEventListener("click", () => {
      ceAutentificare((u) => { afiseazaAntet(); deschideFormularRecenzieOnyx(u); });
    });
  });
}

function deschideFormularRecenzieOnyx(u) {
  const aComandat = DB.toate("comenzi").some((c) => c.autorEmail === u.email && (c.paletaId === paleta.id || (c.produse || []).some((x) => x.paletaId === paleta.id)));
  const steleInput = [5, 4, 3, 2, 1].map((n) => `
    <input type="radio" id="nota-${n}" name="nota" value="${n}">
    <label for="nota-${n}" title="${n} din 5">★<span class="vizual-ascuns">${n} stele</span></label>`).join("");
  deschideDialog(`Recenzie pentru ${paleta.nume}`, `
    <form id="form-recenzie-onyx" novalidate>
      <p style="margin-top:0">Scrii ca <strong>${esc(u.nume)}</strong>${aComandat ? ' · <span class="client-verificat">✓ Client verificat</span>' : ""}</p>
      <fieldset class="camp" style="border:none;padding:0;margin:0 0 14px">
        <legend style="font-weight:600;font-size:.92rem;margin-bottom:4px">Nota ta</legend>
        <div class="alegere-nota">${steleInput}</div>
      </fieldset>
      <div class="camp-dublu">
        <div class="camp">
          <label for="ro-nivel">Nivelul tău</label>
          <select id="ro-nivel" name="nivel">${optiuni(NIVELURI, u.nivel)}</select>
        </div>
        <div class="camp">
          <label for="ro-culoare">Varianta de culoare</label>
          <select id="ro-culoare" name="culoare">${optiuni(CULORI_ONYX.map((c) => c.nume), "Roșu clasic")}</select>
        </div>
      </div>
      <div class="camp">
        <label for="ro-text">Părerea ta</label>
        <textarea id="ro-text" name="text" required maxlength="800" placeholder="Cum sare mingea, cât control ai, cui ai recomanda paleta."></textarea>
        <p class="ajutor">Cel puțin 30 de caractere.</p>
      </div>
      <p class="eroare" id="ro-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
        <button class="buton buton-rosu" type="submit">Publică recenzia</button>
      </div>
    </form>`, (d) => {
    d.querySelector("#form-recenzie-onyx").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = Object.fromEntries(new FormData(e.target));
      const eroare = d.querySelector("#ro-eroare");
      if (!date.nota || date.text.trim().length < 30) {
        eroare.textContent = !date.nota ? "Alege o notă de la 1 la 5 stele." : "Scrie cel puțin 30 de caractere.";
        eroare.hidden = false;
        return;
      }
      const prenume = u.nume.trim().split(/\s+/);
      const autor = prenume[0] + (prenume[1] ? " " + prenume[1][0] + "." : "");
      const toate = recenziiOnyx();
      toate.unshift({
        id: idNou(), paletaId: paleta.id, autor, nivel: date.nivel, nota: Number(date.nota),
        culoare: date.culoare, text: date.text.trim(), creat: new Date().toISOString(),
        verificat: aComandat, autorEmail: u.email,
      });
      salveaza(CHEI.recenziiOnyx, toate);
      inchideDialog();
      afiseazaRecenzii();
      notifica("Mulțumim! Recenzia ta a fost publicată.");
      document.getElementById("recenzii").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function schimbaPozaPrincipala(src, buton) {
  const mare = document.getElementById("poza-mare");
  const img = new Image();
  img.alt = paleta.nume;
  img.onload = () => { mare.innerHTML = ""; mare.appendChild(img); };
  img.onerror = () => { mare.innerHTML = paletaOnyxSVG(paleta); };
  img.src = src;
  document.querySelectorAll(".miniaturi-produs .miniatura").forEach((b) => b.setAttribute("aria-pressed", String(b === buton)));
}

function afiseazaPagina() {
  const zona = document.getElementById("pagina-produs");
  if (!paleta) {
    zona.innerHTML = `<section class="sectiune"><div class="container"><div class="gol"><strong>Paleta nu a fost găsită.</strong>Întoarce-te la <a href="echipament.html?arata=onyx">gama ONYX</a>.</div></div></section>`;
    return;
  }
  seteazaSEO({
    titlu: `${paleta.nume}, paletă de tenis de masă ${STILURI_ONYX[paleta.stil].toLowerCase()} | ${SITE.nume}`,
    descriere: `${paleta.nume}: ${paleta.profil.toLowerCase()}, ${formatPret(paleta.pret)}. ${paleta.descriere}`,
    cale: `produs-onyx.html?id=${paleta.id}`,
    imagine: `img/onyx/${paleta.id}.jpg`,
    date: [
      {
        "@type": "Product",
        name: paleta.nume,
        description: paleta.descriere,
        image: [`${SITE.url}img/onyx/${paleta.id}.jpg`, `${SITE.url}img/onyx/${paleta.id}-2.jpg`],
        sku: `ONYX-${paleta.id.toUpperCase()}`,
        brand: { "@type": "Brand", name: "ONYX" },
        category: "Palete de tenis de masă",
        offers: {
          "@type": "Offer",
          url: `${SITE.url}produs-onyx.html?id=${paleta.id}`,
          priceCurrency: "RON",
          price: paleta.pret,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "RO",
            returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: 30,
          },
        },
      },
      firimituri([["Acasă", ""], ["Echipament", "echipament.html"], ["Palete ONYX", "echipament.html?arata=onyx"], [paleta.nume, `produs-onyx.html?id=${paleta.id}`]]),
    ],
  });
  const p = paleta;
  const alt = paletaOnyx({ blitz: "vortex", vortex: "blitz", pulse: "balance", balance: "pulse", wall: "shadow", shadow: "wall" }[p.id]);
  const poze = pozeleProdusului(p);

  zona.innerHTML = `
    <section class="sectiune produs-onyx">
      <div class="container">
        <nav class="fir-ariadna" aria-label="Unde te afli">
          <a href="index.html">Acasă</a> / <a href="echipament.html">Echipament</a> / <a href="echipament.html?arata=onyx">Palete ONYX</a> / <span>${esc(p.nume)}</span>
        </nav>

        <div class="cap-produs">
          <div class="galerie-produs">
            <div class="poza-mare" id="poza-mare"></div>
            <div class="miniaturi-produs">
              ${poze.map((src, i) => `<button type="button" class="miniatura" data-poza="${src}" aria-pressed="${i === 0}" aria-label="Poza ${i + 1}"><img src="${src}" alt="" onerror="this.parentElement.remove()"></button>`).join("")}
            </div>
          </div>

          <div class="info-produs">
            <span class="eticheta">${STILURI_ONYX[p.stil]} · înclinație ${INCLINATII_ONYX[p.inclinatie].toLowerCase()}</span>
            <h1>${esc(p.nume)}</h1>
            <p class="profil-onyx">${esc(p.profil)}</p>
            <p class="nota-produs"></p>
            <p class="pret-produs" id="pret-produs">${formatPret(p.pret)}</p>
            <p class="ajutor" style="margin-top:-6px">Asamblată, gata de joc, cu husă inclusă. Livrare în 2-3 zile, gratuită peste ${LIVRARE_GRATUITA_PESTE} lei.</p>

            <fieldset class="grup-comanda">
              <legend>Culoarea feței colorate</legend>
              <div class="alegere-culori">
                ${CULORI_ONYX.map((c) => `
                  <label class="alegere-culoare">
                    <input type="radio" name="culoare-produs" value="${c.id}" ${c.id === "rosu" ? "checked" : ""}>
                    <span class="bulina" style="--c:${c.hex}" aria-hidden="true"></span>
                    <span>${esc(c.nume)}<small>${c.id === "rosu" ? "inclus" : "+" + PRET_CULOARE + " lei"}</small></span>
                  </label>`).join("")}
              </div>
              <p class="ajutor">Cealaltă față rămâne neagră. Poza se schimbă după culoarea aleasă.</p>
            </fieldset>

            <div class="butoane-produs">
              <button class="buton buton-rosu" type="button" id="comanda-produs">Comandă acum</button>
              <button class="buton buton-albastru" type="button" id="cos-produs">${ICON_COS} Adaugă în coș</button>
              <a class="buton buton-contur" href="asistent.html">Nu știi dacă ți se potrivește? Fă testul</a>
            </div>
            ${blocGarantie()}
            <h2 class="titlu-mic">Caracteristici de joc</h2>
            ${bareValori(p.valori)}
          </div>
        </div>
      </div>
    </section>

    <section class="sectiune sectiune-alba">
      <div class="container doua-coloane-produs">
        <div>
          <h2>Descriere</h2>
          <p>${esc(p.descriere)}</p>
          <h3>Ți se potrivește dacă</h3>
          <ul class="lista-potrivire">${p.potrivit.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div>
          <h2>Specificații</h2>
          <table class="tabel-specificatii">
            <tr><th>Lemn</th><td>${esc(p.lemn)}</td></tr>
            <tr><th>Fețe</th><td>${esc(p.fete)}</td></tr>
            <tr><th>Grosime burete</th><td>${esc(p.grosime)}</td></tr>
            <tr><th>Greutate</th><td>${esc(p.greutate)}</td></tr>
            <tr><th>Mâner</th><td>Concav (flared)</td></tr>
            <tr><th>Culori</th><td>Negru și roșu, sau negru și ${CULORI_ONYX.slice(1).map((c) => c.nume.toLowerCase()).join(", ")} (+${PRET_CULOARE} lei)</td></tr>
            <tr><th>Nivel recomandat</th><td>Începători și amatori care cunosc deja loviturile de bază</td></tr>
          </table>
        </div>
      </div>
    </section>

    <section class="sectiune" id="recenzii">
      <div class="container">
        <h2>Recenziile clienților</h2>
        <div id="zona-recenzii"></div>
      </div>
    </section>

    <section class="sectiune sectiune-alba">
      <div class="container">
        <h2>Din aceeași familie</h2>
        <div class="alternativa" style="max-width:720px">
          ${miniPozaOnyx(alt)}
          <div>
            <strong>${esc(alt.nume)}, ${esc(alt.profil.toLowerCase())}</strong>
            <span>${formatPret(alt.pret)}. ${alt.inclinatie === "viteza" ? "Același stil, dar mai rapidă." : "Același stil, cu mai mult " + (alt.inclinatie === "efect" ? "efect." : "control.")}</span>
          </div>
          <a class="buton buton-contur buton-mic" href="${linkProdusOnyx(alt.id)}">Vezi paleta</a>
        </div>
      </div>
    </section>`;

  schimbaPozaPrincipala(poze[0], zona.querySelector(".miniatura"));
  afiseazaRecenzii();

  zona.querySelector(".miniaturi-produs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-poza]");
    if (!b) return;
    if (culoareAleasa !== "rosu") {
      // revenim la roșu când se alege din galerie
      culoareAleasa = "rosu";
      zona.querySelector('[name="culoare-produs"][value="rosu"]').checked = true;
      actualizeazaPret();
    }
    schimbaPozaPrincipala(b.dataset.poza, b);
  });

  zona.querySelectorAll('[name="culoare-produs"]').forEach((r) => r.addEventListener("change", () => {
    culoareAleasa = r.value;
    actualizeazaPret();
    afiseazaPozaColorata(document.getElementById("poza-mare"), p, culoareAleasa);
    const btnRosu = [...zona.querySelectorAll(".miniatura")].find((b) => b.dataset.poza === pozaFataRosie(p));
    zona.querySelectorAll(".miniatura").forEach((b) => b.setAttribute("aria-pressed", String(b === btnRosu)));
  }));

  document.getElementById("comanda-produs").addEventListener("click", () => deschideComandaOnyx(p.id, culoareAleasa));
  document.getElementById("cos-produs").addEventListener("click", () => adaugaPaletaInCos(p.id, culoareAleasa));
  zona.addEventListener("click", (e) => {
    if (e.target.id !== "scrie-recenzie") return;
    const u = utilizatorCurent();
    if (u) deschideFormularRecenzieOnyx(u); else cereAutentificarePentruRecenzie();
  });
}

function actualizeazaPret() {
  const extra = culoareAleasa !== "rosu" ? PRET_CULOARE : 0;
  document.getElementById("pret-produs").innerHTML = formatPret(paleta.pret + extra) +
    (extra ? ` <small>include +${PRET_CULOARE} lei pentru ${esc(culoareOnyx(culoareAleasa).nume.toLowerCase())}</small>` : "");
}

document.addEventListener("DOMContentLoaded", afiseazaPagina);
