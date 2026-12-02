/* =========================================================
   PAGINA PALETE ONYX
   ========================================================= */

let stilSelectat = "";

function afiseazaGama() {
  const profil = profilSalvat();
  const lista = PALETE_ONYX.filter((p) => !stilSelectat || p.stil === stilSelectat);
  document.getElementById("grila-onyx").innerHTML = lista
    .map((p) => cardOnyx(p, profil && profil.paletaId === p.id))
    .join("");
}

function afiseazaRecomandare() {
  const profil = profilSalvat();
  const zona = document.getElementById("recomandare-salvata");
  if (!profil) { zona.innerHTML = ""; return; }
  const p = paletaOnyx(profil.paletaId);
  zona.innerHTML = `
    <div class="banda-recomandare">
      ${miniPozaOnyx(p)}
      <div>
        <strong>Profilul tău: ${esc(profil.profil)}</strong>
        <span>Asistentul ți-a recomandat ${esc(p.nume)}, ${formatPret(p.pret)}.</span>
      </div>
      <div class="butoane">
        <button class="buton buton-rosu buton-mic" type="button" data-comanda-onyx="${p.id}">Comandă</button>
        <a class="buton buton-contur buton-mic" href="asistent.html">Refă testul</a>
      </div>
    </div>`;
}

function afiseazaComparatie() {
  const rand = (eticheta, f) => `<tr><th scope="row">${eticheta}</th>${PALETE_ONYX.map((p) => `<td>${f(p)}</td>`).join("")}</tr>`;
  document.getElementById("tabel-comparatie").innerHTML = `
    <thead><tr><th></th>${PALETE_ONYX.map((p) => `<th scope="col">${esc(p.nume.replace("ONYX ", ""))}</th>`).join("")}</tr></thead>
    <tbody>
      ${rand("Stil", (p) => STILURI_ONYX[p.stil])}
      ${rand("Înclinație", (p) => INCLINATII_ONYX[p.inclinatie])}
      ${rand("Viteză", (p) => p.valori.viteza + "/10")}
      ${rand("Efect", (p) => p.valori.efect + "/10")}
      ${rand("Control", (p) => p.valori.control + "/10")}
      ${rand("Grosime", (p) => esc(p.grosime))}
      ${rand("Preț", (p) => `<strong>${formatPret(p.pret)}</strong>`)}
    </tbody>`;
}

document.addEventListener("DOMContentLoaded", () => {
  // trei palete în erou: câte una din fiecare stil
  const trio = document.getElementById("trio-onyx");
  if (trio) trio.innerHTML = ["blitz", "pulse", "shadow"]
    .map((id) => `<div>${paletaOnyxSVG(paletaOnyx(id))}</div>`).join("");

  afiseazaRecomandare();
  afiseazaGama();
  afiseazaComparatie();

  document.getElementById("taburi-stil").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-stil]");
    if (!tab) return;
    stilSelectat = tab.dataset.stil;
    document.querySelectorAll("#taburi-stil .tab").forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
    afiseazaGama();
  });

  activeazaCarduriOnyx(document.getElementById("grila-onyx"));
  activeazaCarduriOnyx(document.getElementById("recomandare-salvata"));

  // link direct din asistent: onyx.html#comanda-blitz sau #paleta-blitz
  const h = location.hash.replace("#", "");
  if (h.startsWith("comanda-")) { if (typeof alegeTab === "function") alegeTab("onyx"); deschideComandaOnyx(h.replace("comanda-", "")); }
  if (h.startsWith("paleta-")) {
    location.replace(linkProdusOnyx(h.replace("paleta-", "")));
  }
});
