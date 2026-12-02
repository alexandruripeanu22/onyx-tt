/* =========================================================
   PRIMA PAGINĂ
   ========================================================= */

// emblemele dalelor de evenimente (câte una pentru fiecare pachet)
const EMBLEME_EVENIMENTE = {
  "team-building": `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="22" r="9" fill="#fff"/><circle cx="42" cy="22" r="9" fill="#fff" opacity=".7"/><path d="M6 54c0-10 7-16 16-16s16 6 16 16M26 54c0-10 7-16 16-16s16 6 16 16" fill="none" stroke="#fff" stroke-width="4"/></svg>`,
  "turneu-firma": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 8h24v12a12 12 0 0 1-24 0z" fill="#fff"/><path d="M20 12h-9a9 9 0 0 0 9 11M44 12h9a9 9 0 0 1-9 11" fill="none" stroke="#fff" stroke-width="4"/><rect x="28" y="32" width="8" height="12" fill="#fff"/><rect x="18" y="44" width="28" height="9" rx="2" fill="#fff"/></svg>`,
  "petrecere": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 54 26 16l22 22z" fill="#fff"/><circle cx="44" cy="14" r="4" fill="#fff"/><circle cx="54" cy="26" r="3" fill="#fff"/><path d="M36 8l2 6M50 40l6 2M30 22l4-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  "turneu-amatori": `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="26" cy="26" rx="16" ry="17" fill="#fff"/><rect x="21" y="40" width="10" height="18" rx="4" fill="#fff" opacity=".8"/><circle cx="50" cy="14" r="7" fill="#fff"/></svg>`,
};

function dalaEveniment(p, i) {
  return `
    <a class="dala-eveniment dala-${i}" href="evenimente.html#pachet-${p.id}">
      <span class="emblema">${EMBLEME_EVENIMENTE[p.id] || ""}</span>
      <strong>${esc(p.nume)}</strong>
      <span class="sub">${esc(p.pentru)}</span>
    </a>`;
}

// antetul ilustrat al cardurilor de turneu: o masă văzută de sus
function ilustratieMasa(i) {
  const culori = ["#1d4d9e", "#7a1f2b", "#1c5f4a"];
  return `<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="170" fill="#0b0c0f"/>
    <rect x="40" y="30" width="240" height="110" rx="3" fill="${culori[i % 3]}" stroke="#fff" stroke-width="4"/>
    <line x1="42" y1="85" x2="278" y2="85" stroke="#fff" stroke-width="2"/>
    <rect x="157" y="20" width="6" height="130" fill="#0b0c0f"/>
    <circle cx="${110 + i * 45}" cy="${60 + i * 12}" r="6" fill="#fff"/>
  </svg>`;
}

function cardTurneu(t, i) {
  return `
    <article class="card-turneu">
      <div class="antet-card-turneu">${ilustratieMasa(i)}</div>
      <div class="corp-card-turneu">
        <h3>${esc(t.titlu)}</h3>
        <p class="rand-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2"/></svg>
          <span><small>Data</small>${t.data ? esc(formatData(t.data)) : "în curând"}</span>
        </p>
        <p class="rand-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/></svg>
          <span><small>Locația</small>${esc(t.oras)} · nivel ${esc(t.nivel)}</span>
        </p>
        <a class="afla" href="comunitate.html?tip=concurs">Află mai mult →</a>
      </div>
    </article>`;
}

document.addEventListener("DOMContentLoaded", () => {
  // dalele cu evenimentele pentru firme și cluburi
  document.getElementById("dale-evenimente").innerHTML = PACHETE_EVENIMENTE.map(dalaEveniment).join("");

  // turneele care urmează, din anunțurile de concurs
  const azi = new Date().toISOString().slice(0, 10);
  const turnee = DB.toate("anunturi")
    .filter((a) => a.tip === "concurs" && (!a.data || a.data >= azi))
    .sort((a, b) => (a.data || "9999").localeCompare(b.data || "9999"))
    .slice(0, 3);
  document.getElementById("turnee-urmatoare").innerHTML = turnee.length
    ? turnee.map(cardTurneu).join("")
    : stareGoala("Niciun turneu anunțat momentan.", "Organizezi unul? Anunță-l în Comunitate.");

  // cele mai noi 3 anunțuri (promovatele primele)
  const anunturi = DB.toate("anunturi")
    .filter((a) => a.tip !== "antrenament" && a.tip !== "copii") // antrenamentele sunt doar la Sala ONYX
    .sort((a, b) => (b.promovat === true) - (a.promovat === true) || new Date(b.creat) - new Date(a.creat))
    .slice(0, 3);
  const zonaAnunturi = document.getElementById("anunturi-noi");
  zonaAnunturi.innerHTML = anunturi.map(cardAnunt).join("");
  activeazaContacte(zonaAnunturi);
});
