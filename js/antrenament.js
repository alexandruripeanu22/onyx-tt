/* =========================================================
   PAGINA UNUI PROGRAM DE ANTRENAMENT
   antrenament.html?id=copii-initiere
   Orar, locație, prețuri, pachete, antrenori, sală,
   antrenamente private și înscrierea la ședința gratuită.
   ========================================================= */

const program = programAntrenament(parametruUrl("id"));

const INTREBARI_FRECVENTE = [
  ["Ce trebuie să aduc la primul antrenament?", "Echipament de sport, încălțăminte de sală curată și o sticlă cu apă. Paleta ți-o împrumutăm noi la primele ședințe."],
  ["Ce se întâmplă dacă lipsesc de la o ședință?", "Cu abonament, poți recupera ședința în aceeași lună, la altă grupă de același nivel, dacă sunt locuri."],
  ["Cum se plătește?", "Ședința se plătește la sală, cash sau cu cardul. Abonamentul se plătește la începutul lunii și e valabil 30 de zile."],
  ["Pot trece la altă grupă?", "Da. Antrenorul îți spune când ești pregătit pentru grupa următoare și te mută fără costuri în plus."],
];

function cardAntrenorMare(a) {
  return `
    <article class="card-antrenor">
      ${pozaAntrenor(a, "mare")}
      <div>
        <h3>${esc(a.nume)}</h3>
        <p class="rol-antrenor">${esc(a.rol)} · ${esc(a.experienta)}</p>
        <ul class="performante">${a.performante.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p>${esc(a.descriere)}</p>
      </div>
    </article>`;
}

function deschideInscriere(p, tipCerere) {
  const u = utilizatorCurent();
  const copii = p.public === "copii";
  const titluDialog = { gratuit: "Rezervă ședința gratuită", sedinta: "Înscrie-te la o ședință", abonament: "Înscrie-te cu abonament lunar" }[tipCerere] || "Înscrie-te la grupă";
  deschideDialog(titluDialog, `
    <form id="form-inscriere" novalidate>
      <p style="margin-top:0"><strong>${esc(p.titlu)}</strong>, ${esc(p.subtitlu.toLowerCase())}. ${esc(SALA_ONYX.nume)}, ${esc(SALA_ONYX.adresa)}.</p>
      <div class="camp-dublu">
        <div class="camp">
          <label for="i-nume">${copii ? "Numele părintelui" : "Numele tău"}</label>
          <input id="i-nume" name="nume" required autocomplete="name" value="${esc(u ? u.nume : "")}">
        </div>
        <div class="camp">
          <label for="i-telefon">Telefon</label>
          <input id="i-telefon" name="telefon" type="tel" required autocomplete="tel" placeholder="07xx xxx xxx">
        </div>
      </div>
      ${copii ? `
      <div class="camp-dublu">
        <div class="camp">
          <label for="i-copil">Prenumele copilului</label>
          <input id="i-copil" name="copil" required>
        </div>
        <div class="camp">
          <label for="i-varsta">Vârsta copilului</label>
          <input id="i-varsta" name="varsta" type="number" min="5" max="18" required>
        </div>
      </div>` : ""}
      <div class="camp">
        <label for="i-sesiune">Când vrei să vii prima dată?</label>
        <select id="i-sesiune" name="sesiune">
          ${p.sesiuni.map((s) => `<option>${esc(s.zi[0].toUpperCase() + s.zi.slice(1))}, ${s.de}-${s.pana}</option>`).join("")}
        </select>
      </div>
      <div class="camp">
        <label for="i-mesaj">Ceva ce ar trebui să știm? (opțional)</label>
        <textarea id="i-mesaj" name="mesaj" rows="3" maxlength="400" placeholder="ex. a mai jucat puțin în vacanță"></textarea>
      </div>
      <p class="ajutor">Te sunăm în aceeași zi ca să confirmăm locul. Înscrierea este simulată în acest proiect.</p>
      <p class="eroare" id="i-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
        <button class="buton buton-rosu" type="submit">${tipCerere === "gratuit" ? "Rezervă ședința gratuită" : "Trimite înscrierea"}</button>
      </div>
    </form>`, (d) => {
    d.querySelector("#form-inscriere").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = Object.fromEntries(new FormData(e.target));
      const probleme = [];
      if (!date.nume.trim()) probleme.push("numele");
      if (date.telefon.replace(/\D/g, "").length < 10) probleme.push("un telefon de 10 cifre");
      if (copii && !String(date.copil || "").trim()) probleme.push("prenumele copilului");
      if (copii && !date.varsta) probleme.push("vârsta copilului");
      const er = d.querySelector("#i-eroare");
      if (probleme.length) { er.textContent = "Mai trebuie: " + probleme.join(", ") + "."; er.hidden = false; return; }
      DB.adauga("inscrieri", {
        programId: p.id, program: `${p.titlu}, ${p.subtitlu}`, tip: tipCerere, sesiune: date.sesiune,
        nume: date.nume.trim(), telefon: date.telefon, copil: date.copil || "", varsta: date.varsta || "",
        mesaj: (date.mesaj || "").trim(), status: "În așteptare", autorEmail: u ? u.email : "",
      });
      deschideDialog("Ești pe listă!", `
        <div class="confirmare">
          <h3>Mulțumim, ${esc(date.nume.trim().split(" ")[0])}!</h3>
          <p>Am notat ${copii ? `înscrierea lui ${esc(date.copil)}` : "înscrierea ta"} pentru <strong>${esc(date.sesiune)}</strong>, la ${esc(SALA_ONYX.nume)}.</p>
          <p style="margin:0">Te sunăm la ${esc(date.telefon)} ca să confirmăm. ${u ? 'Înscrierea apare și în <a href="cont.html">contul tău</a>.' : ""}</p>
        </div>
        <div class="subsol-dialog"><button class="buton buton-negru" type="button" onclick="inchideDialog()">Închide</button></div>`);
    });
  });
}

function afiseaza() {
  const zona = document.getElementById("pagina-antrenament");
  if (!program) {
    zona.innerHTML = `<section class="sectiune"><div class="container">${stareGoala("Programul nu a fost găsit.", "Vezi toate antrenamentele în pagina Comunitate.")}</div></section>`;
    return;
  }
  const p = program;
  seteazaSEO({
    titlu: `${p.titlu}, ${p.subtitlu.toLowerCase()} | ${SALA_ONYX.nume}, ${SALA_ONYX.oras}`,
    descriere: `${p.titlu} (${p.subtitlu.toLowerCase()}, ${p.varsta}) la ${SALA_ONYX.nume}: ${randuriOrar(p).join(", ").toLowerCase()}. Grupe de maxim ${p.grupMax} persoane, de la ${pretPeSedintaAbonament(p)} lei ședința. Prima ședință e gratuită.`,
    cale: `antrenament.html?id=${p.id}`,
    imagine: `img/antrenori/${p.antrenori[0]}.jpg`,
    date: [
      {
        "@type": "SportsActivityLocation",
        name: SALA_ONYX.nume,
        sport: "Tenis de masă",
        telephone: CONTACT_ANTRENAMENTE.telefon,
        url: SITE.url + linkProgram(p.id),
        address: { "@type": "PostalAddress", streetAddress: SALA_ONYX.adresa, addressLocality: SALA_ONYX.oras, addressCountry: "RO" },
        priceRange: `${pretPeSedintaAbonament(p)}-${p.pretSedinta} lei/ședință`,
      },
      firimituri([["Acasă", ""], ["Comunitate", "comunitate.html"], [`${p.titlu}, ${p.subtitlu}`, `antrenament.html?id=${p.id}`]]),
    ],
  });
  const ant = p.antrenori.map(antrenor);
  const pachete = PACHETE_PROMO.filter((x) => x.pentru.includes(p.public));
  const altele = PROGRAME_ANTRENAMENT.filter((x) => x.id !== p.id);
  const economie = p.pretSedinta * p.abonament.sedinte - p.abonament.pret;
  const mesajPrivat = `Bună ziua! Aș vrea un antrenament privat la ${SALA_ONYX.nume}.`;
  const adresaHarta = encodeURIComponent(`${SALA_ONYX.adresa}, ${SALA_ONYX.oras}`);

  zona.innerHTML = `
    <section class="erou-antrenament ${p.public === "copii" ? "pentru-copii" : ""}">
      <div class="container">
        <nav class="fir-ariadna fir-deschis" aria-label="Unde te afli">
          <a href="comunitate.html">Comunitate</a> / <a href="comunitate.html?tip=${p.public === "copii" ? "copii" : "antrenament"}">${p.public === "copii" ? "Antrenamente copii" : "Antrenamente amatori"}</a> / <span>${esc(p.subtitlu)}</span>
        </nav>
        <div class="grila-erou-antrenament">
          <div>
            <span class="eticheta eticheta-oficial">${esc(SALA_ONYX.nume)} · ${esc(p.subtitlu)}</span>
            <h1>${esc(p.titlu)}</h1>
            <ul class="orar-mare">${randuriOrar(p).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
            <p class="locatie-antrenament">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/></svg>
              Locația: <strong>${esc(SALA_ONYX.nume)}</strong>, ${esc(SALA_ONYX.adresa)}, ${esc(SALA_ONYX.oras)}
            </p>
            <div class="actiuni">
              <button class="buton buton-rosu" type="button" data-inscriere="gratuit">Rezervă ședința gratuită</button>
              <a class="buton buton-alb" href="#preturi">Vezi prețurile</a>
            </div>
          </div>
          <ul class="fapte-program">
            <li><span>Vârstă</span><strong>${esc(p.varsta)}</strong></li>
            <li><span>Nivel</span><strong>${esc(p.nivel)}</strong></li>
            <li><span>Grupe</span><strong>maxim ${p.grupMax} persoane</strong></li>
            <li><span>Durata</span><strong>${DURATA_SEDINTA}</strong></li>
            <li><span>Antrenor${ant.length > 1 ? "i" : ""}</span><strong>${ant.map((a) => esc(a.nume)).join(", ")}</strong></li>
          </ul>
        </div>
      </div>
    </section>

    <section class="sectiune sectiune-alba">
      <div class="container doua-coloane-produs">
        <div>
          <h2>Despre antrenamente</h2>
          <p>${esc(p.descriere)}</p>
          <p class="nota-grupa"><strong>Grupe de maxim ${p.grupMax} persoane.</strong> Așa antrenorul are timp pentru fiecare și nimeni nu stă la coadă la masă.</p>
        </div>
        <div>
          <h2>Ce include o ședință</h2>
          <ul class="lista-bife">${p.include.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <section class="sectiune" id="preturi">
      <div class="container">
        <h2>Prețuri</h2>
        <div class="grila-preturi">
          <div class="card-pret">
            <h3>O ședință</h3>
            <p class="suma">${p.pretSedinta} lei</p>
            <p>${DURATA_SEDINTA}, în grupă. Plătești la sală, când vii.</p>
            <button class="buton buton-rosu" type="button" data-inscriere="sedinta">Înscrie-te</button>
          </div>
          <div class="card-pret recomandat">
            <span class="eticheta eticheta-promovat">Cel mai ales</span>
            <h3>Abonament lunar</h3>
            <p class="suma">${p.abonament.pret} lei</p>
            <p>${p.abonament.sedinte} ședințe pe lună, adică ${pretPeSedintaAbonament(p)} lei ședința. Economisești ${economie} lei.</p>
            <button class="buton buton-rosu" type="button" data-inscriere="abonament">Înscrie-te</button>
          </div>
          <div class="card-pret privat">
            <h3>Antrenament privat</h3>
            <p class="suma">la cerere</p>
            <p>Unu la unu cu antrenorul, la ora care îți convine. Sună sau scrie-ne pe WhatsApp.</p>
            <div class="butoane-contact">
              <a class="buton buton-contur buton-mic" href="${linkTelefon()}">${ICON_TELEFON} Sună</a>
              <a class="buton buton-whatsapp buton-mic" href="${linkWhatsApp(mesajPrivat)}" target="_blank" rel="noopener">${ICON_WHATSAPP} WhatsApp</a>
            </div>
          </div>
        </div>

        <h2 style="margin-top:40px">Pachete promoționale</h2>
        <div class="grila-pachete-promo">
          ${pachete.map((x) => `
            <div class="pachet-promo">
              <h3>${esc(x.titlu)}</h3>
              <p>${esc(x.text)}</p>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="sectiune sectiune-alba">
      <div class="container">
        <h2>Cine te antrenează</h2>
        <div class="lista-antrenori">${ant.map(cardAntrenorMare).join("")}</div>
      </div>
    </section>

    <section class="sectiune">
      <div class="container grila-sala">
        <div>
          <h2>${esc(SALA_ONYX.nume)}</h2>
          <p class="adresa-sala"><strong>${esc(SALA_ONYX.adresa)}, ${esc(SALA_ONYX.oras)}</strong><br>Program sală: ${esc(SALA_ONYX.program)}</p>
          <ul class="lista-bife">${SALA_ONYX.dotari.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <a class="buton buton-contur" href="https://www.google.com/maps/search/?api=1&query=${adresaHarta}" target="_blank" rel="noopener">Deschide în Google Maps</a>
        </div>
        <iframe class="harta-sala" title="Harta: ${esc(SALA_ONYX.nume)}" loading="lazy" src="https://www.google.com/maps?q=${adresaHarta}&output=embed"></iframe>
      </div>
    </section>

    <section class="sectiune sectiune-masa">
      <div class="container banda-privat">
        <div>
          <h2>Vrei un antrenament doar pentru tine?</h2>
          <p>Antrenamentele private se programează direct cu antrenorul. Sună-ne sau scrie-ne pe WhatsApp și găsim împreună ora potrivită.</p>
        </div>
        <div class="butoane-contact">
          <a class="buton buton-alb" href="${linkTelefon()}">${ICON_TELEFON} ${esc(CONTACT_ANTRENAMENTE.telefon)}</a>
          <a class="buton buton-whatsapp" href="${linkWhatsApp(mesajPrivat)}" target="_blank" rel="noopener">${ICON_WHATSAPP} Scrie pe WhatsApp</a>
        </div>
      </div>
    </section>

    <section class="sectiune sectiune-alba">
      <div class="container" style="max-width:860px">
        <h2>Întrebări frecvente</h2>
        <div class="intrebari-frecvente">
          ${INTREBARI_FRECVENTE.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
        </div>
      </div>
    </section>

    <section class="sectiune">
      <div class="container">
        <h2>Alte grupe la ${esc(SALA_ONYX.nume)}</h2>
        <div class="grila-programe">${altele.map(cardProgram).join("")}</div>
      </div>
    </section>`;

  zona.addEventListener("click", (e) => {
    // pe telefon nu există hover: atingerea unui card de preț îi arată butonul
    const card = e.target.closest(".card-pret");
    if (card) zona.querySelectorAll(".card-pret").forEach((c) => c.classList.toggle("activ", c === card));
    const b = e.target.closest("[data-inscriere]");
    if (b) deschideInscriere(p, b.dataset.inscriere);
  });
}

document.addEventListener("DOMContentLoaded", afiseaza);
