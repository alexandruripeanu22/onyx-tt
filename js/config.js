/* =========================================================
   SETĂRI GENERALE
   Când alegi numele platformei, schimbă-l doar aici.
   Se actualizează automat pe toate paginile.
   ========================================================= */

const SITE = {
  nume: "OnYx TT",
  url: "https://alexandruripeanu22.github.io/onyx-tt/", // adresa publică (se schimbă aici dacă muți site-ul)
  slogan: "Platforma jucătorilor amatori de tenis de masă din România",
  email: "contact@exemplu.ro",
  telefon: "07xx xxx xxx",
};

/* Datele firmei, obligatorii în subsolul oricărui site care vinde online.
   ATENȚIE: sunt exemple. Înlocuiește-le cu datele reale ale firmei. */
const FIRMA = {
  denumire: "ONYX TT SRL",
  cui: "RO00000000",
  regCom: "J40/0000/2026",
  sediu: "Str. Exemplu nr. 10, București",
};

/* Liste folosite în formulare și filtre */
const ORASE = [
  "București", "Ploiești", "Cluj-Napoca", "Iași", "Timișoara",
  "Brașov", "Constanța", "Craiova", "Sibiu", "Oradea",
  "Galați", "Pitești", "Bacău", "Suceava", "Târgu Mureș",
];

const NIVELURI = ["Începător", "Hobby", "Avansat", "Fost legitimat"];

const TIPURI_ANUNT = {
  partener: "Caut partener",
  antrenament: "Antrenamente amatori",
  copii: "Antrenamente copii",
  concurs: "Concurs",
};
// ce tipuri de anunțuri pot posta utilizatorii (antrenamentele sunt doar ale noastre)
const TIPURI_POSTARE = { partener: "Caut partener", concurs: "Concurs" };

const CATEGORII_ECHIPAMENT = [
  "Lemn", "Fețe", "Paletă completă", "Tricouri",
  "Pantaloni", "Încălțăminte", "Accesorii",
];

const STARI_ECHIPAMENT = ["Nou", "Ca nou", "Folosit"];

const PACHETE_EVENIMENTE = [
  {
    id: "team-building",
    nume: "Team building",
    pret: 2500,
    pentru: "până la 30 de persoane",
    include: [
      "3 ore de joc într-o sală închiriată",
      "Mese, palete și mingi pentru toți",
      "Antrenor care explică regulile",
      "Mini-turneu cu premii",
    ],
    recomandat: true,
  },
  {
    id: "turneu-firma",
    nume: "Turneu de firmă",
    pret: 4000,
    pentru: "30-80 de participanți",
    include: [
      "Turneu pe o zi, cu grupe și eliminatorii",
      "Arbitri și tablou de concurs afișat live",
      "Trofee, medalii și diplome",
      "Fotograf inclus",
    ],
  },
  {
    id: "petrecere",
    nume: "Zi de naștere",
    pret: 900,
    pentru: "copii sau adulți, până la 15 persoane",
    include: [
      "2 ore de joc și jocuri distractive",
      "Animator cu experiență în tenis de masă",
      "Diplome pentru toți participanții",
    ],
  },
  {
    id: "turneu-amatori",
    nume: "Turneu pentru amatori",
    pret: 1500,
    pentru: "pentru săli și cluburi",
    include: [
      "Organizare completă, de la înscrieri la premiere",
      "Promovare pe platformă",
      "Înscriere online și rezultate publicate",
    ],
  },
];

const PRET_PROMOVARE = 29; // lei pentru 7 zile

/* =========================================================
   PALETELE ONYX (brandul propriu)
   Palete preasamblate pentru începători și amatori.
   Valorile de viteză, efect și control sunt pe o scară de la 1 la 10.
   ========================================================= */
const PALETE_ONYX = [
  {
    id: "blitz", nume: "ONYX Blitz", stil: "ofensiv", inclinatie: "viteza",
    profil: "Atacant de viteză", pret: 549,
    descriere: "Pentru jucătorul care vrea să termine punctul repede: lovituri directe, puternice, aproape de masă. Lemnul cu carbon dă viteză, iar fețele cu burete mai dur răspund bine la loviturile tari.",
    lemn: "5 straturi de lemn + 2 straturi de carbon", fete: "Fețe tensor cu burete dur", grosime: "2,0 mm", greutate: "182 g",
    valori: { viteza: 9, efect: 7, control: 6 },
    potrivit: ["Joci de cel puțin un an", "Îți place să ataci primul", "Preferi loviturile tari în loc de schimburi lungi"],
    culori: { fata: "#d7202c", spate: "#16181c", maner: "#16181c", accent: "#d7202c" },
  },
  {
    id: "vortex", nume: "ONYX Vortex", stil: "ofensiv", inclinatie: "efect",
    profil: "Atacant de efect", pret: 529,
    descriere: "Pentru atacantul care câștigă punctele prin top-spin. Fețele lipicioase prind bine mingea, iar lemnul din lemn integral îți dă timp să construiești lovitura.",
    lemn: "7 straturi de lemn", fete: "Fețe lipicioase pentru efect", grosime: "2,0 mm", greutate: "178 g",
    valori: { viteza: 8, efect: 9, control: 7 },
    potrivit: ["Ai învățat deja top-spinul", "Îți place să faci mingea să sară ciudat", "Joci la un pas distanță de masă"],
    culori: { fata: "#16181c", spate: "#d7202c", maner: "#12355b", accent: "#d7202c" },
  },
  {
    id: "pulse", nume: "ONYX Pulse", stil: "allround", inclinatie: "viteza",
    profil: "Jucător allround dinamic", pret: 499,
    descriere: "Paleta de mijloc care nu te frânează când vrei să ataci. Echilibrată, dar cu ceva mai multă viteză, pentru cine trece de la paletele de magazin la una de club.",
    lemn: "5 straturi de lemn, strat exterior dur", fete: "Fețe allround cu burete mediu", grosime: "1,9 mm", greutate: "175 g",
    valori: { viteza: 7, efect: 7, control: 8 },
    potrivit: ["Joci de câteva luni sau ani", "Ataci și te aperi la fel de des", "Vrei o paletă cu care să crești"],
    culori: { fata: "#d7202c", spate: "#16181c", maner: "#c8a06a", accent: "#12355b" },
  },
  {
    id: "balance", nume: "ONYX Balance", stil: "allround", inclinatie: "control",
    profil: "Jucător allround de control", pret: 469,
    descriere: "Cea mai iertătoare paletă din gamă. Mingea stă mai mult pe față, deci greșești mai puțin. Alegerea potrivită ca primă paletă serioasă.",
    lemn: "5 straturi de lemn moale", fete: "Fețe de control cu burete moale", grosime: "1,8 mm", greutate: "170 g",
    valori: { viteza: 6, efect: 7, control: 9 },
    potrivit: ["Te-ai apucat recent de tenis de masă", "Vrei să greșești mai puțin", "Preferi plasamentul în locul forței"],
    culori: { fata: "#16181c", spate: "#d7202c", maner: "#c8a06a", accent: "#12355b" },
  },
  {
    id: "wall", nume: "ONYX Wall", stil: "defensiv", inclinatie: "control",
    profil: "Apărător de control", pret: 459,
    descriere: "Pentru jucătorul care returnează tot. Lemnul lat și lent absoarbe loviturile tari ale adversarului, iar blocajele și împingerile ies precise.",
    lemn: "5 straturi de lemn, lamă lată, lent", fete: "Fețe de control cu burete subțire", grosime: "1,5 mm", greutate: "176 g",
    valori: { viteza: 4, efect: 7, control: 10 },
    potrivit: ["Câștigi punctele prin răbdare", "Blochezi mult loviturile adversarului", "Vrei siguranță maximă"],
    culori: { fata: "#d7202c", spate: "#16181c", maner: "#12355b", accent: "#12355b" },
  },
  {
    id: "shadow", nume: "ONYX Shadow", stil: "defensiv", inclinatie: "efect",
    profil: "Apărător cu tăieturi", pret: 489,
    descriere: "Pentru apărătorul care joacă departe de masă și răspunde cu tăieturi puternice. Fețele cu aderență mare dau mult efect înapoi, iar adversarul greșește singur.",
    lemn: "5 straturi de lemn, lamă lată", fete: "Fețe cu aderență mare pentru tăieturi", grosime: "1,7 mm", greutate: "180 g",
    valori: { viteza: 5, efect: 9, control: 8 },
    potrivit: ["Joci departe de masă", "Îți place să tai mingea", "Vrei ca adversarul să greșească"],
    culori: { fata: "#16181c", spate: "#d7202c", maner: "#16181c", accent: "#d7202c" },
  },
];

const STILURI_ONYX = { ofensiv: "Ofensiv", allround: "Allround", defensiv: "Defensiv" };
const INCLINATII_ONYX = { viteza: "Viteză", efect: "Efect", control: "Control" };

/* Upsell: fața roșie poate fi înlocuită cu o culoare la modă.
   Toate culorile au același preț în plus. */
const PRET_CULOARE = 39; // lei
const CULORI_ONYX = [
  { id: "rosu", nume: "Roșu clasic", hex: "#d7202c" },
  { id: "verde", nume: "Verde neon", hex: "#3fdc2a" },
  { id: "mov", nume: "Mov deschis", hex: "#b48be8" },
  { id: "roz", nume: "Roz", hex: "#ff5fa2" },
  { id: "bleu", nume: "Bleu", hex: "#4fb3ef" },
];

/* Garanția ONYX */
const GARANTIE_ONYX = {
  zile: 30,
  titlu: "Garanția primului meci",
  text: "Joacă cu paleta. Dacă nu ești mulțumit de cum sare mingea, o returnezi în 30 de zile, chiar folosită, și primești banii înapoi sau alegi alt model ONYX.",
};

/* Cross-selling: reduceri doar împreună cu o paletă ONYX */
const EXTRA_ONYX = [
  { id: "mingi", nume: "Set 5 mingi de joc 3 stele, 40+", pretNormal: 45, pret: 29 },
  { id: "antrenament", nume: "Ședință de inițiere cu antrenor, 60 de minute", pretNormal: 120, pret: 89 },
  { id: "curatare", nume: "Kit de curățare a fețelor (spray și burete)", pretNormal: 35, pret: 24 },
];

/* =========================================================
   FORUM (fosta pagină de recenzii)
   ========================================================= */
const CATEGORII_FORUM = [
  { id: "echipament", nume: "Echipament" },
  { id: "recenzii", nume: "Recenzii" },
  { id: "tehnica", nume: "Tehnică și antrenament" },
  { id: "profesionisti", nume: "Competiții profesioniste" },
  { id: "amatori", nume: "Concursuri de amatori" },
  { id: "reguli", nume: "Reguli și arbitraj" },
  { id: "liber", nume: "Discuții libere" },
];
const MOTIVE_RAPORT = [
  "Limbaj ofensator sau jignitor",
  "Spam sau reclamă",
  "Informație falsă sau periculoasă",
  "Altceva",
];
const PRAG_ASCUNDERE = 3; // după atâtea raportări, mesajul se ascunde pentru toți

/* =========================================================
   ANTRENAMENTE LA SALA ONYX
   Antrenamentele sunt doar ale noastre: la Sala ONYX,
   cu antrenorii noștri. Utilizatorii nu pot posta
   anunțuri de antrenament.
   ATENȚIE: adresa și telefonul de mai jos sunt exemple.
   Înlocuiește-le cu datele reale.
   ========================================================= */
const SALA_ONYX = {
  nume: "Sala ONYX",
  adresa: "Str. Exemplu nr. 10",
  oras: "București",
  program: "Luni-Vineri 16:00-22:00 · Sâmbătă 9:00-14:00",
  dotari: [
    "8 mese de competiție, cu spațiu de joc regulamentar",
    "Podea sportivă care nu alunecă și lumină fără umbre",
    "Robot de antrenament și coșuri cu sute de mingi",
    "Vestiare cu dușuri",
    "Parcare gratuită pentru cursanți",
    "Palete ONYX de împrumut la primele ședințe",
  ],
};

const CONTACT_ANTRENAMENTE = {
  telefon: "+40 764 910 050",    // cum se afișează
  whatsapp: "40764910050",       // același număr, în format internațional, fără + și spații
};

const ANTRENORI = [
  {
    id: "viorel-filimon", nume: "Viorel Filimon", rol: "Antrenor coordonator, grupele avansate și antrenamente private",
    experienta: "peste 20 de ani la lotul național",
    performante: [
      "Antrenorul echipei naționale feminine a României din 2004",
      "A câștigat titlul european cu echipa feminină în 2017 și 2019, plus argintul în 2021",
      "Antrenor la șase ediții ale Jocurilor Olimpice, de la Atena 2004 la Paris 2024",
    ],
    descriere: "Unul dintre cei mai experimentați antrenori din tenisul de masă românesc. La Sala ONYX coordonează metodologia tuturor grupelor și lucrează direct cu jucătorii avansați și la antrenamentele private.",
  },
  {
    id: "andrei-filimon", nume: "Andrei Filimon", rol: "Antrenor principal, grupele de adulți",
    experienta: "fost component al lotului național",
    performante: [
      "Campion european la dublu mixt în 2011, alături de Elizabeta Samara",
      "Antrenor principal al echipei naționale masculine a României",
      "A crescut în tenisul de masă de performanță, antrenat de tatăl său, Viorel Filimon",
    ],
    descriere: "Știe ce înseamnă să pornești de la zero și să ajungi campion european. Cu amatorii pune accent pe tehnica corectă de la început și pe cum să te bucuri de joc, la orice nivel.",
  },
  {
    id: "bernadette-szocs", nume: "Bernadette Szőcs", rol: "Antrenoare grupele de copii",
    experienta: "jucătoare de top mondial",
    performante: [
      "Campioană la Jocurile Europene din 2023, la simplu feminin",
      "Campioană europeană la dublu feminin în 2022 și de două ori cu echipa României (2017, 2019)",
      "Locul 8 în clasamentul mondial în 2024 și participantă la Jocurile Olimpice",
    ],
    descriere: "Copiii învață de la o jucătoare de top mondial. Antrenamentele ei combină joaca cu disciplina, ca cei mici să prindă drag de sport.",
  },
];

const PROGRAME_ANTRENAMENT = [
  {
    id: "copii-initiere", public: "copii",
    titlu: "Antrenamente copii săptămânale", subtitlu: "Grupa de inițiere",
    varsta: "7-12 ani", nivel: "Începători, fără experiență",
    sesiuni: [{ zi: "marți", de: "17:00", pana: "19:00" }, { zi: "joi", de: "17:00", pana: "19:00" }],
    grupMax: 8, antrenori: ["bernadette-szocs"],
    pretSedinta: 60, abonament: { sedinte: 8, pret: 400 },
    descriere: "Primul contact cu tenisul de masă, prin joacă și exerciții de coordonare. Copiii învață priza, poziția la masă, loviturile de bază și primele servicii. La final de lună primesc o fișă cu ce au învățat.",
    include: ["Încălzire și exerciții de coordonare", "Tehnica loviturilor de bază", "Jocuri și mini-concursuri între copii", "Paletă de împrumut, dacă nu are încă"],
  },
  {
    id: "copii-avansati", public: "copii",
    titlu: "Antrenamente copii săptămânale", subtitlu: "Grupa de avansați",
    varsta: "10-16 ani", nivel: "Joacă de cel puțin un an",
    sesiuni: [{ zi: "luni", de: "17:00", pana: "19:00" }, { zi: "miercuri", de: "17:00", pana: "19:00" }, { zi: "sâmbătă", de: "10:00", pana: "12:00" }],
    grupMax: 6, antrenori: ["bernadette-szocs", "viorel-filimon"],
    pretSedinta: 65, abonament: { sedinte: 12, pret: 650 },
    descriere: "Pentru copiii care stăpânesc deja loviturile de bază și vor să joace la concursuri. Lucrăm top-spinul, serviciile cu efect și tactica de meci, plus exerciții la robot.",
    include: ["Exerciții tehnice pe niveluri", "Antrenament la robot", "Meciuri de pregătire cu scor", "Pregătire pentru concursurile de copii"],
  },
  {
    id: "adulti-incepatori", public: "amatori",
    titlu: "Antrenamente amatori săptămânale", subtitlu: "Adulți începători",
    varsta: "de la 16 ani", nivel: "Începători și jucători de plăcere",
    sesiuni: [{ zi: "luni", de: "19:00", pana: "21:00" }, { zi: "miercuri", de: "19:00", pana: "21:00" }],
    grupMax: 8, antrenori: ["andrei-filimon"],
    pretSedinta: 70, abonament: { sedinte: 8, pret: 480 },
    descriere: "Ai jucat la birou, în parc sau în vacanță și vrei să înveți să joci corect? Aici construim tehnica de la zero: priza, loviturile de forehand și rever, serviciul și primele schimburi lungi.",
    include: ["Tehnica corectă de la început", "Exerciții în perechi și la robot", "Joc liber la final de ședință", "Paletă de împrumut la primele ședințe"],
  },
  {
    id: "adulti-avansati", public: "amatori",
    titlu: "Antrenamente amatori săptămânale", subtitlu: "Adulți avansați",
    varsta: "de la 16 ani", nivel: "Jucători care cunosc loviturile de bază",
    sesiuni: [{ zi: "marți", de: "19:30", pana: "21:30" }, { zi: "joi", de: "19:30", pana: "21:30" }],
    grupMax: 6, antrenori: ["andrei-filimon", "viorel-filimon"],
    pretSedinta: 80, abonament: { sedinte: 8, pret: 560 },
    descriere: "Pentru amatorii care vor să treacă la nivelul următor și să joace la concursuri. Lucrăm top-spinul, serviciile cu efect, returul și tactica, cu analiză video la cerere.",
    include: ["Exerciții de intensitate mare", "Servicii și retur", "Tactică și meciuri dirijate", "Analiză video a loviturilor"],
  },
];

const PACHETE_PROMO = [
  { titlu: "Prima ședință gratuită", text: "Vii o dată, gratuit, și vezi dacă îți place. Fără obligații.", pentru: ["copii", "amatori"] },
  { titlu: "Reducere pentru frați", text: "15% reducere la abonamentul celui de-al doilea copil din familie.", pentru: ["copii"] },
  { titlu: "Abonament pe 3 luni", text: "10% reducere dacă plătești 3 luni deodată.", pentru: ["copii", "amatori"] },
  { titlu: "Adu un prieten", text: "O ședință gratuită pentru fiecare prieten care își face abonament.", pentru: ["amatori"] },
  { titlu: "Start ONYX", text: "Paleta ONYX Balance cu 20% reducere la primul abonament.", pentru: ["copii", "amatori"] },
];

const DURATA_SEDINTA = "2 ore";
