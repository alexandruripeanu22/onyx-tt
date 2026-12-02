/* =========================================================
   FORUM: date și funcții comune
   Subiecte (întrebări sau recenzii), răspunsuri,
   aprecieri („util”) și raportări.
   Recenziile vechi de echipament apar ca subiecte
   în categoria „Recenzii”.
   ========================================================= */

function numeCategorieForum(id) {
  const c = CATEGORII_FORUM.find((x) => x.id === id);
  return c ? c.nume : "Discuții libere";
}

/* ---------- Date demonstrative ---------- */
const VERSIUNE_FORUM = 2;
const DEMO = "demo@exemplu.ro";
const ONYX_EMAIL = "echipa@onyx.ro";

function forumDemo() {
  const ore = (n) => new Date(Date.now() - n * 3600000).toISOString();
  const s = (id, categorie, titlu, text, autor, nivel, n, voturiDemo) =>
    ({ id, tip: "intrebare", categorie, titlu, text, autor, nivel, creat: ore(n), voturiDemo, autorEmail: DEMO });
  const r = (id, subiectId, text, autor, nivel, n, voturiDemo, parinteId) =>
    ({ id, subiectId, parinteId: parinteId || null, text, autor, nivel, creat: ore(n), voturiDemo, autorEmail: DEMO });
  const onyx = (id, subiectId, text, palete, n, voturiDemo) =>
    ({ id, subiectId, parinteId: null, text, autor: "Echipa ONYX", nivel: "Răspuns oficial", creat: ore(n), voturiDemo, autorEmail: ONYX_EMAIL, onyx: palete });

  const subiecte = [
    s("f1", "echipament", "Ce fețe îmi recomandați pentru primul lemn cu carbon?",
      "Joc de aproape doi ani, mai mult de atac cu forehand-ul. Mi-am luat un lemn cu carbon și nu știu ce fețe să pun. Buget de maxim 400 de lei pentru amândouă.", "Bogdan L.", "Hobby", 5, 14),
    s("f2", "reguli", "Serviciul ascuns cu brațul liber e permis?",
      "La un concurs de amatori un adversar își ținea brațul liber în fața mingii la serviciu și nu vedeam deloc contactul. Arbitrul n-a zis nimic. E regulamentar?", "Ioana D.", "Începător", 20, 22),
    s("f3", "tehnica", "Cum învăț top-spinul de rever fără antrenor?",
      "Joc de un an, forehand-ul merge, dar pe rever doar împing mingea. Aveți exerciții pe care le pot face cu un partener de același nivel?", "Radu T.", "Hobby", 30, 9),
    s("f4", "profesionisti", "Unde pot urmări live turneele WTT?",
      "Vreau să mă uit la meciurile de la turneele mari, nu doar la rezumate. Ce variante aveți?", "Mihai S.", "Hobby", 48, 6),
    s("f5", "amatori", "Turnee de amatori în zona Prahova?",
      "Caut concursuri pentru jucători nelegitimați în Ploiești sau aproape. Știți ceva în lunile astea?", "Cristian P.", "Hobby", 70, 5),
    s("f6", "echipament", "Paletă gata asamblată sau lemn și fețe separate?",
      "Sunt la început și văd că toată lumea spune să-ți faci paleta singur. Merită de la început sau iau una gata asamblată?", "Elena V.", "Începător", 96, 11),
    s("f7", "liber", "Cât de des vă antrenați pe săptămână?",
      "Curiozitate: câte antrenamente faceți pe săptămână și cât durează unul? Eu reușesc doar o dată, o oră și jumătate.", "George I.", "Începător", 130, 4),
    s("f8", "echipament", "Ce paletă să-mi iau dacă joc mai mult în apărare?",
      "Stau departe de masă și returnez aproape tot, rar atac. Paleta mea actuală e foarte rapidă și scap multe mingi în afară. Ce să caut?", "Vlad N.", "Hobby", 10, 8),
  ];

  const raspunsuri = [
    r("r1", "f1", "Pentru un lemn cu carbon aș merge pe fețe mai moi, ca să nu devină paleta prea greu de controlat. Pe forehand ceva tensor mediu, pe rever ceva și mai moale.", "Sorin B.", "Fost legitimat", 4, 18),
    r("r2", "f1", "Eu am pus fețe chinezești lipicioase pe forehand și merge foarte bine la top-spin, dar cere să lovești tare. Dacă nu ai lovitura formată, mai bine tensor.", "Andrei M.", "Avansat", 3, 7),
    r("r3", "f1", "Cu 400 de lei găsești fețe bune și la vânzare pe platformă, folosite câteva săptămâni. Uită-te la Echipament.", "Vlad N.", "Hobby", 2, 3),
    r("r1a", "f1", "Mulțumesc! Merg pe tensor pe ambele părți, mai moale pe rever.", "Bogdan L.", "Hobby", 1, 2, "r1"),
    r("r4", "f2", "Nu e permis. Din momentul în care arunci mingea, brațul liber trebuie scos din spațiul dintre minge și fileu, iar adversarul trebuie să vadă mingea tot timpul serviciului.", "Sorin B.", "Fost legitimat", 18, 31),
    r("r4a", "f2", "Exact, și dacă arbitrul are dubii poate da un avertisment, iar la al doilea serviciu dubios punct pentru adversar.", "Daniel R.", "Avansat", 16, 6, "r4"),
    r("r4b", "f2", "Mulțumesc mult, data viitoare îi spun arbitrului!", "Ioana D.", "Începător", 14, 3, "r4"),
    r("r5", "f2", "La concursurile de amatori arbitrii nu sunt mereu atenți la asta. Poți să-i ceri politicos arbitrului să urmărească serviciul.", "Daniel R.", "Avansat", 15, 9),
    r("r6", "f3", "Începe cu exerciții la viteză mică: partenerul îți dă mingi tăiate pe rever, tu faci top-spin de jos în sus, fără să lovești tare. Abia după aceea crești viteza.", "Ioana D.", "Avansat", 25, 12),
    r("r7", "f3", "Filmează-te cu telefonul. Eu așa mi-am dat seama că îmi blocam cotul.", "Florin G.", "Hobby", 20, 6),
    r("r8", "f4", "Multe meciuri se transmit pe canalul oficial de YouTube al WTT și în aplicația lor. La turneele mari, unele televiziuni sportive au și ele drepturi.", "Cristian P.", "Hobby", 40, 8),
    r("r9", "f6", "La început ia una gata asamblată, de tip allround. Diferențele dintre componente le simți abia după un an de joc constant.", "Radu T.", "Hobby", 90, 10),
    r("r10", "f6", "Sunt de acord. Și verifică să fie fețe aprobate pentru concurs, dacă vrei să joci și la turnee.", "Vlad N.", "Hobby", 80, 4),
    onyx("o1", "f6", "Pentru primul an îți recomandăm o paletă gata asamblată, cu mult control. ONYX Balance e gândită exact pentru asta: iartă greșelile și te ajută să înveți loviturile corect. Dacă vrei ceva puțin mai rapid, cu care să poți ataca, uită-te la ONYX Pulse. Ambele vin asamblate, cu husă, și ai garanția primului meci.", ["balance", "pulse"], 70, 15),
    r("o1a", "f6", "Am luat Balance după răspunsul ăsta, chiar e mult mai ușor de controlat decât paleta din set.", "Elena V.", "Începător", 30, 5, "o1"),
    r("r11", "f7", "De două ori pe săptămână, câte două ore. Plus un meci de amatori în weekend când se poate.", "Bogdan L.", "Hobby", 120, 3),
    r("r12", "f8", "Caută un lemn lent și fețe de control. Și nu sta prea departe dacă nu ai tăietura formată.", "Sorin B.", "Fost legitimat", 8, 5),
    onyx("o2", "f8", "Din ce descrii, ai un stil defensiv. ONYX Wall are cel mai mult control din gamă și e foarte lentă, deci scapi mult mai puține mingi în afară. Dacă îți place să tai mingea de departe, ONYX Shadow dă mai mult efect înapoi. Poți face și testul din asistentul ONYX ca să fii sigur.", ["wall", "shadow"], 7, 9),
  ];
  return { subiecte, raspunsuri };
}

function initializeazaForum() {
  const versiune = citeste(CHEI.forumVersiune, 0);
  if (versiune >= VERSIUNE_FORUM && citeste(CHEI.forum, null)) return;
  // păstrăm ce au scris utilizatorii și înlocuim doar exemplele
  const d = forumDemo();
  const aleUtilizatorilor = (l) => l.filter((x) => x.autorEmail !== DEMO && x.autorEmail !== ONYX_EMAIL);
  salveaza(CHEI.forum, d.subiecte.concat(aleUtilizatorilor(citeste(CHEI.forum, []))));
  salveaza(CHEI.forumRaspunsuri, d.raspunsuri.concat(aleUtilizatorilor(citeste(CHEI.forumRaspunsuri, []))));
  if (!citeste(CHEI.forumMeta, null)) salveaza(CHEI.forumMeta, {});
  salveaza(CHEI.forumVersiune, VERSIUNE_FORUM);
}
initializeazaForum();

/* ---------- Subiectul fixat cu turnee ----------
   Se construiește din anunțurile de tip „Concurs” din Comunitate. */
function turneeViitoare() {
  const azi = new Date().toISOString().slice(0, 10);
  return DB.toate("anunturi").filter((a) => a.tip === "concurs" && (!a.data || a.data >= azi))
    .sort((a, b) => (a.data || "9999").localeCompare(b.data || "9999"));
}
function subiectTurnee() {
  const t = turneeViitoare();
  return {
    id: "turnee", tip: "turnee", fixat: true, categorie: "amatori",
    titlu: "Turnee de amatori în perioada următoare",
    text: t.length
      ? `${t.length === 1 ? "Un turneu anunțat" : t.length + " turnee anunțate"} pe platformă. Lista se actualizează automat din anunțurile de concurs din Comunitate. Întreabă aici orice despre ele.`
      : "Momentan nu e niciun turneu anunțat. Organizezi unul? Postează-l în Comunitate și apare automat aici.",
    autor: `Echipa ${SITE.nume}`, nivel: "Moderator", creat: new Date().toISOString(), voturiDemo: 0, autorEmail: "echipa@platforma.ro",
  };
}

/* ---------- Citire ---------- */
// recenziile de echipament devin subiecte din categoria „Recenzii”
function recenzieCaSubiect(r) {
  return {
    id: r.id, tip: "recenzie", categorie: "recenzii",
    titlu: `${r.marca} ${r.produs}`, text: r.text, nota: r.nota, marca: r.marca, produs: r.produs,
    categorieProdus: r.categorie, autor: r.autor, nivel: r.nivel, creat: r.creat,
    voturiDemo: r.voturiDemo || 0, autorEmail: r.autorEmail,
  };
}

function toateSubiectele() {
  return [subiectTurnee()].concat(citeste(CHEI.forum, []), DB.toate("recenzii").map(recenzieCaSubiect));
}
function subiect(id) {
  return toateSubiectele().find((x) => x.id === id);
}
function raspunsuriLa(id) {
  return citeste(CHEI.forumRaspunsuri, []).filter((r) => r.subiectId === id);
}

/* ---------- Reputație și medalii ----------
   Reputația = like-urile primite pe toate mesajele tale. */
const MEDALII = [
  { id: "aur", scurt: "Aur", nume: "Medalie de aur", prag: 50, culoare: "#e0a100", inchis: "#a87700" },
  { id: "argint", scurt: "Argint", nume: "Medalie de argint", prag: 20, culoare: "#b8c0cc", inchis: "#7d8794" },
  { id: "bronz", scurt: "Bronz", nume: "Medalie de bronz", prag: 10, culoare: "#cd7f32", inchis: "#8f5520" },
];
function cheieAutor(x) {
  return x.autorEmail === DEMO ? "nume:" + x.autor : x.autorEmail;
}
function reputatii() {
  const rep = {};
  const adauga = (x) => {
    if (x.autorEmail === ONYX_EMAIL || x.tip === "turnee") return;
    const k = cheieAutor(x);
    if (!rep[k]) rep[k] = { autor: x.autor, puncte: 0, mesaje: 0 };
    rep[k].puncte += scor(x);
    rep[k].mesaje += 1;
  };
  citeste(CHEI.forum, []).forEach(adauga);
  DB.toate("recenzii").map(recenzieCaSubiect).forEach(adauga);
  citeste(CHEI.forumRaspunsuri, []).forEach(adauga);
  return rep;
}
function medalie(puncte) {
  return MEDALII.find((m) => puncte >= m.prag) || null;
}
function iconMedalie(m, marime) {
  const z = marime || 20;
  return `<svg class="medalie" viewBox="0 0 24 24" width="${z}" height="${z}" aria-hidden="true">
    <path d="M7 2h4l2 6H9z" fill="#d7202c"/><path d="M13 2h4l-2 6h-4z" fill="#12355b"/>
    <circle cx="12" cy="15" r="7" fill="${m.culoare}" stroke="${m.inchis}" stroke-width="1.5"/>
    <path d="M12 11.2l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z" fill="#fff" opacity=".9"/>
  </svg>`;
}
// insigna afișată lângă numele autorului
function insignaAutor(x, rep) {
  if (x.autorEmail === ONYX_EMAIL) return '<span class="eticheta eticheta-onyx">✓ Răspuns oficial</span>';
  if (x.tip === "turnee") return '<span class="eticheta eticheta-moderator">Moderator</span>';
  const r = (rep || reputatii())[cheieAutor(x)];
  const m = r && medalie(r.puncte);
  return m ? `<span class="insigna insigna-${m.id}" title="${m.nume}: ${r.puncte} aprecieri primite">${iconMedalie(m)}<span class="vizual-ascuns">${m.nume}</span></span>` : "";
}

/* ---------- Aprecieri și raportări ----------
   Le ținem separat, pe id-ul mesajului: { id: { voturi: [email], raportari: [{email, motiv}] } } */
function meta(id) {
  const m = citeste(CHEI.forumMeta, {});
  return m[id] || { voturi: [], raportari: [] };
}
function salveazaMeta(id, valoare) {
  const m = citeste(CHEI.forumMeta, {});
  m[id] = valoare;
  salveaza(CHEI.forumMeta, m);
}
function scor(element) {
  return (element.voturiDemo || 0) + meta(element.id).voturi.length;
}
function aVotat(id, u) {
  return !!u && meta(id).voturi.includes(u.email);
}
function aRaportat(id, u) {
  return !!u && meta(id).raportari.some((x) => x.email === u.email);
}
function esteAscuns(element) {
  return (element.raportariDemo || 0) + meta(element.id).raportari.length >= PRAG_ASCUNDERE;
}

function comutaVot(id, u) {
  const m = meta(id);
  m.voturi = m.voturi.includes(u.email) ? m.voturi.filter((e) => e !== u.email) : m.voturi.concat(u.email);
  salveazaMeta(id, m);
}

/* ---------- Ferestre ---------- */
// cerem contul înainte de orice acțiune pe forum
function cuCont(actiune, mesaj) {
  const u = utilizatorCurent();
  if (u) { actiune(u); return; }
  deschideDialog("Intră în cont", `
    <div class="mesaj-autentificare">
      <div class="icon-lacat" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="34" height="34"><rect x="5" y="10" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>
      </div>
      <p>${esc(mesaj || "Ca să participi pe forum trebuie mai întâi să intri în contul tău personal.")}</p>
      <p class="ajutor">Nu ai cont? Îl faci în câteva secunde, din aceeași fereastră.</p>
    </div>
    <div class="subsol-dialog">
      <button class="buton buton-contur" type="button" onclick="inchideDialog()">Mai târziu</button>
      <button class="buton buton-rosu" type="button" id="mergi-la-cont">Intră în cont</button>
    </div>`, (d) => {
    d.querySelector("#mergi-la-cont").addEventListener("click", () => {
      ceAutentificare((user) => { afiseazaAntet(); actiune(user); });
    });
  });
}

function deschideRaportare(id, dupa) {
  cuCont((u) => {
    if (aRaportat(id, u)) { notifica("Ai raportat deja acest mesaj"); return; }
    deschideDialog("Raportează mesajul", `
      <form id="form-raport" novalidate>
        <p style="margin-top:0">De ce raportezi acest mesaj? Echipa forumului îl verifică. După ${PRAG_ASCUNDERE} raportări, mesajul se ascunde automat până la verificare.</p>
        <fieldset class="camp" style="border:none;padding:0;margin:0 0 12px">
          <legend class="vizual-ascuns">Motivul</legend>
          ${MOTIVE_RAPORT.map((m, i) => `<label class="optiune-plata"><input type="radio" name="motiv" value="${esc(m)}" ${i === 0 ? "checked" : ""}> ${esc(m)}</label>`).join("")}
        </fieldset>
        <div class="camp">
          <label for="raport-detalii">Detalii (opțional)</label>
          <textarea id="raport-detalii" name="detalii" maxlength="300" rows="3"></textarea>
        </div>
        <div class="subsol-dialog">
          <button class="buton buton-contur" type="button" onclick="inchideDialog()">Renunță</button>
          <button class="buton buton-rosu" type="submit">Trimite raportarea</button>
        </div>
      </form>`, (d) => {
      d.querySelector("#form-raport").addEventListener("submit", (e) => {
        e.preventDefault();
        const date = Object.fromEntries(new FormData(e.target));
        const m = meta(id);
        m.raportari = m.raportari.concat({ email: u.email, motiv: date.motiv, detalii: date.detalii.trim(), creat: new Date().toISOString() });
        salveazaMeta(id, m);
        inchideDialog();
        notifica("Mulțumim! Am primit raportarea.");
        if (dupa) dupa();
      });
    });
  }, "Ca să raportezi un mesaj trebuie mai întâi să intri în contul tău personal.");
}

/* Butoanele „Util” și „Raportează” */
function butoaneMesaj(element, u) {
  const votat = aVotat(element.id, u);
  return `
    <div class="actiuni-mesaj">
      <button type="button" class="buton-vot ${votat ? "activ" : ""}" data-vot="${element.id}" aria-pressed="${votat}" aria-label="Util, ${scor(element)} aprecieri">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2 21h4V9H2v12zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.8-.4-1.1L13.2 1 6.6 7.6C6.2 8 6 8.5 6 9v10a2 2 0 0 0 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7.1c.1-.2.2-.5.2-.7v-2z" fill="currentColor"/></svg>
        <span>${scor(element)}</span>
      </button>
      <button type="button" class="buton-raport" data-raport="${element.id}" ${aRaportat(element.id, u) ? "disabled" : ""}>
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M5 21V4h9l1 2h5v9h-7l-1-2H7v8H5z" fill="currentColor"/></svg>
        ${aRaportat(element.id, u) ? "Raportat" : "Raportează"}
      </button>
    </div>`;
}

function timpForum(iso) {
  const ore = (Date.now() - new Date(iso)) / 3600000;
  if (ore < 1) return "acum câteva minute";
  if (ore < 24) return `acum ${Math.floor(ore)} ${Math.floor(ore) === 1 ? "oră" : "ore"}`;
  return timpScurs(iso);
}
