/* =========================================================
   PAGINA COMUNITATE
   Afișează anunțurile, filtrele și formularul de postare.
   ========================================================= */

let tipSelectat = parametruUrl("tip");

function afiseazaTaburi() {
  const taburi = [["", "Toate"], ...Object.entries(TIPURI_ANUNT)];
  document.getElementById("taburi").innerHTML = taburi
    .map(([cheie, nume]) => `<button class="tab ${cheie === "antrenament" || cheie === "copii" ? "tab-oficial" : ""}" type="button" data-tip="${cheie}" aria-pressed="${cheie === tipSelectat}">${nume}</button>`)
    .join("");
}

function afiseazaAnunturi() {
  const cautare = document.getElementById("f-cautare").value.trim().toLowerCase();
  const oras = document.getElementById("f-oras").value;
  const nivel = document.getElementById("f-nivel").value;
  const ordine = document.getElementById("f-ordine").value;

  afiseazaPrograme();
  const peAntrenamente = tipSelectat === "antrenament" || tipSelectat === "copii";
  document.getElementById("zona-anunturi").hidden = peAntrenamente;
  if (peAntrenamente) return;

  // anunțurile de antrenament nu mai apar: antrenamentele sunt doar ale noastre
  let lista = DB.toate("anunturi").filter((a) =>
    a.tip !== "antrenament" && a.tip !== "copii" &&
    (!tipSelectat || a.tip === tipSelectat) &&
    (!oras || a.oras === oras) &&
    (!nivel || a.nivel === nivel) &&
    (!cautare || (a.titlu + " " + a.descriere).toLowerCase().includes(cautare))
  );

  lista.sort((a, b) => {
    if (a.promovat !== b.promovat) return a.promovat ? -1 : 1; // anunțurile promovate primele
    if (ordine === "data") return new Date(a.data) - new Date(b.data);
    return new Date(b.creat) - new Date(a.creat);
  });

  const zona = document.getElementById("lista-anunturi");
  document.getElementById("numar-rezultate").textContent =
    lista.length === 1 ? "1 anunț găsit" : `${lista.length} anunțuri găsite`;

  zona.innerHTML = lista.length
    ? lista.map(cardAnunt).join("")
    : stareGoala("Niciun anunț pentru filtrele alese.", "Schimbă orașul sau nivelul, ori postează tu primul anunț.");
}

/* Antrenamentele oficiale de la Sala ONYX */
function afiseazaPrograme() {
  const zona = document.getElementById("zona-programe");
  if (tipSelectat === "partener" || tipSelectat === "concurs") { zona.innerHTML = ""; return; }
  const public_ = tipSelectat === "copii" ? "copii" : tipSelectat === "antrenament" ? "amatori" : "";
  const lista = PROGRAME_ANTRENAMENT.filter((p) => !public_ || p.public === public_);
  zona.innerHTML = `
    <div class="banda-antrenamente">
      <div>
        <h2>Antrenamente la Sala ONYX</h2>
        <p>Grupe mici, antrenori cu experiență de performanță și prima ședință gratuită. Antrenamentele se țin doar la ${esc(SALA_ONYX.nume)}, ${esc(SALA_ONYX.oras)}, cu antrenorii noștri.</p>
      </div>
      <div class="butoane-contact">
        <a class="buton buton-alb buton-mic" href="${linkTelefon()}">${ICON_TELEFON} ${esc(CONTACT_ANTRENAMENTE.telefon)}</a>
        <a class="buton buton-whatsapp buton-mic" href="${linkWhatsApp("Bună ziua! Aș vrea detalii despre antrenamentele de la Sala ONYX.")}" target="_blank" rel="noopener">${ICON_WHATSAPP} WhatsApp</a>
      </div>
    </div>
    <div class="grila-programe">${lista.map(cardProgram).join("")}</div>
    ${public_ ? "" : '<h2 class="titlu-anunturi">Anunțurile jucătorilor</h2>'}`;
}

function formularAnunt(u) {
  return `
    <form id="form-anunt" novalidate>
      <div class="camp">
        <label for="n-tip">Tipul anunțului</label>
        <select id="n-tip" name="tip" required>
          ${Object.entries(TIPURI_POSTARE).map(([k, v]) => `<option value="${k}" ${k === tipSelectat ? "selected" : ""}>${v}</option>`).join("")}
        </select>
        <p class="ajutor">Antrenamentele se țin doar la Sala ONYX, cu antrenorii noștri, așa că nu se pot posta anunțuri de antrenorat.</p>
      </div>
      <div class="camp">
        <label for="n-titlu">Titlu</label>
        <input id="n-titlu" name="titlu" required maxlength="80" placeholder="ex. Caut partener de joc marțea seara">
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="n-oras">Oraș</label>
          <select id="n-oras" name="oras" required>${optiuni(ORASE, u.oras)}</select>
        </div>
        <div class="camp">
          <label for="n-nivel">Nivel</label>
          <select id="n-nivel" name="nivel" required>${optiuni(NIVELURI, u.nivel)}</select>
        </div>
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="n-data">Data activității</label>
          <input id="n-data" name="data" type="date">
          <p class="ajutor">Opțional, pentru concursuri.</p>
        </div>
        <div class="camp">
          <label for="n-contact">Telefon sau email</label>
          <input id="n-contact" name="contact" required value="${esc(u.email)}">
        </div>
      </div>
      <div class="camp">
        <label for="n-descriere">Descriere</label>
        <textarea id="n-descriere" name="descriere" required maxlength="600" placeholder="Când poți juca, unde, ce stil de joc ai, ce cauți."></textarea>
      </div>
      <p class="eroare" id="n-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
        <button class="buton buton-rosu" type="submit">Publică anunțul</button>
      </div>
    </form>`;
}

function deschideFormularAnunt() {
  ceAutentificare((u) => {
    deschideDialog("Anunț nou", formularAnunt(u), (d) => {
      d.querySelector("#form-anunt").addEventListener("submit", (e) => {
        e.preventDefault();
        const date = Object.fromEntries(new FormData(e.target));
        const eroare = d.querySelector("#n-eroare");
        if (date.titlu.trim().length < 5 || date.descriere.trim().length < 15 || !date.contact.trim()) {
          eroare.textContent = "Scrie un titlu de cel puțin 5 caractere, o descriere de cel puțin 15 caractere și un contact.";
          eroare.hidden = false;
          return;
        }
        DB.adauga("anunturi", {
          tip: date.tip, titlu: date.titlu.trim(), oras: date.oras, nivel: date.nivel,
          data: date.data, contact: date.contact.trim(), descriere: date.descriere.trim(),
          autor: u.nume, autorEmail: u.email, promovat: false,
        });
        inchideDialog();
        tipSelectat = "";
        afiseazaTaburi();
        afiseazaAnunturi();
        notifica("Anunț publicat");
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("f-oras").innerHTML = optiuni(ORASE, parametruUrl("oras"), "Toate orașele");
  document.getElementById("f-nivel").innerHTML = optiuni(NIVELURI, "", "Toate nivelurile");

  afiseazaTaburi();
  afiseazaAnunturi();

  document.getElementById("taburi").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tip]");
    if (!tab) return;
    tipSelectat = tab.dataset.tip;
    afiseazaTaburi();
    afiseazaAnunturi();
  });
  document.getElementById("filtre").addEventListener("input", afiseazaAnunturi);
  document.getElementById("posteaza").addEventListener("click", deschideFormularAnunt);
  activeazaContacte(document.getElementById("lista-anunturi"));

  // link direct de pe prima pagină: comunitate.html#posteaza
  if (location.hash === "#posteaza") deschideFormularAnunt();
});
