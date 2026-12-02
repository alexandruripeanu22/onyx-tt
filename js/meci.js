/* =========================================================
   ANIMAȚIA DE PE PRIMA PAGINĂ
   Un schimb continuu la masa de tenis, văzut de sus.
   După câteva lovituri, aleatoriu, mingea ajunge în fileu
   sau în afara mesei. Paleta care a greșit pierde punctul,
   iar la cea câștigătoare apar confetti, „Cho!” sau „Cho-le!”.
   ========================================================= */

(function () {
  const svg = document.getElementById("masa-joc");
  if (!svg) return;

  const NS = "http://www.w3.org/2000/svg";
  const minge = document.getElementById("minge");
  const umbra = document.getElementById("umbra-minge");
  const efecte = document.getElementById("efecte-joc");
  const scorText = document.getElementById("scor-text");
  const palete = [document.getElementById("paleta-rosie"), document.getElementById("paleta-neagra")];

  // poziția fiecărei palete: 0 = roșie (stânga), 1 = neagră (dreapta)
  const X = [100, 565];
  const Y = [318, 225];
  const scor = [0, 0];

  const faraMiscare = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (faraMiscare) return; // scena rămâne statică

  const aleator = (a, b) => a + Math.random() * (b - a);
  const alege = (lista) => lista[Math.floor(Math.random() * lista.length)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const asteapta = (ms) => new Promise((r) => setTimeout(r, ms));

  function animeaza(durata, pas) {
    return new Promise((gata) => {
      const start = performance.now();
      function cadru(acum) {
        const t = Math.min(1, (acum - start) / durata);
        pas(t);
        if (t < 1) requestAnimationFrame(cadru); else gata();
      }
      requestAnimationFrame(cadru);
    });
  }

  function aseazaPaleta(i) {
    palete[i].setAttribute("transform", `translate(${X[i]} ${Y[i]})`);
  }

  // înălțimea h (0..1) face mingea mai mare și o ridică deasupra umbrei
  function aseazaMinge(x, y, h, opacitate) {
    minge.setAttribute("cx", x);
    minge.setAttribute("cy", y - h * 30);
    minge.setAttribute("r", 9 + h * 5);
    minge.setAttribute("opacity", opacitate === undefined ? 1 : opacitate);
    umbra.setAttribute("cx", x);
    umbra.setAttribute("cy", y + 4);
    umbra.setAttribute("rx", 9 - h * 3);
    umbra.setAttribute("opacity", (0.28 - h * 0.14) * (opacitate === undefined ? 1 : opacitate));
  }

  // punctul în care paleta lovește mingea (puțin spre interiorul mesei)
  const punctLovire = (i) => [X[i] + (i === 0 ? 30 : -30), Y[i] - 6];

  // mișcă paleta spre o nouă poziție pe verticală
  function mutaPaleta(i, yNou, durata) {
    const y0 = Y[i];
    return animeaza(durata, (t) => { Y[i] = lerp(y0, yNou, easeInOut(t)); aseazaPaleta(i); });
  }

  // un mic „swing” la lovire
  function loveste(i) {
    const corp = palete[i].querySelector(".paleta-corp");
    corp.classList.remove("swing-stanga", "swing-dreapta");
    void corp.getBBox();
    corp.classList.add(i === 0 ? "swing-stanga" : "swing-dreapta");
  }

  /* O lovitură de la paleta i. Tipul: "bun", "fileu" sau "afara". */
  async function lovitura(i, tip) {
    const r = 1 - i;
    const [x0, y0] = punctLovire(i);
    const yTinta = aleator(110, 320);
    const dur = aleator(780, 1050);
    loveste(i);

    if (tip === "bun") {
      // mingea sare o dată în jumătatea adversarului, apoi ajunge la paletă
      const xSarit = i === 0 ? aleator(420, 540) : aleator(100, 220);
      const ySarit = lerp(y0, yTinta, 0.72) + aleator(-20, 20);
      mutaPaleta(r, yTinta + 6, dur * 0.95);
      mutaPaleta(i, aleator(150, 290), dur * 1.2);
      await animeaza(dur * 0.6, (t) => aseazaMinge(lerp(x0, xSarit, t), lerp(y0, ySarit, t), Math.sin(Math.PI * t)));
      const [x1, y1] = punctLovire(r);
      await animeaza(dur * 0.4, (t) => aseazaMinge(lerp(xSarit, x1, t), lerp(ySarit, yTinta, t), Math.sin(Math.PI * t) * 0.55));
      return;
    }

    if (tip === "fileu") {
      // mingea lovește fileul, cade și se rostogolește puțin înapoi
      const xFileu = i === 0 ? 308 : 332;
      const yFileu = lerp(y0, yTinta, 0.5);
      mutaPaleta(r, yTinta, dur);
      await animeaza(dur * 0.55, (t) => aseazaMinge(lerp(x0, xFileu, t), lerp(y0, yFileu, t), Math.sin(Math.PI * t * 0.8) * 0.9));
      eticheta("Fileu!", i === 0 ? 180 : 460, 340);
      const xInapoi = i === 0 ? 282 : 358;
      await animeaza(420, (t) => aseazaMinge(lerp(xFileu, xInapoi, t), yFileu, (1 - t) * 0.55 * Math.abs(Math.cos(Math.PI * 1.5 * t))));
      return;
    }

    // "afara": mingea zboară peste capătul mesei sau pe lângă ea
    const lateral = Math.random() < 0.4;
    const xAfara = lateral ? (i === 0 ? aleator(430, 560) : aleator(80, 210)) : (i === 0 ? 650 : -10);
    const yAfara = lateral ? alege([18, 388]) : aleator(90, 330);
    mutaPaleta(r, lerp(Y[r], yAfara, 0.6), dur * 0.9); // adversarul încearcă, dar nu ajunge
    await animeaza(dur * 0.95, (t) => {
      const opac = t > 0.8 ? 1 - (t - 0.8) / 0.2 : 1;
      aseazaMinge(lerp(x0, xAfara, t), lerp(y0, yAfara, t), 0.45 + Math.sin(Math.PI * t) * 0.6, opac);
    });
    eticheta("Afară!", i === 0 ? 180 : 460, 340);
  }

  function eticheta(text, x, y) {
    const t = document.createElementNS(NS, "text");
    t.setAttribute("x", x); t.setAttribute("y", y);
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("class", "eticheta-greseala");
    t.textContent = text;
    efecte.appendChild(t);
  }

  /* Celebrarea, aleatorie */
  function confetti(x, y) {
    const culori = ["#d7202c", "#ffffff", "#e0a100", "#4fb3ef", "#3fdc2a", "#ff5fa2"];
    const bucati = [];
    for (let k = 0; k < 46; k++) {
      const el = document.createElementNS(NS, "rect");
      const m = aleator(4, 8);
      el.setAttribute("width", m); el.setAttribute("height", m * aleator(0.4, 0.8));
      el.setAttribute("fill", alege(culori));
      efecte.appendChild(el);
      const unghi = aleator(-Math.PI * 0.95, -Math.PI * 0.05);
      const viteza = aleator(140, 300);
      bucati.push({ el, vx: Math.cos(unghi) * viteza, vy: Math.sin(unghi) * viteza, rot: aleator(0, 360), vr: aleator(-400, 400) });
    }
    return animeaza(1600, (t) => {
      const s = t * 1.6;
      bucati.forEach((b) => {
        const px = x + b.vx * s;
        const py = y + b.vy * s + 260 * s * s;
        b.el.setAttribute("transform", `translate(${px} ${py}) rotate(${b.rot + b.vr * s})`);
        b.el.setAttribute("opacity", t > 0.75 ? 1 - (t - 0.75) / 0.25 : 1);
      });
    });
  }

  function strigat(text, x, y) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x} ${y})`);
    g.innerHTML = `<text class="strigat" text-anchor="middle">${text}</text>`;
    efecte.appendChild(g);
  }

  async function celebreaza(castigator) {
    const x = castigator === 0 ? 150 : 500;
    const y = Math.min(300, Math.max(120, Y[castigator] - 70));
    const varianta = alege(["confetti", "Cho!", "Cho-le!", "confetti+Cho!", "confetti+Cho-le!"]);
    const asteptari = [];
    if (varianta.startsWith("confetti")) asteptari.push(confetti(x, y + 30));
    const text = varianta.includes("Cho-le!") ? "Cho-le!" : varianta.includes("Cho!") ? "Cho!" : null;
    if (text) strigat(text, x, y);
    asteptari.push(asteapta(1700));
    await Promise.all(asteptari);
  }

  async function punct(servește) {
    const lovituri = Math.floor(aleator(3, 9)); // câte lovituri bune înainte de greșeală
    let la = servește;
    for (let k = 0; k < lovituri; k++) {
      await lovitura(la, "bun");
      la = 1 - la;
    }
    const greseala = Math.random() < 0.5 ? "fileu" : "afara";
    await lovitura(la, greseala);

    const pierzator = la, castigator = 1 - la;
    scor[castigator]++;
    scorText.textContent = `${scor[0]} : ${scor[1]}`;
    palete[pierzator].classList.add("a-pierdut");
    await celebreaza(castigator);
    palete[pierzator].classList.remove("a-pierdut");
    efecte.innerHTML = "";
    if (scor[0] === 11 || scor[1] === 11) { // set nou după 11 puncte
      scor[0] = 0; scor[1] = 0;
      scorText.textContent = "0 : 0";
    }
    return castigator;
  }

  async function joc() {
    let servește = Math.random() < 0.5 ? 0 : 1;
    // așezăm mingea la cel care servește
    aseazaPaleta(0); aseazaPaleta(1);
    while (true) {
      const [x, y] = punctLovire(servește);
      aseazaMinge(x, y, 0.3);
      await asteapta(500);
      servește = await punct(servește); // câștigătorul servește următorul punct
    }
  }

  // pornim doar după ce s-a încărcat pagina
  setTimeout(joc, 400);
})();
