# CineKit – gedeelde 3D-afwerking

`cinekit.js` is één los script dat in elk three.js-spel wordt meegebakken (vóór het spelscript).

- `CINE.attach(THREE, renderer, {bloom, threshold, grade})` – gloed, filmische kleur, lensrand en korrel bovenop het bestaande beeld. Werkt met three r128 t/m r159. Schakelt vanzelf terug bij minder dan ca. 24 beelden per seconde (niveau 2 → 1 → 0 = oorspronkelijk beeld). Zonder WebGL2 doet het niets.
- `CINE.round(THREE)` – afgeronde randen op blokken, rondere cilinders en bollen. Aanroepen vóór de scène wordt opgebouwd.
- `CINE.figure(THREE, {...})` + `CINE.walk()` / `CINE.idle()` – poppetje met armen, benen, gezicht en haar.
- `CINE.env(THREE, renderer, scene)` – zachte reflecties. Maakt lichte kamers snel flets; alleen gebruiken in donkere scènes.

In gebruik (stand 29 nov 2026, alles alleen op test):
The Stopped Clock, The Empty Barrel, De Laatste Kaars, De Nalatenschap, Het Zwijgende Dorp (ook nieuwe dorpelingen; three.js daar vervangen door de volledige r159) en De Schat van Rosse Neel (`minimystery/games/neel/room3d.js`).
Afdeling Moord heeft een eigen, uitgebreidere versie in het spel zelf.

Testen zonder terugschakelen: zet `window.__q=2` vóór het laden; `window.__cine.q` toont het actieve niveau.
