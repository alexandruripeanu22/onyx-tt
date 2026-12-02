/* =========================================================
   ANTRENAMENTE: funcții comune
   Folosite în Comunitate și în pagina fiecărui program.
   ========================================================= */

function programAntrenament(id) {
  return PROGRAME_ANTRENAMENT.find((p) => p.id === id);
}
function antrenor(id) {
  return ANTRENORI.find((a) => a.id === id);
}
function linkProgram(id) {
  return `antrenament.html?id=${encodeURIComponent(id)}`;
}

// „În fiecare marți, de la 17:00 până la 19:00”
function randuriOrar(p) {
  return p.sesiuni.map((s) => `În fiecare ${s.zi}, de la ${s.de} până la ${s.pana}`);
}
function orarScurt(p) {
  const zile = p.sesiuni.map((s) => s.zi[0].toUpperCase() + s.zi.slice(1, 3));
  const ore = [...new Set(p.sesiuni.map((s) => `${s.de}-${s.pana}`))];
  return `${zile.join(", ")} · ${ore.join(" / ")}`;
}

function pretPeSedintaAbonament(p) {
  return Math.round(p.abonament.pret / p.abonament.sedinte);
}

/* Poza antrenorului din img/antrenori/<id>.jpg; dacă lipsește, inițialele */
function pozaAntrenor(a, clasa) {
  return `<span class="poza-antrenor ${clasa || ""}">
    <img src="img/antrenori/${a.id}.jpg" alt="${esc(a.nume)}" loading="lazy" onerror="this.remove()">
    <span class="initiale-antrenor" aria-hidden="true">${esc(initiale(a.nume))}</span>
  </span>`;
}

function linkWhatsApp(mesaj) {
  return `https://wa.me/${CONTACT_ANTRENAMENTE.whatsapp}?text=${encodeURIComponent(mesaj)}`;
}
function linkTelefon() {
  return `tel:+${CONTACT_ANTRENAMENTE.whatsapp}`;
}

const ICON_TELEFON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>`;
const ICON_WHATSAPP = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z" fill="currentColor"/></svg>`;

/* Cardul unui program, afișat în Comunitate */
function cardProgram(p) {
  const ant = p.antrenori.map(antrenor);
  return `
    <article class="card-program">
      <a class="acoperire" href="${linkProgram(p.id)}" aria-label="${esc(p.titlu)}, ${esc(p.subtitlu)}"></a>
      <div class="cap-card-program">
        <span class="eticheta eticheta-${p.public === "copii" ? "copii" : "antrenament"}">${p.public === "copii" ? "Copii " + esc(p.varsta) : "Adulți"}</span>
        <span class="eticheta eticheta-oficial">Sala ONYX</span>
      </div>
      <h3>${esc(p.titlu)}</h3>
      <p class="subtitlu-program">${esc(p.subtitlu)} · ${esc(p.nivel)}</p>
      <ul class="detalii-program">
        <li>${esc(orarScurt(p))}</li>
        <li>Grupe de maxim ${p.grupMax} persoane</li>
      </ul>
      <div class="subsol-card-program">
        <div class="antrenori-mici">
          ${ant.map((a) => pozaAntrenor(a, "mica")).join("")}
          <span>${ant.map((a) => esc(a.nume.split(" ")[0])).join(" și ")}</span>
        </div>
        <span class="pret-program">de la <strong>${pretPeSedintaAbonament(p)} lei</strong>/ședință</span>
      </div>
    </article>`;
}
