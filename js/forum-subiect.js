/* =========================================================
   PAGINA UNUI SUBIECT DE PE FORUM
   forum-subiect.html?id=...
   Întrebarea, răspunsurile, „Util”, „Raportează”
   și formularul de răspuns (doar cu cont).
   ========================================================= */

const idSubiect = parametruUrl("id");
let ordineRaspunsuri = "utile";

let raspundeLa = null; // id-ul răspunsului la care se scrie acum un răspuns

function carduriOnyx(ids) {
  return `<div class="recomandari-onyx">${ids.map((id) => {
    const p = PALETE_ONYX.find((x) => x.id === id);
    if (!p) return "";
    return `
      <a class="recomandare-onyx" href="produs-onyx.html?id=${p.id}">
        ${miniPozaOnyx(p)}
        <span><strong>${esc(p.nume)}</strong><small>${esc(p.profil)} · ${formatPret(p.pret)}</small></span>
        <span class="sageata" aria-hidden="true">→</span>
      </a>`;
  }).join("")}</div>`;
}

function blocRaspuns(r, s, u, rep, copii) {
  const alMeu = u && r.autorEmail === u.email;
  const eOnyx = r.autorEmail === ONYX_EMAIL;
  const raspunsuriCopii = (copii || []).map((c) => blocRaspuns(c, s, u, rep, null)).join("");
  if (esteAscuns(r)) {
    return `<article class="raspuns ascuns" id="r-${r.id}"><p>Acest răspuns a fost ascuns în urma raportărilor și este verificat de echipa forumului.</p></article>${raspunsuriCopii ? `<div class="fir">${raspunsuriCopii}</div>` : ""}`;
  }
  const eCopil = !!r.parinteId;
  return `
    <article class="raspuns ${eOnyx ? "raspuns-onyx" : ""} ${eCopil ? "raspuns-copil" : ""}" id="r-${r.id}">
      <div class="avatar-mic ${eOnyx ? "avatar-onyx" : ""}" aria-hidden="true">${eOnyx ? "O" : esc(initiale(r.autor))}</div>
      <div class="corp-raspuns">
        <p class="meta-subiect">
          <strong>${esc(r.autor)}</strong> ${insignaAutor(r, rep)}
          ${r.autorEmail === s.autorEmail && s.autorEmail !== DEMO ? '<span class="eticheta eticheta-op">Autorul întrebării</span>' : ""}
          <span>${eOnyx ? "" : esc(r.nivel) + " · "}${esc(timpForum(r.creat))}</span>
        </p>
        <p class="text-mesaj">${esc(r.text)}</p>
        ${r.onyx ? carduriOnyx(r.onyx) : ""}
        ${aRaportat(r.id, u) ? '<p class="nota-raport">Ai raportat acest răspuns. Echipa forumului îl verifică.</p>' : ""}
        <div class="subsol-mesaj">
          <div class="actiuni-stanga">
            ${butoaneMesaj(r, u)}
            <button type="button" class="buton-raspunde" data-raspunde="${eCopil ? r.parinteId : r.id}" data-catre="${esc(r.autor)}">
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z" fill="currentColor"/></svg>
              Răspunde
            </button>
          </div>
          ${alMeu ? `<button type="button" class="buton-text" data-sterge-raspuns="${r.id}">Șterge</button>` : ""}
        </div>
        ${!eCopil && raspundeLa === r.id ? formularCopil(r, u) : ""}
      </div>
    </article>
    ${raspunsuriCopii ? `<div class="fir">${raspunsuriCopii}</div>` : ""}`;
}

function formularCopil(r, u) {
  return `
    <form class="form-copil" data-parinte="${r.id}" novalidate>
      <label for="copil-${r.id}" class="vizual-ascuns">Răspunsul tău către ${esc(r.autor)}</label>
      <textarea id="copil-${r.id}" name="text" maxlength="1000" rows="3" placeholder="Răspunde-i lui ${esc(r.autor)}..."></textarea>
      <div class="subsol-dialog">
        <button class="buton buton-contur buton-mic" type="button" data-anuleaza>Renunță</button>
        <button class="buton buton-rosu buton-mic" type="submit">Trimite</button>
      </div>
    </form>`;
}

function formularRaspuns(u) {
  if (!u) {
    return `
      <div class="raspunde-fara-cont">
        <p><strong>Vrei să răspunzi?</strong> Intră în contul tău ca să poți scrie pe forum.</p>
        <button class="buton buton-rosu" type="button" id="cont-pentru-raspuns">Intră în cont ca să răspunzi</button>
      </div>`;
  }
  return `
    <form id="form-raspuns" class="form-raspuns" novalidate>
      <label for="text-raspuns">Răspunsul tău</label>
      <textarea id="text-raspuns" name="text" required maxlength="2000" placeholder="Scrie un răspuns util. Dacă recomanzi un produs, spune și de ce."></textarea>
      <p class="eroare" id="raspuns-eroare" hidden></p>
      <div class="subsol-dialog">
        <span class="ajutor" style="margin-right:auto">Scrii ca ${esc(u.nume)}</span>
        <button class="buton buton-rosu" type="submit">Publică răspunsul</button>
      </div>
    </form>`;
}

function afiseaza() {
  const zona = document.getElementById("subiect");
  const s = subiect(idSubiect);
  const u = utilizatorCurent();
  if (!s) {
    zona.innerHTML = stareGoala("Subiectul nu a fost găsit.", "Poate a fost șters. Întoarce-te la forum.") +
      '<p style="text-align:center"><a class="buton buton-contur" href="recenzii.html">Înapoi la forum</a></p>';
    return;
  }
  seteazaSEO({
    titlu: `${s.titlu} | Forum ${SITE.nume}`,
    descriere: s.text,
    cale: `forum-subiect.html?id=${encodeURIComponent(s.id)}`,
  });

  const toate = raspunsuriLa(s.id);
  const rep = reputatii();
  const raspunsuri = toate.filter((r) => !r.parinteId);
  raspunsuri.sort((a, b) => ordineRaspunsuri === "utile" ? scor(b) - scor(a) : new Date(a.creat) - new Date(b.creat));
  const copiiLui = (id) => toate.filter((r) => r.parinteId === id).sort((a, b) => new Date(a.creat) - new Date(b.creat));
  const alMeu = u && s.autorEmail === u.email && s.tip === "intrebare";

  zona.innerHTML = `
    <nav class="fir-ariadna" aria-label="Unde te afli">
      <a href="recenzii.html">Forum</a> / <a href="recenzii.html?categorie=${s.categorie}">${esc(numeCategorieForum(s.categorie))}</a>
    </nav>

    ${esteAscuns(s) ? '<div class="gol"><strong>Acest subiect a fost ascuns în urma raportărilor.</strong>Echipa forumului îl verifică.</div>' : `
    <article class="subiect-deschis">
      <p class="meta-subiect">
        <span class="eticheta eticheta-categorie">${esc(numeCategorieForum(s.categorie))}</span>
        ${s.fixat ? '<span class="eticheta eticheta-fixat">📌 Fixat</span>' : ""}
        <span class="autor-cu-insigna">${esc(s.autor)} ${insignaAutor(s, rep)}</span>
        <span>${s.fixat ? "actualizat automat" : esc(s.nivel) + " · " + esc(timpForum(s.creat))}</span>
      </p>
      <h1>${esc(s.titlu)}</h1>
      ${s.tip === "recenzie" ? `<p class="nota-subiect">${stele(s.nota)} <span>Recenzie · ${esc(s.categorieProdus || "")}</span></p>` : ""}
      <p class="text-mesaj">${esc(s.text)}</p>
      ${s.tip === "turnee" ? listaTurneeCompleta() : ""}
      ${aRaportat(s.id, u) ? '<p class="nota-raport">Ai raportat acest subiect. Echipa forumului îl verifică.</p>' : ""}
      <div class="subsol-mesaj">
        ${s.fixat ? '<a class="buton buton-contur buton-mic" href="comunitate.html#posteaza">Anunță un turneu</a>' : butoaneMesaj(s, u)}
        ${alMeu ? `<button type="button" class="buton-text" id="sterge-subiect">Șterge întrebarea</button>` : ""}
      </div>
    </article>`}

    <div class="cap-raspunsuri">
      <h2>${toate.length === 0 ? "Niciun răspuns încă" : toate.length === 1 ? "1 răspuns" : toate.length + " răspunsuri"}</h2>
      ${raspunsuri.length > 1 ? `
        <div class="taburi taburi-mici" role="group" aria-label="Ordinea răspunsurilor" id="ordine-raspunsuri">
          <button class="tab" type="button" data-ordine="utile" aria-pressed="${ordineRaspunsuri === "utile"}">Cele mai utile</button>
          <button class="tab" type="button" data-ordine="vechi" aria-pressed="${ordineRaspunsuri === "vechi"}">În ordinea scrierii</button>
        </div>` : ""}
    </div>
    <div class="lista-raspunsuri">
      ${raspunsuri.length ? raspunsuri.map((r) => blocRaspuns(r, s, u, rep, copiiLui(r.id))).join("") : '<p class="ajutor">Fii primul care răspunde.</p>'}
    </div>
    ${formularRaspuns(u)}`;

  const form = zona.querySelector("#form-raspuns");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = form.text.value.trim();
    if (text.length < 5) {
      const er = zona.querySelector("#raspuns-eroare");
      er.textContent = "Scrie un răspuns de cel puțin 5 caractere.";
      er.hidden = false;
      return;
    }
    const nou = { id: idNou(), subiectId: s.id, text, autor: u.nume, nivel: u.nivel, autorEmail: u.email, creat: new Date().toISOString(), voturiDemo: 0 };
    salveaza(CHEI.forumRaspunsuri, citeste(CHEI.forumRaspunsuri, []).concat(nou));
    ordineRaspunsuri = "vechi";
    afiseaza();
    notifica("Răspuns publicat");
    document.getElementById("r-" + nou.id).scrollIntoView({ block: "center", behavior: "smooth" });
  });
}

function listaTurneeCompleta() {
  const t = turneeViitoare();
  if (!t.length) return "";
  return `<ul class="lista-turnee lista-turnee-mare">${t.map((a) => `
    <li>
      <span class="data-turneu">${a.data ? esc(formatData(a.data)) : "În curând"}</span>
      <span><strong>${esc(a.titlu)}</strong><small>${esc(a.oras)} · nivel ${esc(a.nivel)}</small><span class="desc-turneu">${esc(a.descriere)}</span></span>
      <a class="buton buton-contur buton-mic" href="comunitate.html?tip=concurs">Vezi anunțul</a>
    </li>`).join("")}</ul>`;
}

document.addEventListener("DOMContentLoaded", () => {
  afiseaza();
  document.getElementById("subiect").addEventListener("submit", (e) => {
    const f = e.target.closest(".form-copil");
    if (!f) return;
    e.preventDefault();
    const u = utilizatorCurent();
    const text = f.text.value.trim();
    if (!u || text.length < 2) return;
    const nou = { id: idNou(), subiectId: idSubiect, parinteId: f.dataset.parinte, text, autor: u.nume, nivel: u.nivel, autorEmail: u.email, creat: new Date().toISOString(), voturiDemo: 0 };
    salveaza(CHEI.forumRaspunsuri, citeste(CHEI.forumRaspunsuri, []).concat(nou));
    raspundeLa = null;
    afiseaza();
    notifica("Răspuns publicat");
    document.getElementById("r-" + nou.id).scrollIntoView({ block: "center", behavior: "smooth" });
  });
  document.getElementById("subiect").addEventListener("click", (e) => {
    const vot = e.target.closest("[data-vot]");
    if (vot) { cuCont((u) => { comutaVot(vot.dataset.vot, u); afiseaza(); }, "Ca să apreciezi un răspuns trebuie mai întâi să intri în contul tău personal."); return; }
    const rap = e.target.closest("[data-raport]");
    if (rap) { deschideRaportare(rap.dataset.raport, afiseaza); return; }
    const rasp = e.target.closest("[data-raspunde]");
    if (rasp) {
      cuCont(() => {
        raspundeLa = rasp.dataset.raspunde;
        afiseaza();
        const t = document.getElementById("copil-" + raspundeLa);
        if (t) { if (rasp.dataset.catre && rasp.dataset.raspunde !== rasp.closest(".raspuns").id.slice(2)) t.value = "@" + rasp.dataset.catre + " "; t.focus(); }
      }, "Ca să răspunzi pe forum trebuie mai întâi să intri în contul tău personal.");
      return;
    }
    if (e.target.closest("[data-anuleaza]")) { raspundeLa = null; afiseaza(); return; }
    const ord = e.target.closest("[data-ordine]");
    if (ord) { ordineRaspunsuri = ord.dataset.ordine; afiseaza(); return; }
    if (e.target.id === "cont-pentru-raspuns") { cuCont(() => { afiseaza(); document.getElementById("text-raspuns").focus(); }, "Ca să răspunzi pe forum trebuie mai întâi să intri în contul tău personal."); return; }
    const st = e.target.closest("[data-sterge-raspuns]");
    if (st && confirm("Ștergi răspunsul?")) {
      salveaza(CHEI.forumRaspunsuri, citeste(CHEI.forumRaspunsuri, []).filter((r) => r.id !== st.dataset.stergeRaspuns && r.parinteId !== st.dataset.stergeRaspuns));
      afiseaza(); notifica("Răspuns șters"); return;
    }
    if (e.target.id === "sterge-subiect" && confirm("Ștergi întrebarea și toate răspunsurile ei?")) {
      salveaza(CHEI.forum, citeste(CHEI.forum, []).filter((x) => x.id !== idSubiect));
      salveaza(CHEI.forumRaspunsuri, citeste(CHEI.forumRaspunsuri, []).filter((r) => r.subiectId !== idSubiect));
      location.href = "recenzii.html";
    }
  });
});
