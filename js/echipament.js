/* =========================================================
   PAGINA ECHIPAMENT
   Produse vândute sau căutate de jucători, cu filtre
   și formular de adăugare (inclusiv poză).
   ========================================================= */

let tranzactieSelectata = "";

function afiseazaProduse() {
  const cautare = document.getElementById("f-cautare").value.trim().toLowerCase();
  const categorie = document.getElementById("f-categorie").value;
  const stare = document.getElementById("f-stare").value;
  const oras = document.getElementById("f-oras").value;
  const pretMaxim = Number(document.getElementById("f-pret").value);
  document.getElementById("valoare-pret").textContent = formatPret(pretMaxim);

  const lista = DB.toate("produse")
    .filter((p) =>
      (!tranzactieSelectata || p.tranzactie === tranzactieSelectata) &&
      (!categorie || p.categorie === categorie) &&
      (!stare || p.stare === stare) &&
      (!oras || p.oras === oras) &&
      Number(p.pret) <= pretMaxim &&
      (!cautare || (p.titlu + " " + p.marca + " " + p.descriere).toLowerCase().includes(cautare))
    )
    .sort((a, b) => new Date(b.creat) - new Date(a.creat));

  document.getElementById("numar-rezultate").textContent =
    lista.length === 1 ? "1 produs găsit" : `${lista.length} produse găsite`;

  document.getElementById("grila-produse").innerHTML = lista.length
    ? lista.map(cardProdus).join("")
    : stareGoala("Niciun produs pentru filtrele alese.", "Mărește prețul maxim sau alege altă categorie.");
}

/* Micșorează poza înainte s-o salveze, ca să nu umple memoria browserului */
function micsoreazaPoza(fisier) {
  return new Promise((rezolva, respinge) => {
    const cititor = new FileReader();
    cititor.onerror = respinge;
    cititor.onload = () => {
      const img = new Image();
      img.onerror = respinge;
      img.onload = () => {
        const max = 700;
        const scara = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scara);
        canvas.height = Math.round(img.height * scara);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        rezolva(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.src = cititor.result;
    };
    cititor.readAsDataURL(fisier);
  });
}

function formularProdus(u) {
  return `
    <form id="form-produs" novalidate>
      <div class="camp">
        <label for="p-tranzactie">Ce vrei să faci?</label>
        <select id="p-tranzactie" name="tranzactie">
          <option value="vand">Vând</option>
          <option value="cumpar">Caut să cumpăr</option>
        </select>
      </div>
      <div class="camp">
        <label for="p-titlu">Titlu</label>
        <input id="p-titlu" name="titlu" required maxlength="80" placeholder="ex. Față Tenergy 05, 2,1 mm, roșie">
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="p-categorie">Categorie</label>
          <select id="p-categorie" name="categorie">${optiuni(CATEGORII_ECHIPAMENT, "Fețe")}</select>
        </div>
        <div class="camp">
          <label for="p-marca">Marcă</label>
          <input id="p-marca" name="marca" required placeholder="ex. Butterfly, Donic, Stiga">
        </div>
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="p-stare">Stare</label>
          <select id="p-stare" name="stare">${optiuni(STARI_ECHIPAMENT, "Ca nou")}</select>
        </div>
        <div class="camp">
          <label for="p-pret">Preț (lei)</label>
          <input id="p-pret" name="pret" type="number" min="1" required placeholder="ex. 180">
        </div>
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="p-oras">Oraș</label>
          <select id="p-oras" name="oras">${optiuni(ORASE, u.oras)}</select>
        </div>
        <div class="camp">
          <label for="p-contact">Telefon sau email</label>
          <input id="p-contact" name="contact" required value="${esc(u.email)}">
        </div>
      </div>
      <div class="camp">
        <label for="p-descriere">Descriere</label>
        <textarea id="p-descriere" name="descriere" required maxlength="600" placeholder="Cât a fost folosit, grosimea feței, greutatea lemnului, defecte."></textarea>
      </div>
      <div class="camp">
        <label for="p-poza">Poze (opțional, maximum 4)</label>
        <input id="p-poza" name="poza" type="file" accept="image/*" multiple>
        <p class="ajutor">Prima poză apare pe card. Poze pe fundal deschis, cu produsul întreg.</p>
      </div>
      <p class="eroare" id="p-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
        <button class="buton buton-rosu" type="submit">Publică produsul</button>
      </div>
    </form>`;
}

function deschideFormularProdus() {
  ceAutentificare((u) => {
    deschideDialog("Produs nou", formularProdus(u), (d) => {
      d.querySelector("#form-produs").addEventListener("submit", async (e) => {
        e.preventDefault();
        const f = e.target;
        const date = Object.fromEntries(new FormData(f));
        const eroare = d.querySelector("#p-eroare");
        if (date.titlu.trim().length < 5 || !date.marca.trim() || !(Number(date.pret) > 0) || date.descriere.trim().length < 10) {
          eroare.textContent = "Completează titlul, marca, un preț mai mare ca 0 și o descriere de cel puțin 10 caractere.";
          eroare.hidden = false;
          return;
        }
        const fisiere = Array.from(f.querySelector("#p-poza").files).slice(0, 4);
        const poze = [];
        for (const fisier of fisiere) {
          try { poze.push(await micsoreazaPoza(fisier)); }
          catch (err) { eroare.textContent = "O poză nu a putut fi citită. Alege fișiere JPG sau PNG."; eroare.hidden = false; return; }
        }
        const salvat = DB.adauga("produse", {
          tranzactie: date.tranzactie, titlu: date.titlu.trim(), categorie: date.categorie,
          marca: date.marca.trim(), stare: date.stare, pret: Number(date.pret), oras: date.oras,
          contact: date.contact.trim(), descriere: date.descriere.trim(), poze,
          autor: u.nume, autorEmail: u.email,
        });
        if (!salvat) return;
        inchideDialog();
        afiseazaProduse();
        notifica("Produs publicat");
      });
    });
  });
}

/* Taburile: Toate / De vânzare / Se caută / Palete ONYX */
function alegeTab(valoare) {
  const onyx = valoare === "onyx";
  document.querySelectorAll("#taburi-tranzactie .tab").forEach((t) =>
    t.setAttribute("aria-pressed", String(t.dataset.tranzactie === valoare)));
  document.getElementById("zona-onyx").hidden = !onyx;
  document.getElementById("zona-anunturi").hidden = onyx;
  document.getElementById("adauga-produs").hidden = onyx;
  if (!onyx) { tranzactieSelectata = valoare; afiseazaProduse(); }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("f-categorie").innerHTML = optiuni(CATEGORII_ECHIPAMENT, parametruUrl("categorie"), "Toate categoriile");
  document.getElementById("f-stare").innerHTML = optiuni(STARI_ECHIPAMENT, "", "Orice stare");
  document.getElementById("f-oras").innerHTML = optiuni(ORASE, "", "Toate orașele");

  afiseazaProduse();

  document.getElementById("filtre").addEventListener("input", afiseazaProduse);
  document.getElementById("taburi-tranzactie").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tranzactie]");
    if (!tab) return;
    alegeTab(tab.dataset.tranzactie);
    history.replaceState(null, "", tab.dataset.tranzactie === "onyx" ? "?arata=onyx" : location.pathname);
  });
  document.getElementById("adauga-produs").addEventListener("click", deschideFormularProdus);
  activeazaProduse(document.getElementById("grila-produse"));
  if (parametruUrl("arata") === "onyx" || location.hash.startsWith("#onyx")) alegeTab("onyx");
});
