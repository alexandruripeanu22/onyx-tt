/* =========================================================
   PAGINA CONTUL MEU
   Contul este simulat: datele stau doar în acest browser.
   Aici se vede și promovarea plătită a anunțurilor
   (o sursă de venit a platformei), tot simulată.
   ========================================================= */

function rand(titlu, subtitlu, butoane) {
  return `
    <div class="rand-cont">
      <div class="info"><strong>${esc(titlu)}</strong><span>${subtitlu}</span></div>
      <div class="butoane">${butoane}</div>
    </div>`;
}

/* Reputația de pe forum și medalia */
function blocReputatie(u) {
  if (typeof reputatii !== "function") return "";
  const r = reputatii()[u.email] || { puncte: 0 };
  const m = medalie(r.puncte);
  const urm = [...MEDALII].reverse().find((x) => x.prag > r.puncte);
  return `
    <a class="reputatie-cont" href="recenzii.html" style="text-decoration:none;color:inherit">
      ${m ? iconMedalie(m, 30) : '<span style="font-size:1.6rem" aria-hidden="true">🏓</span>'}
      <span><strong>${m ? m.nume : "Fără medalie încă"}</strong>
      <small>${r.puncte} like-uri pe forum${urm ? ` · încă ${urm.prag - r.puncte} până la ${urm.scurt.toLowerCase()}` : ""}</small></span>
    </a>`;
}

function afiseazaCont() {
  const zona = document.getElementById("continut-cont");
  const u = utilizatorCurent();

  if (!u) {
    zona.innerHTML = `
      <div style="max-width:560px">
        <div class="formular-card">
          <h2>Intră în cont</h2>
          ${formularAutentificare()}
        </div>
      </div>`;
    zona.querySelector("#form-autentificare").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = Object.fromEntries(new FormData(e.target));
      const eroare = zona.querySelector("#a-eroare");
      if (!date.nume.trim() || !/\S+@\S+\.\S+/.test(date.email) || !date.oras || !date.nivel) {
        eroare.textContent = "Completează toate câmpurile, cu o adresă de email validă.";
        eroare.hidden = false;
        return;
      }
      salveaza(CHEI.utilizator, { nume: date.nume.trim(), email: date.email.trim(), oras: date.oras, nivel: date.nivel });
      afiseazaAntet();
      afiseazaCont();
      notifica("Ai intrat în cont");
    });
    return;
  }

  const alMeu = (x) => x.autorEmail === u.email;
  const anunturi = DB.toate("anunturi").filter(alMeu);
  const produse = DB.toate("produse").filter(alMeu);
  const recenzii = DB.toate("recenzii").filter(alMeu);
  const cereri = DB.toate("cereri").filter(alMeu);
  const comenzi = DB.toate("comenzi").filter(alMeu);
  const inscrieri = DB.toate("inscrieri").filter(alMeu);
  const profil = citeste(CHEI.profil, null);
  const paletaProfil = profil && PALETE_ONYX.find((p) => p.id === profil.paletaId);

  zona.innerHTML = `
    <div class="grila-cont">
      <aside class="profil">
        <div class="avatar" aria-hidden="true">${esc(initiale(u.nume))}</div>
        <h2 style="font-size:2rem;margin-bottom:2px">${esc(u.nume)}</h2>
        <p style="color:var(--text-slab)">${esc(u.email)}<br>${esc(u.oras)} · nivel ${esc(u.nivel)}</p>
        ${blocReputatie(u)}
        <div style="display:grid;gap:8px">
          <a class="buton buton-rosu" href="comunitate.html#posteaza">Postează un anunț</a>
          <button class="buton buton-contur" type="button" id="iesi">Ieși din cont</button>
          <button class="buton-text" type="button" id="reseteaza">Readu datele demonstrative</button>
        </div>
      </aside>

      <div>
        <div class="bloc-cont">
          <h2>Profilul tău de jucător</h2>
          ${paletaProfil
            ? `<div class="banda-recomandare" style="margin-bottom:0">
                ${miniPozaOnyx(paletaProfil)}
                <div>
                  <strong>${esc(profil.profil)}</strong>
                  <span>Stil ${esc(STILURI_ONYX[profil.stil].toLowerCase())} · paleta recomandată: ${esc(paletaProfil.nume)}, ${esc(formatPret(paletaProfil.pret))} · ${esc(timpScurs(profil.data))}</span>
                </div>
                <div class="butoane">
                  <a class="buton buton-rosu buton-mic" href="produs-onyx.html?id=${esc(paletaProfil.id)}">Comandă</a>
                  <a class="buton buton-contur buton-mic" href="asistent.html">Refă testul</a>
                </div>
              </div>`
            : stareGoala("Nu ai făcut încă testul.", "Află ce fel de jucător ești cu asistentul ONYX.") + '<a class="buton buton-rosu buton-mic" href="asistent.html" style="margin-top:10px">Pornește asistentul</a>'}
        </div>

        <div class="bloc-cont">
          <h2>Comenzile mele ONYX</h2>
          ${comenzi.length
            ? comenzi.map((c) => rand(c.produse
                ? c.produse.map((x) => `${x.cantitate} × ${x.paleta}, negru și ${x.culoare.toLowerCase()}`).join("; ")
                : `${c.cantitate} × ${c.paleta}${c.culoare ? ", negru și " + c.culoare.toLowerCase() : ""}`,
                `${c.extra && c.extra.length ? "Plus: " + esc(c.extra.join(", ")) + "<br>" : ""}Comanda ${esc(c.numar)} · ${esc(formatPret(c.total))} · ${esc(c.plata)} · ${esc(timpScurs(c.creat))} · status: ${esc(c.status)}`, "")).join("")
            : stareGoala("Nu ai comandat nicio paletă ONYX.", "Găsești toată gama în pagina Palete ONYX.")}
        </div>

        <div class="bloc-cont">
          <h2>Antrenamentele mele</h2>
          ${inscrieri.length
            ? inscrieri.map((i) => rand(i.program,
                `${i.tip === "gratuit" ? "Ședință gratuită" : "Înscriere la grupă"}${i.copil ? " pentru " + esc(i.copil) : ""} · ${esc(i.sesiune)} · status: ${esc(i.status)}`,
                `<a class="buton buton-contur buton-mic" href="antrenament.html?id=${esc(i.programId)}">Vezi grupa</a>`)).join("")
            : stareGoala("Nu te-ai înscris la niciun antrenament.", "Prima ședință la Sala ONYX e gratuită. Vezi grupele în pagina Comunitate.")}
        </div>

        <div class="bloc-cont">
          <h2>Anunțurile mele</h2>
          <p style="color:var(--text-slab)">Promovează un anunț ca să apară primul în listă timp de 7 zile, la ${PRET_PROMOVARE} lei.</p>
          ${anunturi.length
            ? anunturi.map((a) => rand(a.titlu,
                `${esc(TIPURI_ANUNT[a.tip])} · ${esc(a.oras)} · ${esc(timpScurs(a.creat))}${a.promovat ? " · <strong style='color:var(--rosu);display:inline'>Promovat</strong>" : ""}`,
                `${a.promovat ? "" : `<button class="buton buton-rosu buton-mic" data-promoveaza="${esc(a.id)}">Promovează</button>`}
                 <button class="buton buton-contur buton-mic" data-sterge="anunturi:${esc(a.id)}">Șterge</button>`)).join("")
            : stareGoala("Nu ai postat încă niciun anunț.", "Caută un partener sau anunță un antrenament din pagina Comunitate.")}
        </div>

        <div class="bloc-cont">
          <h2>Echipamentul meu</h2>
          ${produse.length
            ? produse.map((p) => rand(p.titlu,
                `${p.tranzactie === "cumpar" ? "Caut" : "Vând"} · ${esc(formatPret(p.pret))} · ${esc(timpScurs(p.creat))}`,
                `<button class="buton buton-contur buton-mic" data-sterge="produse:${esc(p.id)}">Șterge</button>`)).join("")
            : stareGoala("Nu ai adăugat niciun produs.", "Vinde echipamentul pe care nu-l mai folosești din pagina Echipament.")}
        </div>

        <div class="bloc-cont">
          <h2>Recenziile mele</h2>
          ${recenzii.length
            ? recenzii.map((r) => rand(`${r.marca} ${r.produs}`,
                `${stele(r.nota)} · ${esc(timpScurs(r.creat))}`,
                `<button class="buton buton-contur buton-mic" data-sterge="recenzii:${esc(r.id)}">Șterge</button>`)).join("")
            : stareGoala("Nu ai scris nicio recenzie.", "Spune-le altor amatori ce părere ai despre paleta ta.")}
        </div>

        <div class="bloc-cont">
          <h2>Cererile mele de ofertă</h2>
          ${cereri.length
            ? cereri.map((c) => rand(`${c.pachetNume}, ${c.participanti} participanți`,
                `${esc(formatData(c.data))} · ${esc(c.oras)} · status: ${esc(c.status)}`, "")).join("")
            : stareGoala("Nu ai trimis nicio cerere.", "Organizează un turneu pentru colegi din pagina Evenimente.")}
        </div>
      </div>
    </div>`;
}

function promoveaza(id) {
  const a = DB.toate("anunturi").find((x) => x.id === id);
  deschideDialog("Promovează anunțul", `
    <p>Anunțul <strong>${esc(a.titlu)}</strong> va apărea primul în lista de anunțuri, cu eticheta „Promovat”, timp de 7 zile.</p>
    <p class="pret" style="font-family:var(--font-titlu);font-size:2.2rem;font-weight:700;color:var(--rosu);margin:0 0 8px">${PRET_PROMOVARE} lei</p>
    <p class="ajutor">Plata este simulată în acest proiect: nu se introduc date de card și nu se percepe nimic.</p>
    <div class="subsol-dialog">
      <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
      <button class="buton buton-rosu" type="button" id="confirma-promovare">Promovează pentru ${PRET_PROMOVARE} lei</button>
    </div>`, (d) => {
    d.querySelector("#confirma-promovare").addEventListener("click", () => {
      DB.actualizeaza("anunturi", id, { promovat: true });
      inchideDialog();
      afiseazaCont();
      notifica("Anunț promovat");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  afiseazaCont();

  document.getElementById("continut-cont").addEventListener("click", (e) => {
    const sterge = e.target.closest("[data-sterge]");
    if (sterge) {
      const [tip, id] = sterge.dataset.sterge.split(":");
      if (confirm("Sigur vrei să ștergi?")) {
        DB.sterge(tip, id);
        afiseazaCont();
        notifica("Șters");
      }
      return;
    }
    const promovare = e.target.closest("[data-promoveaza]");
    if (promovare) { promoveaza(promovare.dataset.promoveaza); return; }

    if (e.target.id === "iesi") {
      localStorage.removeItem(CHEI.utilizator);
      afiseazaAntet();
      afiseazaCont();
      notifica("Ai ieșit din cont");
    }
    if (e.target.id === "reseteaza" && confirm("Readuci anunțurile, produsele și recenziile demonstrative? Ce ai adăugat tu se va șterge.")) {
      initializeazaDate(true);
      afiseazaCont();
      notifica("Datele demonstrative au fost readuse");
    }
  });
});
