/* =========================================================
   PAGINA EVENIMENTE
   Pachetele (din config.js) și formularul de cerere ofertă.
   ========================================================= */

function afiseazaPachete() {
  document.getElementById("pachete").innerHTML = PACHETE_EVENIMENTE.map((p) => `
    <article class="pachet ${p.recomandat ? "recomandat" : ""}" id="pachet-${p.id}">
      ${p.recomandat ? '<span class="eticheta eticheta-promovat" style="align-self:flex-start;margin-bottom:8px">Cel mai cerut</span>' : ""}
      <h3>${esc(p.nume)}</h3>
      <p class="pret-pachet">de la ${formatPret(p.pret)}<br><small>${esc(p.pentru)}</small></p>
      <ul>${p.include.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <a class="buton ${p.recomandat ? "buton-rosu" : "buton-contur"}" href="#cerere" data-pachet="${p.id}">Alege pachetul</a>
    </article>`).join("");
}

function trimiteCerere(e) {
  e.preventDefault();
  const date = Object.fromEntries(new FormData(e.target));
  const eroare = document.getElementById("e-eroare");
  const probleme = [];
  if (!date.nume.trim()) probleme.push("numele");
  if (!/\S+@\S+\.\S+/.test(date.email)) probleme.push("un email valid");
  if (date.telefon.replace(/\D/g, "").length < 10) probleme.push("un telefon de 10 cifre");
  if (!date.data || new Date(date.data) < new Date(new Date().toDateString())) probleme.push("o dată din viitor");
  if (!(Number(date.participanti) >= 2)) probleme.push("cel puțin 2 participanți");
  if (probleme.length) {
    eroare.textContent = "Mai trebuie: " + probleme.join(", ") + ".";
    eroare.hidden = false;
    return;
  }

  const pachet = PACHETE_EVENIMENTE.find((p) => p.id === date.pachet);
  const u = utilizatorCurent();
  DB.adauga("cereri", {
    ...date,
    pachetNume: pachet.nume,
    status: "Trimisă",
    autorEmail: u ? u.email : date.email,
  });

  document.getElementById("zona-formular").innerHTML = `
    <div class="confirmare" role="status">
      <h3>Cererea a fost trimisă</h3>
      <p>Mulțumim, ${esc(date.nume.split(" ")[0])}! Îți trimitem oferta pentru <strong>${esc(pachet.nume)}</strong>
      (${esc(date.participanti)} participanți, ${esc(formatData(date.data))}, ${esc(date.oras)}) la <strong>${esc(date.email)}</strong> în maximum 24 de ore.</p>
      <p style="margin:0">${u ? 'O găsești și în <a href="cont.html">contul tău</a>.' : ""}</p>
    </div>`;
  notifica("Cerere trimisă");
}

document.addEventListener("DOMContentLoaded", () => {
  afiseazaPachete();
  const selectPachet = document.getElementById("e-pachet");
  selectPachet.innerHTML = PACHETE_EVENIMENTE.map((p) => `<option value="${p.id}">${esc(p.nume)} (de la ${formatPret(p.pret)})</option>`).join("");
  document.getElementById("e-oras").innerHTML = optiuni(ORASE, "București");

  // completează automat datele dacă utilizatorul are cont
  const u = utilizatorCurent();
  if (u) {
    document.getElementById("e-nume").value = u.nume;
    document.getElementById("e-email").value = u.email;
    document.getElementById("e-oras").value = u.oras;
  }

  // butonul „Alege pachetul” preselectează pachetul în formular
  document.getElementById("pachete").addEventListener("click", (e) => {
    const buton = e.target.closest("[data-pachet]");
    if (buton) selectPachet.value = buton.dataset.pachet;
  });

  document.getElementById("form-cerere").addEventListener("submit", trimiteCerere);
});
