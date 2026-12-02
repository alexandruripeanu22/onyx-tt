/* =========================================================
   CUM ARATĂ UN ANUNȚ, UN PRODUS ȘI O RECENZIE
   Funcțiile de aici sunt folosite pe mai multe pagini.
   ========================================================= */

function cardAnunt(a) {
  return `
    <article class="anunt ${a.promovat ? "promovat" : ""}">
      <div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <span class="eticheta eticheta-${esc(a.tip)}">${esc(TIPURI_ANUNT[a.tip] || a.tip)}</span>
          ${a.promovat ? '<span class="eticheta eticheta-promovat">Promovat</span>' : ""}
        </div>
        <h3>${esc(a.titlu)}</h3>
        <div class="detalii">
          <span>${esc(a.oras)}</span>
          <span>Nivel: ${esc(a.nivel)}</span>
          ${a.data ? `<span>Data: ${esc(formatData(a.data))}</span>` : ""}
          <span>Postat de ${esc(a.autor)}, ${esc(timpScurs(a.creat))}</span>
        </div>
      </div>
      <div class="actiuni-anunt">
        <button class="buton buton-negru buton-mic" type="button" data-contact="${esc(a.id)}" aria-expanded="false">Vezi contactul</button>
      </div>
      <p class="descriere">${esc(a.descriere)}</p>
      <div class="contact-ascuns" id="contact-${esc(a.id)}" hidden>Contact: <strong>${esc(a.contact)}</strong></div>
    </article>`;
}

/* Butonul „Vezi contactul” arată datele doar pentru utilizatorii cu cont */
function activeazaContacte(container) {
  container.addEventListener("click", (e) => {
    const buton = e.target.closest("[data-contact]");
    if (!buton) return;
    ceAutentificare(() => {
      const zona = document.getElementById("contact-" + buton.dataset.contact);
      zona.hidden = !zona.hidden;
      buton.setAttribute("aria-expanded", String(!zona.hidden));
      buton.textContent = zona.hidden ? "Vezi contactul" : "Ascunde contactul";
    });
  });
}

/* Lista de poze a unui produs (merge și cu produsele vechi, care aveau o singură poză) */
function pozeProdus(p) {
  if (Array.isArray(p.poze) && p.poze.length) return p.poze;
  return p.poza ? [p.poza] : [];
}

function pozaProdus(p, sursa) {
  // dacă poza lipsește sau nu se încarcă, se afișează o iconiță în locul ei
  const src = sursa || pozeProdus(p)[0];
  const rezerva = `<span class="icon-rezerva">${iconCategorie(p.categorie)}</span>`;
  if (!src) return `<span class="icon-rezerva vizibila">${iconCategorie(p.categorie)}</span>`;
  return `<img src="${esc(src)}" alt="${esc(p.titlu)}" loading="lazy"
    onerror="this.parentNode.classList.add('fara-poza'); this.remove();">${rezerva}`;
}

/* Galeria din fereastra produsului: poza mare + miniaturi */
function galerieProdus(p) {
  const poze = pozeProdus(p);
  if (poze.length < 2) return `${galerieProdus(p)}`;
  return `
    <div class="poza poza-mare" id="poza-principala">${pozaProdus(p, poze[0])}</div>
    <div class="miniaturi" role="group" aria-label="Alte poze">
      ${poze.map((src, i) => `
        <button type="button" class="miniatura" data-src="${esc(src)}" aria-label="Poza ${i + 1}" aria-pressed="${i === 0}">
          <img src="${esc(src)}" alt="" onerror="this.closest('.miniatura').remove()">
        </button>`).join("")}
    </div>`;
}

function activeazaGalerie(d, p) {
  const zona = d.querySelector(".miniaturi");
  if (!zona) return;
  // dacă după încărcare a rămas o singură poză reală, ascundem miniaturile
  setTimeout(() => { if (zona.querySelectorAll(".miniatura").length < 2) zona.remove(); }, 600);
  zona.addEventListener("click", (e) => {
    const buton = e.target.closest(".miniatura");
    if (!buton) return;
    const mare = d.querySelector("#poza-principala");
    mare.classList.remove("fara-poza");
    mare.innerHTML = pozaProdus(p, buton.dataset.src);
    zona.querySelectorAll(".miniatura").forEach((b) => b.setAttribute("aria-pressed", String(b === buton)));
  });
}

function cardProdus(p) {
  const tip = p.tranzactie === "cumpar" ? "Caut" : "Vând";
  return `
    <button class="produs" type="button" data-produs="${esc(p.id)}">
      <div class="poza">${pozaProdus(p)}</div>
      <div class="corp">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <span class="eticheta eticheta-${p.tranzactie === "cumpar" ? "cumpar" : "vand"}">${tip}</span>
          <span class="eticheta">${esc(p.stare)}</span>
        </div>
        <h3>${esc(p.titlu)}</h3>
        <span class="meta">${esc(p.categorie)}, ${esc(p.marca)} · ${esc(p.oras)}</span>
        <span class="pret">${p.tranzactie === "cumpar" ? "până la " : ""}${formatPret(p.pret)}</span>
      </div>
    </button>`;
}

function deschideProdus(id) {
  const p = DB.toate("produse").find((x) => x.id === id);
  if (!p) return;
  const recenzii = DB.toate("recenzii").filter((r) => r.marca.toLowerCase() === p.marca.toLowerCase());
  deschideDialog(p.titlu, `
    ${galerieProdus(p)}
    <p class="pret" style="font-family:var(--font-titlu);font-size:2rem;font-weight:700;color:var(--rosu);margin:0">
      ${p.tranzactie === "cumpar" ? "Buget: până la " : ""}${formatPret(p.pret)}
    </p>
    <p style="color:var(--text-slab)">${esc(p.categorie)} · ${esc(p.marca)} · ${esc(p.stare)} · ${esc(p.oras)}</p>
    <p>${esc(p.descriere)}</p>
    <p style="color:var(--text-slab)">Postat de ${esc(p.autor)}, ${esc(timpScurs(p.creat))}.</p>
    <div id="contact-produs" class="contact-ascuns" hidden>Contact: <strong>${esc(p.contact)}</strong></div>
    <div class="subsol-dialog" style="flex-wrap:wrap">
      ${p.marca !== "Oricare" ? `<a class="buton buton-contur" href="recenzii.html?q=${encodeURIComponent(p.marca)}">Recenzii ${esc(p.marca)} (${recenzii.length})</a>` : ""}
      <button class="buton buton-rosu" type="button" id="arata-contact-produs">${p.tranzactie === "cumpar" ? "Am ce caută" : "Contactează vânzătorul"}</button>
    </div>`, (d) => {
    activeazaGalerie(d, p);
    d.querySelector("#arata-contact-produs").addEventListener("click", () => {
      ceAutentificare(() => {
        // după autentificare dialogul s-a închis, așa că îl redeschidem
        if (!d.open) { deschideProdus(id); setTimeout(() => document.querySelector("#contact-produs").hidden = false, 0); return; }
        d.querySelector("#contact-produs").hidden = false;
      });
    });
  });
}

function activeazaProduse(container) {
  container.addEventListener("click", (e) => {
    const card = e.target.closest("[data-produs]");
    if (card) deschideProdus(card.dataset.produs);
  });
}

function cardRecenzie(r) {
  return `
    <article class="recenzie">
      <div class="cap">
        <h3>${esc(r.marca)} ${esc(r.produs)}</h3>
        ${stele(r.nota)}
      </div>
      <p class="meta">${esc(r.categorie)} · scrisă de ${esc(r.autor)} (nivel ${esc(r.nivel)}), ${esc(timpScurs(r.creat))}</p>
      <p style="margin:0">${esc(r.text)}</p>
    </article>`;
}

function stareGoala(titlu, text) {
  return `<div class="gol"><strong>${esc(titlu)}</strong>${esc(text)}</div>`;
}
