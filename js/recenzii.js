/* =========================================================
   PAGINA FORUM (fosta pagină de recenzii)
   Lista de subiecte, cu categorii, căutare și ordonare.
   Fiecare subiect se deschide în forum-subiect.html.
   ========================================================= */

let categorieForum = "";
let ordineForum = "populare";

function listaTurnee(max) {
  const t = turneeViitoare().slice(0, max || 99);
  if (!t.length) return "";
  return `<ul class="lista-turnee">${t.map((a) => `
    <li>
      <span class="data-turneu">${a.data ? esc(formatData(a.data)) : "Data în curând"}</span>
      <span><strong>${esc(a.titlu)}</strong><small>${esc(a.oras)} · nivel ${esc(a.nivel)}</small></span>
      <a href="comunitate.html?tip=concurs">Detalii</a>
    </li>`).join("")}</ul>`;
}

function cardSubiect(s, u, rep) {
  const nr = raspunsuriLa(s.id).length;
  if (s.tip === "turnee") {
    return `
    <article class="subiect subiect-fixat">
      <div class="corp-subiect">
        <p class="meta-subiect">
          <span class="eticheta eticheta-fixat">📌 Fixat</span>
          <button type="button" class="eticheta eticheta-categorie" data-categorie="${s.categorie}">${esc(numeCategorieForum(s.categorie))}</button>
          <span>${esc(s.autor)}</span> ${insignaAutor(s, rep)}
        </p>
        <h3><a href="forum-subiect.html?id=turnee">${esc(s.titlu)}</a></h3>
        <p class="previzualizare">${esc(s.text)}</p>
        ${listaTurnee(3)}
        <div class="subsol-fixat">
          <a class="numar-raspunsuri" href="forum-subiect.html?id=turnee">${nr === 0 ? "Pune o întrebare despre turnee" : nr === 1 ? "1 răspuns" : nr + " răspunsuri"}</a>
          <a class="buton buton-contur buton-mic" href="comunitate.html#posteaza">Anunță un turneu</a>
        </div>
      </div>
    </article>`;
  }
  if (esteAscuns(s)) {
    return `<article class="subiect ascuns"><p>Acest subiect a fost ascuns în urma raportărilor și este verificat de echipa forumului.</p></article>`;
  }
  return `
    <article class="subiect">
      <div class="vot-coloana">${butoaneMesaj(s, u).replace('<div class="actiuni-mesaj">', '<div class="actiuni-mesaj vertical">')}</div>
      <div class="corp-subiect">
        <p class="meta-subiect">
          <button type="button" class="eticheta eticheta-categorie" data-categorie="${s.categorie}">${esc(numeCategorieForum(s.categorie))}</button>
          <span class="autor-cu-insigna">${esc(s.autor)} ${insignaAutor(s, rep)}</span>
          <span>${esc(s.nivel)} · ${esc(timpForum(s.creat))}</span>
        </p>
        <h3><a href="forum-subiect.html?id=${encodeURIComponent(s.id)}">${esc(s.titlu)}</a></h3>
        ${s.tip === "recenzie" ? `<p class="nota-subiect">${stele(s.nota)} <span>${esc(s.categorieProdus || "")}</span></p>` : ""}
        <p class="previzualizare">${esc(s.text)}</p>
        <a class="numar-raspunsuri" href="forum-subiect.html?id=${encodeURIComponent(s.id)}">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 4h16v12H8l-4 4V4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
          ${nr === 0 ? "Niciun răspuns încă" : nr === 1 ? "1 răspuns" : nr + " răspunsuri"}
        </a>
      </div>
    </article>`;
}

function afiseazaCategorii() {
  const toate = toateSubiectele();
  const rand = (id, nume, n) => `<li><button type="button" data-categorie="${id}" aria-pressed="${categorieForum === id}">${esc(nume)}<span>${n}</span></button></li>`;
  document.getElementById("lista-categorii").innerHTML =
    rand("", "Toate subiectele", toate.length) +
    CATEGORII_FORUM.map((c) => rand(c.id, c.nume, toate.filter((s) => s.categorie === c.id).length)).join("");
}

function afiseazaSubiecte() {
  const u = utilizatorCurent();
  const cautare = document.getElementById("f-cautare").value.trim().toLowerCase();
  let lista = toateSubiectele().filter((s) =>
    (!categorieForum || s.categorie === categorieForum) &&
    (!cautare || (s.titlu + " " + s.text).toLowerCase().includes(cautare))
  );
  if (ordineForum === "fara") lista = lista.filter((s) => !s.fixat && raspunsuriLa(s.id).length === 0);
  lista.sort((a, b) => (b.fixat === true) - (a.fixat === true) || (ordineForum === "populare"
    ? (scor(b) + raspunsuriLa(b.id).length * 2) - (scor(a) + raspunsuriLa(a.id).length * 2)
    : new Date(b.creat) - new Date(a.creat)));
  const rep = reputatii();

  document.getElementById("numar-rezultate").textContent =
    (categorieForum ? numeCategorieForum(categorieForum) + " · " : "") + (lista.length === 1 ? "1 subiect" : `${lista.length} subiecte`);
  document.getElementById("lista-subiecte").innerHTML = lista.length
    ? lista.map((s) => cardSubiect(s, u, rep)).join("")
    : stareGoala("Niciun subiect aici încă.", "Pune tu prima întrebare.");
  afiseazaCategorii();
  afiseazaClasament(rep);
}

/* Medaliile și cei mai apreciați membri */
function afiseazaClasament(rep) {
  const top = Object.values(rep).sort((a, b) => b.puncte - a.puncte).slice(0, 5);
  document.getElementById("clasament-forum").innerHTML = `
    <h2>Medalii</h2>
    <p class="ajutor" style="margin:0 0 8px">Primești medalii după like-urile adunate pe întrebări și răspunsuri.</p>
    <ul class="legenda-medalii">
      ${MEDALII.map((m) => `<li>${iconMedalie(m, 22)}<span><strong>${m.scurt}</strong><small>de la ${m.prag} like-uri</small></span></li>`).join("")}
    </ul>
    <h2 style="margin-top:14px">Cei mai apreciați</h2>
    <ol class="top-membri">
      ${top.map((r) => { const m = medalie(r.puncte); return `<li><span>${esc(r.autor)}</span>${m ? iconMedalie(m, 16) : ""}<small>${r.puncte}</small></li>`; }).join("")}
    </ol>`;
}

function alegeCategorie(id) {
  categorieForum = id;
  afiseazaSubiecte();
}

/* ---------- Întrebare nouă ---------- */
function deschideIntrebareNoua() {
  cuCont((u) => {
    deschideDialog("Pune o întrebare", `
      <form id="form-intrebare" novalidate>
        <div class="camp">
          <label for="i-categorie">Categoria</label>
          <select id="i-categorie" name="categorie">
            ${CATEGORII_FORUM.filter((c) => c.id !== "recenzii").map((c) => `<option value="${c.id}" ${c.id === (categorieForum && categorieForum !== "recenzii" ? categorieForum : "echipament") ? "selected" : ""}>${esc(c.nume)}</option>`).join("")}
          </select>
        </div>
        <div class="camp">
          <label for="i-titlu">Întrebarea ta</label>
          <input id="i-titlu" name="titlu" required maxlength="140" placeholder="ex. Ce lemn îmi recomandați pentru stilul allround?">
        </div>
        <div class="camp">
          <label for="i-text">Detalii</label>
          <textarea id="i-text" name="text" required maxlength="2000" placeholder="Nivelul tău, ce ai încercat deja, bugetul. Cu cât dai mai multe detalii, cu atât primești răspunsuri mai bune."></textarea>
        </div>
        <p class="ajutor">Fii respectuos. Mesajele jignitoare pot fi raportate și se ascund automat.</p>
        <p class="eroare" id="i-eroare" hidden></p>
        <div class="subsol-dialog">
          <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
          <button class="buton buton-rosu" type="submit">Publică întrebarea</button>
        </div>
      </form>`, (d) => {
      d.querySelector("#form-intrebare").addEventListener("submit", (e) => {
        e.preventDefault();
        const date = Object.fromEntries(new FormData(e.target));
        const eroare = d.querySelector("#i-eroare");
        if (date.titlu.trim().length < 10 || date.text.trim().length < 20) {
          eroare.textContent = "Scrie o întrebare de cel puțin 10 caractere și detalii de cel puțin 20.";
          eroare.hidden = false;
          return;
        }
        const nou = {
          id: idNou(), tip: "intrebare", categorie: date.categorie, titlu: date.titlu.trim(), text: date.text.trim(),
          autor: u.nume, nivel: u.nivel, autorEmail: u.email, creat: new Date().toISOString(), voturiDemo: 0,
        };
        salveaza(CHEI.forum, [nou].concat(citeste(CHEI.forum, [])));
        location.href = `forum-subiect.html?id=${encodeURIComponent(nou.id)}`;
      });
    });
  }, "Ca să pui o întrebare pe forum trebuie mai întâi să intri în contul tău personal.");
}

/* ---------- Recenzie nouă (rămâne ca înainte, dar apare pe forum) ---------- */
function formularRecenzie(u) {
  const steleInput = [5, 4, 3, 2, 1].map((n) => `
    <input type="radio" id="nota-${n}" name="nota" value="${n}">
    <label for="nota-${n}" title="${n} din 5">★<span class="vizual-ascuns">${n} stele</span></label>`).join("");
  return `
    <form id="form-recenzie" novalidate>
      <div class="camp-dublu">
        <div class="camp">
          <label for="r-marca">Marcă</label>
          <input id="r-marca" name="marca" required placeholder="ex. Butterfly">
        </div>
        <div class="camp">
          <label for="r-produs">Model</label>
          <input id="r-produs" name="produs" required placeholder="ex. Tenergy 05">
        </div>
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="r-categorie">Categorie</label>
          <select id="r-categorie" name="categorie">${optiuni(CATEGORII_ECHIPAMENT, "Fețe")}</select>
        </div>
        <div class="camp">
          <label for="r-nivel">Nivelul tău</label>
          <select id="r-nivel" name="nivel">${optiuni(NIVELURI, u.nivel)}</select>
        </div>
      </div>
      <fieldset class="camp" style="border:none;padding:0;margin:0 0 14px">
        <legend style="font-weight:600;font-size:.92rem;margin-bottom:4px">Nota ta</legend>
        <div class="alegere-nota">${steleInput}</div>
      </fieldset>
      <div class="camp">
        <label for="r-text">Părerea ta</label>
        <textarea id="r-text" name="text" required maxlength="800" placeholder="Viteză, control, cât a ținut, cui l-ai recomanda."></textarea>
        <p class="ajutor">Cel puțin 30 de caractere. Recenzia apare pe forum, în categoria Recenzii, și alții pot răspunde la ea.</p>
      </div>
      <p class="eroare" id="r-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
        <button class="buton buton-rosu" type="submit">Publică recenzia</button>
      </div>
    </form>`;
}

function deschideFormularRecenzie() {
  cuCont((u) => {
    deschideDialog("Recenzie nouă", formularRecenzie(u), (d) => {
      d.querySelector("#form-recenzie").addEventListener("submit", (e) => {
        e.preventDefault();
        const date = Object.fromEntries(new FormData(e.target));
        const eroare = d.querySelector("#r-eroare");
        if (!date.marca.trim() || !date.produs.trim() || !date.nota || date.text.trim().length < 30) {
          eroare.textContent = "Completează marca, modelul, alege o notă și scrie cel puțin 30 de caractere.";
          eroare.hidden = false;
          return;
        }
        DB.adauga("recenzii", {
          marca: date.marca.trim(), produs: date.produs.trim(), categorie: date.categorie,
          nivel: date.nivel, nota: Number(date.nota), text: date.text.trim(),
          autor: u.nume, autorEmail: u.email,
        });
        inchideDialog();
        categorieForum = "recenzii";
        ordineForum = "noi";
        marcheazaOrdinea();
        afiseazaSubiecte();
        notifica("Recenzie publicată");
      });
    });
  }, "Ca să scrii o recenzie trebuie mai întâi să intri în contul tău personal.");
}

function marcheazaOrdinea() {
  document.querySelectorAll("#ordine-forum .tab").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.ordine === ordineForum)));
}

document.addEventListener("DOMContentLoaded", () => {
  // link vechi din echipament: recenzii.html?q=Butterfly
  const q = parametruUrl("q");
  if (q) { document.getElementById("f-cautare").value = q; categorieForum = "recenzii"; }
  const c = parametruUrl("categorie");
  if (c && CATEGORII_FORUM.some((x) => x.id === c)) categorieForum = c;

  afiseazaSubiecte();

  document.getElementById("f-cautare").addEventListener("input", afiseazaSubiecte);
  document.getElementById("pune-intrebare").addEventListener("click", deschideIntrebareNoua);
  document.getElementById("scrie-recenzie").addEventListener("click", deschideFormularRecenzie);

  document.getElementById("ordine-forum").addEventListener("click", (e) => {
    const t = e.target.closest("[data-ordine]");
    if (!t) return;
    ordineForum = t.dataset.ordine;
    marcheazaOrdinea();
    afiseazaSubiecte();
  });

  document.querySelector("main").addEventListener("click", (e) => {
    const cat = e.target.closest("[data-categorie]");
    if (cat) { alegeCategorie(cat.dataset.categorie); return; }
    const vot = e.target.closest("[data-vot]");
    if (vot) { cuCont((u) => { comutaVot(vot.dataset.vot, u); afiseazaSubiecte(); }, "Ca să apreciezi un mesaj trebuie mai întâi să intri în contul tău personal."); return; }
    const rap = e.target.closest("[data-raport]");
    if (rap) deschideRaportare(rap.dataset.raport, afiseazaSubiecte);
  });
});
