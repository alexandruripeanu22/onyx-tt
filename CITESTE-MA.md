# Site tenis de masă pentru amatori

Site funcțional, făcut în HTML, CSS și JavaScript, fără server. Datele (anunțuri, produse, recenzii, cereri de ofertă, contul) se salvează în browser.

## Cum îl pornești pe Mac

1. Instalează **Visual Studio Code**: https://code.visualstudio.com
2. Deschide VS Code, apasă pe iconița Extensions din bara din stânga (sau Cmd + Shift + X), caută **Live Server** (autor Ritwick Dey) și apasă Install.
3. În VS Code: File > Open Folder și alege folderul site-ului (cel în care se află `index.html`).
4. Dă clic dreapta pe `index.html` și alege **Open with Live Server**. Site-ul se deschide în browser, la o adresă de tipul `http://127.0.0.1:5500`.

Orice modificare salvată în cod se vede imediat în browser.

Variantă fără instalare: dublu clic pe `index.html`. Merge, dar cu Live Server e mai sigur că datele se salvează corect între pagini.

## Ce face fiecare fișier

| Fișier | Rol |
|---|---|
| `index.html` | Prima pagină |
| `comunitate.html` | Anunțuri: parteneri, antrenamente amatori și copii, concursuri |
| `echipament.html` | Vânzare și cumpărare de echipament între jucători |
| `recenzii.html` | Recenzii de echipament scrise de amatori |
| `evenimente.html` | Pachete de evenimente și formular de cerere ofertă |
| `cont.html` | Contul utilizatorului, cu promovarea anunțurilor |
| `css/style.css` | Tot designul: culori, fonturi, aranjare |
| `js/config.js` | **Numele site-ului**, orașele, categoriile, pachetele și prețurile |
| `js/stocare.js` | Salvarea datelor și datele demonstrative |
| `js/comun.js` | Antetul, subsolul, contul, ferestrele |
| `js/afisare.js` | Cum arată un anunț, un produs, o recenzie |
| celelalte fișiere din `js/` | Logica fiecărei pagini |

## Schimbări frecvente

- **Numele platformei**: în `js/config.js`, linia `nume: "OnYx TT"`.
- **Culorile**: în `css/style.css`, la începutul fișierului (`--masa`, `--rosu`, `--negru`).
- **Pachetele și prețurile de evenimente**: în `js/config.js`, la `PACHETE_EVENIMENTE`.
- **Prețul promovării unui anunț**: în `js/config.js`, la `PRET_PROMOVARE`.
- **Datele demonstrative**: în `js/stocare.js`, funcția `dateDemo()`. După ce le schimbi, apasă „Readu datele demonstrative” din pagina Contul meu.
