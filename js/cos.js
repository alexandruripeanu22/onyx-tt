/* =========================================================
   COȘUL DE CUMPĂRĂTURI
   Paletele adăugate din magazin rămân în coș (localStorage)
   până când comanda e finalizată.
   ========================================================= */

let extraCos = [];

function afiseazaCos() {
  const zona = document.getElementById("pagina-cos");
  const t = totalCos(citesteCos(), extraCos);

  if (!t.randuri.length) {
    zona.innerHTML = `
      <div class="cos-gol">
        <span class="icon-cos-gol">${ICON_COS}</span>
        <h2>Coșul tău e gol</h2>
        <p>Alege una sau mai multe palete ONYX și apasă „Adaugă în coș”. Le comanzi pe toate odată, la final.</p>
        <a class="buton buton-rosu" href="echipament.html?arata=onyx">Vezi paletele ONYX</a>
      </div>`;
    return;
  }

  const lipsaGratuit = LIVRARE_GRATUITA_PESTE - t.subtotal;
  zona.innerHTML = `
    <div class="aranjare-cos">
      <div>
        <ul class="lista-cos">
          ${t.randuri.map((r, i) => `
            <li class="rand-cos" data-index="${i}">
              <a class="poza-rand-cos" href="${linkProdusOnyx(r.p.id)}" data-poza-cos="${i}" aria-hidden="true" tabindex="-1"></a>
              <div class="info-rand-cos">
                <span class="eticheta">${STILURI_ONYX[r.p.stil]}</span>
                <a class="nume-rand-cos" href="${linkProdusOnyx(r.p.id)}">${esc(r.p.nume)}</a>
                <label class="culoare-rand-cos">
                  <span>Fața colorată</span>
                  <select data-culoare-cos="${i}">
                    ${CULORI_ONYX.map((c) => `<option value="${c.id}" ${c.id === r.culoare ? "selected" : ""}>${esc(c.nume)}${c.id === "rosu" ? "" : " (+" + PRET_CULOARE + " lei)"}</option>`).join("")}
                  </select>
                </label>
                <span class="pret-bucata">${formatPret(r.pretBucata)} / bucată</span>
              </div>
              <div class="cantitate-cos" aria-label="Cantitate">
                <button type="button" data-minus="${i}" aria-label="Scade cantitatea" ${r.cantitate <= 1 ? "disabled" : ""}>−</button>
                <span>${r.cantitate}</span>
                <button type="button" data-plus="${i}" aria-label="Crește cantitatea" ${r.cantitate >= MAX_BUCATI_RAND ? "disabled" : ""}>+</button>
              </div>
              <strong class="suma-rand-cos">${formatPret(r.suma)}</strong>
              <button class="sterge-rand-cos" type="button" data-sterge="${i}" aria-label="Scoate ${esc(r.p.nume)} din coș">×</button>
            </li>`).join("")}
        </ul>

        <fieldset class="grup-comanda extra-cos">
          <legend>Adaugă la comandă, cu reducere</legend>
          ${EXTRA_ONYX.map((x) => `
            <label class="optiune-extra">
              <input type="checkbox" name="extra" value="${x.id}" ${extraCos.includes(x.id) ? "checked" : ""}>
              <span>${esc(x.nume)}</span>
              <span class="pret-extra"><s>${formatPret(x.pretNormal)}</s> <strong>${formatPret(x.pret)}</strong></span>
            </label>`).join("")}
        </fieldset>
        <a class="buton buton-contur buton-mic" href="echipament.html?arata=onyx">← Continuă cumpărăturile</a>
      </div>

      <aside class="sumar-cos">
        <h2>Sumar comandă</h2>
        <div class="total-comanda">
          <span>Palete (${t.bucati} ${t.bucati === 1 ? "bucată" : "bucăți"})</span><span>${formatPret(t.palete)}</span>
          ${t.extra.map((x) => `<span>${esc(x.nume)}</span><span>${formatPret(x.pret)}</span>`).join("")}
          <span>Livrare</span><span>${t.livrare ? formatPret(t.livrare) : "gratuită"}</span>
          ${t.economie ? `<span class="economie">Economisești</span><span class="economie">${formatPret(t.economie)}</span>` : ""}
          <strong>Total</strong><strong>${formatPret(t.total)}</strong>
        </div>
        ${lipsaGratuit > 0 ? `<p class="ajutor">Mai adaugă ${formatPret(lipsaGratuit)} și livrarea e gratuită.</p>` : `<p class="ajutor livrare-ok">✓ Ai livrare gratuită.</p>`}
        <button class="buton buton-rosu buton-lat" type="button" id="finalizeaza">Finalizează comanda</button>
        ${blocGarantie()}
      </aside>
    </div>`;

  // pozele, în culoarea aleasă pe fiecare rând
  t.randuri.forEach((r, i) => afiseazaPozaColorata(zona.querySelector(`[data-poza-cos="${i}"]`), r.p, r.culoare));
}

function modificaRand(i, schimbare) {
  const cos = citesteCos();
  if (!cos[i]) return;
  schimbare(cos, cos[i]);
  // două rânduri cu același model și aceeași culoare devin unul
  const unite = [];
  cos.forEach((r) => {
    const exista = unite.find((u) => u.id === r.id && u.culoare === r.culoare);
    if (exista) exista.cantitate = Math.min(MAX_BUCATI_RAND, exista.cantitate + r.cantitate);
    else if (r.cantitate > 0) unite.push(r);
  });
  salveazaCos(unite);
  afiseazaCos();
}

function deschideFinalizare() {
  const u = utilizatorCurent();
  const t = totalCos(citesteCos(), extraCos);
  deschideDialog("Finalizează comanda", `
    <form id="form-cos" novalidate>
      <div class="total-comanda" style="margin-top:0">
        ${t.randuri.map((r) => `<span>${r.cantitate} × ${esc(r.p.nume)}, ${esc(r.culoareObj.nume.toLowerCase())}</span><span>${formatPret(r.suma)}</span>`).join("")}
        ${t.extra.map((x) => `<span>${esc(x.nume)}</span><span>${formatPret(x.pret)}</span>`).join("")}
        <span>Livrare</span><span>${t.livrare ? formatPret(t.livrare) : "gratuită"}</span>
        <strong>Total</strong><strong>${formatPret(t.total)}</strong>
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="c-nume">Nume și prenume</label>
          <input id="c-nume" name="nume" required autocomplete="name" value="${esc(u ? u.nume : "")}">
        </div>
        <div class="camp">
          <label for="c-telefon">Telefon</label>
          <input id="c-telefon" name="telefon" type="tel" required autocomplete="tel" placeholder="07xx xxx xxx">
        </div>
      </div>
      <div class="camp-dublu">
        <div class="camp">
          <label for="c-email">Email</label>
          <input id="c-email" name="email" type="email" required autocomplete="email" value="${esc(u ? u.email : "")}">
        </div>
        <div class="camp">
          <label for="c-oras">Oraș</label>
          <select id="c-oras" name="oras">${optiuni(ORASE, u ? u.oras : "București")}</select>
        </div>
      </div>
      <div class="camp">
        <label for="c-adresa">Adresa de livrare</label>
        <input id="c-adresa" name="adresa" required autocomplete="street-address" placeholder="Strada, numărul, blocul, apartamentul">
      </div>
      <fieldset class="camp" style="border:none;padding:0;margin:0 0 14px">
        <legend style="font-weight:600;font-size:.92rem;margin-bottom:6px">Plata</legend>
        <label class="optiune-plata"><input type="radio" name="plata" value="Ramburs la curier" checked> Ramburs, la curier</label>
        <label class="optiune-plata"><input type="radio" name="plata" value="Card la livrare"> Card, la livrare</label>
      </fieldset>
      <p class="ajutor">Comanda este simulată în acest proiect: nu se plătește și nu se livrează nimic.</p>
      <p class="eroare" id="c-eroare" hidden></p>
      <div class="subsol-dialog">
        <button class="buton buton-contur" type="button" onclick="inchideDialog()">Înapoi la coș</button>
        <button class="buton buton-rosu" type="submit">Plasează comanda</button>
      </div>
    </form>`, (d) => {
    d.querySelector("#form-cos").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = Object.fromEntries(new FormData(e.target));
      const probleme = [];
      if (!date.nume.trim()) probleme.push("numele");
      if (date.telefon.replace(/\D/g, "").length < 10) probleme.push("un telefon de 10 cifre");
      if (!/\S+@\S+\.\S+/.test(date.email)) probleme.push("un email valid");
      if (date.adresa.trim().length < 8) probleme.push("adresa completă");
      const eroare = d.querySelector("#c-eroare");
      if (probleme.length) {
        eroare.textContent = "Mai trebuie: " + probleme.join(", ") + ".";
        eroare.hidden = false;
        return;
      }
      const numar = "ONX-" + Date.now().toString().slice(-6);
      const produse = t.randuri.map((r) => ({ paletaId: r.p.id, paleta: r.p.nume, cantitate: r.cantitate, culoare: r.culoareObj.nume }));
      DB.adauga("comenzi", {
        numar, produse, paletaId: produse[0].paletaId,
        paleta: produse.map((x) => x.paleta).join(", "), cantitate: t.bucati,
        extra: t.extra.map((x) => x.nume), total: t.total,
        nume: date.nume.trim(), telefon: date.telefon, email: date.email.trim(),
        oras: date.oras, adresa: date.adresa.trim(), plata: date.plata,
        status: "Plasată", autorEmail: u ? u.email : date.email.trim(),
      });
      salveazaCos([]);
      extraCos = [];
      afiseazaCos();
      deschideDialog("Comanda a fost plasată", `
        <div class="confirmare">
          <h3>Mulțumim, ${esc(date.nume.trim().split(" ")[0])}!</h3>
          <p>Comanda <strong>${numar}</strong> pentru ${produse.map((x) => `${x.cantitate} × ${esc(x.paleta)} (${esc(x.culoare.toLowerCase())})`).join(", ")}${t.extra.length ? ", plus " + t.extra.map((x) => esc(x.nume.toLowerCase())).join(", ") : ""} a fost înregistrată.
          Total: <strong>${formatPret(t.total)}</strong>, plata ${esc(date.plata.toLowerCase())}.</p>
          <p style="margin:0">Livrare estimată în 2-3 zile lucrătoare la adresa din ${esc(date.oras)}. Ai ${GARANTIE_ONYX.zile} de zile să încerci paletele.
          ${u ? 'Comanda apare și în <a href="cont.html">contul tău</a>.' : ""}</p>
        </div>
        <div class="subsol-dialog"><button class="buton buton-negru" type="button" onclick="inchideDialog()">Închide</button></div>`);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  afiseazaCos();
  const zona = document.getElementById("pagina-cos");
  zona.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.plus) modificaRand(+b.dataset.plus, (c, r) => { r.cantitate = Math.min(MAX_BUCATI_RAND, r.cantitate + 1); });
    else if (b.dataset.minus) modificaRand(+b.dataset.minus, (c, r) => { r.cantitate = Math.max(1, r.cantitate - 1); });
    else if (b.dataset.sterge) modificaRand(+b.dataset.sterge, (c, r) => { r.cantitate = 0; });
    else if (b.id === "finalizeaza") deschideFinalizare();
  });
  zona.addEventListener("change", (e) => {
    if (e.target.dataset.culoareCos) modificaRand(+e.target.dataset.culoareCos, (c, r) => { r.culoare = e.target.value; });
    if (e.target.name === "extra") {
      extraCos = [...zona.querySelectorAll('[name="extra"]:checked')].map((x) => x.value);
      afiseazaCos();
    }
  });
});
