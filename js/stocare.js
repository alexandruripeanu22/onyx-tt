/* =========================================================
   SALVAREA DATELOR
   Site-ul nu are server: anunțurile, produsele, recenziile
   și cererile de ofertă se salvează în browser (localStorage).
   La prima deschidere se încarcă niște date demonstrative.
   ========================================================= */

const CHEI = {
  anunturi: "att_anunturi",
  produse: "att_produse",
  recenzii: "att_recenzii",
  cereri: "att_cereri",
  comenzi: "att_comenzi",
  profil: "att_profil_jucator",
  recenziiOnyx: "att_recenzii_onyx",
  forum: "att_forum_subiecte",
  forumRaspunsuri: "att_forum_raspunsuri",
  forumMeta: "att_forum_meta",
  forumVersiune: "att_forum_versiune",
  inscrieri: "att_inscrieri_antrenamente",
  utilizator: "att_utilizator",
  cos: "att_cos_onyx",
  initializat: "att_initializat_v5",
};

function citeste(cheie, implicit) {
  try {
    const valoare = localStorage.getItem(cheie);
    return valoare ? JSON.parse(valoare) : implicit;
  } catch (e) {
    return implicit;
  }
}

function salveaza(cheie, valoare) {
  try {
    localStorage.setItem(cheie, JSON.stringify(valoare));
    return true;
  } catch (e) {
    alert("Nu am putut salva datele. Probabil memoria browserului e plină: încearcă o poză mai mică.");
    return false;
  }
}

function idNou() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function zileInUrma(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function zileInainte(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

/* ---------- Date demonstrative ---------- */
function dateDemo() {
  const anunturi = [
    {
      tip: "partener", titlu: "Caut partener de antrenament seara",
      oras: "Ploiești", nivel: "Hobby", data: zileInainte(3),
      descriere: "Joc de câțiva ani, mai mult top-spin pe forehand. Caut pe cineva cu care să joc de 2 ori pe săptămână, după 18:00. Pot rezerva masa.",
      contact: "0722 000 111", autor: "Andrei M.", creat: zileInUrma(0), promovat: true,
    },
    {
      tip: "concurs", titlu: "Cupa de toamnă pentru amatori",
      oras: "București", nivel: "Începător", data: zileInainte(12),
      descriere: "Concurs pe categorii Hobby, Avansați și Open. Taxă de participare 50 lei, premii pentru primii 4. Înscrieri până joi.",
      contact: "inscrieri@cupaamatorilor.ro", autor: "Clubul Amatorilor București", creat: zileInUrma(1), promovat: false,
    },
    {
      tip: "copii", titlu: "Grupă nouă pentru copii 7-12 ani",
      oras: "Cluj-Napoca", nivel: "Începător", data: zileInainte(7),
      descriere: "Antrenamente de 2 ori pe săptămână, cu antrenor fost jucător de performanță. Paletele se oferă la primele ședințe.",
      contact: "0745 000 222", autor: "Mihaela T.", creat: zileInUrma(1), promovat: false,
    },
    {
      tip: "antrenament", titlu: "Antrenament de grup pentru adulți, sâmbătă dimineața",
      oras: "Iași", nivel: "Hobby", data: zileInainte(5),
      descriere: "Exerciții la robot și jocuri dirijate, maxim 8 persoane. 60 lei ședința de 90 de minute.",
      contact: "0733 000 333", autor: "Sorin P.", creat: zileInUrma(2), promovat: false,
    },
    {
      tip: "partener", titlu: "Caut partener de dublu pentru turneul din Brașov",
      oras: "Brașov", nivel: "Avansat", data: zileInainte(20),
      descriere: "Vreau să mă înscriu la turneul de dublu de luna asta și caut un partener de nivel avansat. Putem face 2-3 antrenamente împreună înainte, ca să ne obișnuim unul cu altul.",
      contact: "0744 000 777", autor: "Mihai S.", creat: zileInUrma(1), promovat: false,
    },
    {
      tip: "partener", titlu: "Fost legitimat, caut parteneri de nivel avansat",
      oras: "București", nivel: "Fost legitimat", data: zileInainte(2),
      descriere: "Am jucat în divizie la juniori și am reluat sportul. Caut parteneri pentru meciuri la 3 seturi câștigătoare, zona Titan.",
      contact: "0766 000 444", autor: "Radu C.", creat: zileInUrma(3), promovat: false,
    },
    {
      tip: "partener", titlu: "Începătoare, caut pe cineva răbdător",
      oras: "Timișoara", nivel: "Începător", data: zileInainte(4),
      descriere: "Abia am început și vreau să joc mai des, fără presiune. Weekendul e ideal.",
      contact: "ioana.dinu@tenisamatori.ro", autor: "Ioana D.", creat: zileInUrma(4), promovat: false,
    },
    {
      tip: "concurs", titlu: "Turneu de dublu, ediția a II-a",
      oras: "Brașov", nivel: "Avansat", data: zileInainte(20),
      descriere: "Turneu de dublu pentru amatori, echipe formate la fața locului dacă nu ai partener. Taxa 40 lei de persoană.",
      contact: "0755 000 555", autor: "Asociație demo", creat: zileInUrma(5), promovat: false,
    },
    {
      tip: "antrenament", titlu: "Lecții individuale pentru începători",
      oras: "Constanța", nivel: "Începător", data: zileInainte(1),
      descriere: "Învățăm priza, serviciul și loviturile de bază. Prima lecție gratuită.",
      contact: "0788 000 666", autor: "Bogdan V.", creat: zileInUrma(6), promovat: false,
    },
  ];

  const produse = [
    {
      tranzactie: "vand", categorie: "Paletă completă", titlu: "Paletă lemn allround cu fețe de control", poze: ["img/produse/paleta-donic-allround.jpg", "img/produse/paleta-donic-allround-2.jpg", "img/produse/paleta-donic-allround-3.jpg", "img/produse/paleta-donic-allround-4.jpg"],
      marca: "Donic", stare: "Ca nou", pret: 320, oras: "Ploiești",
      descriere: "Folosită 3 luni, fețele 1,9 mm fără zgârieturi. Potrivită pentru cine trece de la paletele de magazin la una de club.",
      contact: "0722 000 111", autor: "Andrei M.", creat: zileInUrma(0),
    },
    {
      tranzactie: "vand", categorie: "Fețe", titlu: "Față Tenergy 05, 2,1 mm, roșie", poze: ["img/produse/fata-butterfly-tenergy05.jpg", "img/produse/fata-butterfly-tenergy05-2.jpg", "img/produse/fata-butterfly-tenergy05-3.jpg", "img/produse/fata-butterfly-tenergy05-4.jpg"],
      marca: "Butterfly", stare: "Folosit", pret: 180, oras: "București",
      descriere: "Jucată aproximativ 2 luni, încă are aderență bună. Vând pentru că am trecut pe o față mai lentă.",
      contact: "0766 000 444", autor: "Radu C.", creat: zileInUrma(1),
    },
    {
      tranzactie: "vand", categorie: "Lemn", titlu: "Lemn ofensiv cu carbon, mâner concav", poze: ["img/produse/lemn-stiga-carbon.jpg", "img/produse/lemn-stiga-carbon-2.jpg", "img/produse/lemn-stiga-carbon-3.jpg", "img/produse/lemn-stiga-carbon-4.jpg"],
      marca: "Stiga", stare: "Ca nou", pret: 450, oras: "Cluj-Napoca",
      descriere: "Cântărește 86 g, fără ciobituri pe margini. Se poate testa înainte.",
      contact: "0745 000 222", autor: "Mihaela T.", creat: zileInUrma(2),
    },
    {
      tranzactie: "cumpar", categorie: "Încălțăminte", titlu: "Caut pantofi de sală mărimea 42", poze: ["img/produse/pantofi-sala.jpg", "img/produse/pantofi-sala-2.jpg", "img/produse/pantofi-sala-3.jpg", "img/produse/pantofi-sala-4.jpg"],
      marca: "Oricare", stare: "Folosit", pret: 150, oras: "Iași",
      descriere: "Caut pantofi pentru tenis de masă sau de sală, talpă care nu alunecă. Buget până la 150 lei.",
      contact: "0733 000 333", autor: "Sorin P.", creat: zileInUrma(2),
    },
    {
      tranzactie: "vand", categorie: "Tricouri", titlu: "Tricou de competiție, mărimea M", poze: ["img/produse/tricou-tibhar.jpg", "img/produse/tricou-tibhar-2.jpg", "img/produse/tricou-tibhar-3.jpg", "img/produse/tricou-tibhar-4.jpg"],
      marca: "Tibhar", stare: "Nou", pret: 90, oras: "Timișoara",
      descriere: "Nou, cu etichetă. Material respirabil, aprobat pentru competiții.",
      contact: "ioana.dinu@tenisamatori.ro", autor: "Ioana D.", creat: zileInUrma(3),
    },
    {
      tranzactie: "vand", categorie: "Accesorii", titlu: "Robot de antrenament pentru acasă", poze: ["img/produse/robot-joola.jpg", "img/produse/robot-joola-2.jpg", "img/produse/robot-joola-3.jpg", "img/produse/robot-joola-4.jpg"],
      marca: "Joola", stare: "Folosit", pret: 600, oras: "Brașov",
      descriere: "Funcționează perfect, are 3 viteze și plasă de recuperare a mingilor. Vine cu 50 de mingi.",
      contact: "0755 000 555", autor: "Cristian A.", creat: zileInUrma(4),
    },
    {
      tranzactie: "vand", categorie: "Pantaloni", titlu: "Pantaloni scurți de joc, mărimea L", poze: ["img/produse/pantaloni-andro.jpg", "img/produse/pantaloni-andro-2.jpg", "img/produse/pantaloni-andro-3.jpg", "img/produse/pantaloni-andro-4.jpg"],
      marca: "Andro", stare: "Ca nou", pret: 70, oras: "Constanța",
      descriere: "Purtați de două ori. Buzunare laterale pentru minge.",
      contact: "0788 000 666", autor: "Bogdan V.", creat: zileInUrma(5),
    },
    {
      tranzactie: "cumpar", categorie: "Lemn", titlu: "Caut lemn allround pentru fiul meu", poze: ["img/produse/lemn-allround-copii.jpg", "img/produse/lemn-allround-copii-2.jpg", "img/produse/lemn-allround-copii-3.jpg", "img/produse/lemn-allround-copii-4.jpg"],
      marca: "Oricare", stare: "Folosit", pret: 200, oras: "București",
      descriere: "Copil de 10 ani, joacă de un an. Caut un lemn ușor, cu mâner mai mic.",
      contact: "0711 000 777", autor: "Elena R.", creat: zileInUrma(6),
    },
  ];

  const recenzii = [
    {
      produs: "Tenergy 05", marca: "Butterfly", categorie: "Fețe", nota: 5, nivel: "Avansat",
      text: "Spin foarte mare pe top-spin, dar cere tehnică. Pentru începători e prea rapidă și se uzează destul de repede pentru preț.",
      autor: "Radu C.", creat: zileInUrma(2),
    },
    {
      produs: "Tenergy 05", marca: "Butterfly", categorie: "Fețe", nota: 4, nivel: "Hobby",
      text: "Excelentă când lovești bine, dar am avut nevoie de câteva săptămâni să mă obișnuiesc. Prețul e mare pentru un amator.",
      autor: "Andrei M.", creat: zileInUrma(8),
    },
    {
      produs: "Hurricane 3", marca: "DHS", categorie: "Fețe", nota: 4, nivel: "Avansat",
      text: "Față lipicioasă, foarte bună la serviciu și la blocaje. Mai lentă decât fețele europene, deci are nevoie de un lemn rapid.",
      autor: "Mihaela T.", creat: zileInUrma(5),
    },
    {
      produs: "Waldner Allplay", marca: "Donic", categorie: "Lemn", nota: 5, nivel: "Începător",
      text: "Lemnul perfect pentru început: controlat și iertător. L-am folosit primul an de joc și l-aș recomanda oricui se apucă acum.",
      autor: "Ioana D.", creat: zileInUrma(10),
    },
    {
      produs: "Robot iPong V300", marca: "Joola", categorie: "Accesorii", nota: 3, nivel: "Hobby",
      text: "Bun pentru exerciții de forehand acasă, dar destul de zgomotos și cu variație mică de efect.",
      autor: "Cristian A.", creat: zileInUrma(12),
    },
  ];

  return {
    anunturi: anunturi.map((a) => ({ id: idNou(), ...a })),
    produse: produse.map((p) => ({ id: idNou(), poze: [], ...p })),
    recenzii: recenzii.map((r) => ({ id: idNou(), ...r })),
  };
}

function initializeazaDate(fortat) {
  if (!fortat && citeste(CHEI.initializat, false)) return;
  const d = dateDemo();
  salveaza(CHEI.anunturi, d.anunturi);
  salveaza(CHEI.produse, d.produse);
  salveaza(CHEI.recenzii, d.recenzii);
  salveaza(CHEI.cereri, []);
  salveaza(CHEI.initializat, true);
}

/* ---------- Acces simplu la date ---------- */
const DB = {
  toate(tip) { return citeste(CHEI[tip], []); },
  adauga(tip, element) {
    const lista = DB.toate(tip);
    lista.unshift({ id: idNou(), creat: new Date().toISOString(), ...element });
    return salveaza(CHEI[tip], lista);
  },
  sterge(tip, id) {
    salveaza(CHEI[tip], DB.toate(tip).filter((x) => x.id !== id));
  },
  actualizeaza(tip, id, modificari) {
    salveaza(CHEI[tip], DB.toate(tip).map((x) => (x.id === id ? { ...x, ...modificari } : x)));
  },
};

initializeazaDate(false);

// anunțuri demonstrative adăugate mai târziu: le punem și în browserele care aveau deja datele
(function adaugaAnunturiNoi() {
  const noi = [ {
    tip: "partener", titlu: "Caut partener de dublu pentru turneul din Brașov",
    oras: "Brașov", nivel: "Avansat", data: zileInainte(20),
    descriere: "Vreau să mă înscriu la turneul de dublu de luna asta și caut un partener de nivel avansat. Putem face 2-3 antrenamente împreună înainte, ca să ne obișnuim unul cu altul.",
    contact: "0744 000 777", autor: "Mihai S.", creat: zileInUrma(1), promovat: false,
    } ];
  const lista = DB.toate("anunturi");
  const lipsa = noi.filter((n) => !lista.some((a) => a.titlu === n.titlu));
  if (lipsa.length) salveaza(CHEI.anunturi, lipsa.map((n) => ({ id: idNou(), ...n })).concat(lista));
})();
