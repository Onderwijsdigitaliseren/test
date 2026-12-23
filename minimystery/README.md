# MiniMystery – speurtochten voor kinderfeestjes

Statische site voor GitHub Pages, geen build-stap. Domein www.minimystery.nl (Nederlands in de root, Engels onder /en/).
Zusje van Moordwandeling / Murder Walk: zelfde motor, zelfde Pro/groepspas en dezelfde codes.

```
/index.html                         hub NL          /en/index.html                     hub EN
/de-lichtjesdief.html               De Lichtjesdief /en/the-light-thief.html           (logica in /games/jacht/, beeldherkenning via /games/fotojacht/model + /shared/ort)
/het-geheim-van-pony-pluis.html     Pony Pluis      /en/the-secret-of-pony-fluff.html  (logica in /games/pony/)
/agent-voor-een-dag.html            Agent           /en/officer-for-a-day.html         (logica in /games/agent/)
/de-betoverde-toverspiegel.html     Toverspiegel    /en/the-enchanted-mirror.html      (logica in /games/spiegel/)
/glitch-in-de-buurt.html            Glitch (8+)     /en/glitch-in-the-neighbourhood.html (logica in /games/glitch/: de buurt als videogame; elf levelmechanieken (PUZ), hartjes/XP/munten/power-ups/achievements, pixel-avatar, Glitch kaapt het scherm, eindbaas in drie fases (canvas pseudo-3D, microfoon, 3D-escape-room in #room), album en diploma. Pixel-art en chiptune in code; Kellie's artwork in games/glitch/img (hero, scene-intro/boss/finale, bit/bit-run/bit-fall, glitch-0..2 + eyes-0..2 + ant-0..2 als lagen, kid-0..3 + hat-0..3, sjef) wint waar het er is. Codes GL…)
/backstage-de-verdwenen-setlist.html Backstage (8+) /en/backstage-the-missing-setlist.html (logica in /games/backstage/: popster-wandeling met meidenband NOVA; twaalf stop-mechanieken (PUZ), per stop een podium-onderdeel + setlist-snipper/spoor/getuige, festival-verhaalkaart met eigen plek per opdracht, finale: wazige foto (5 outfits), gesprek met Pip, setlist sorteren, de show met microfoon/beweging en tik-terugval, album en Backstage-pas. Figuren getekend op canvas, muziek in WebAudio. Codes BS…)
/de-grote-kraak.html                De Grote Kraak (9–12) /en/the-big-heist.html (logica in /games/kraak/: boef-en-politie + vluchtspel. Deel 1: twaalf kraak-puzzels (PUZ: verkenning, laser-AR, vermomming, kluisslot op het gehoor met trillen, blauwdruk met draaiende camera's, kabels, foto-agent, stille tocht met microfoon, vingerafdrukken, sleutels, alarmcode, uitkijkpost), per stop een onderdeel op het plan + cijfer van de kluiscode / spoor / tipgever. Kraak-film (nep-kroon, alarm). Deel 2: ontsnapping op de kaart met politiewagens (zoeklicht-kegel → stilstaan, gps merkt bewegen), wegversperringen en helikopter (crew.js hijack); zonder kaart een kantel/sleep-spel in #hide. Finale: schuilkluis kiezen (5 scènes, 3 kenmerken), kluis in 3D (#room: toetsenbord, code, rally om de deur te trekken), twist met Stella Blauw, album en Meesterdief-certificaat met politie-erepenning. Kraakkaart: nachtstad met eigen plek per opdracht + onderduikadres (fk 12); kidsmap.js kreeg daarvoor de hook draw.world(g,t,to,sc). Figuren op canvas; artwork van Kellie in games/kraak/img wint waar het er is. Codes GK…)
/wie-heeft-de-taart-gepakt.html     Wie heeft de taart gepakt? (4–10, binnen) – nog geen EN (logica in /games/taart/: kinder-whodunit voor één telefoon rond de tafel, géén wandelmotor. Zeven vaste verdachten met kenmerken (vacht, iets op het hoofd, klein, kleur); dader en sporen uit de seed (zaakcode WT…). Per ronde verhoor (dief liegt in stand Speurneus), opdracht (huis met timer: rond, kleur, sluipen, toren, letter T, dierentocht, standbeeld, lepel zoeken; minispel: kruimels vangen, vingerafdruk, wat is er weg, koelkastslot, spiegelschrift, schaduw, kaarsjes tellen) en spoor; sporenbord met zelf wegstrepen (stand Kruimel: Help). Deel 2 bij Normaal/Lang: vijf verstopplekken met plek-sporen. Rollen per ronde, geheime missies per kind, verrassing na afloop, diploma A4. Proefronde = 2 rondes. Artwork: games/taart/ARTWORK.md.)
/operatie-pakjesavond.html          Operatie Pakjesavond (6–10, pakjesavond) – nog geen EN (logica in /games/pakjes/: op de wandelmotor (als klok): binnen in huis (kamer per stukje), buiten met kaart (winterbuurt op kidsmap) of zonder kaart. 6/8/10 stukjes van Piets verstopkaart, elk achter een Pietenproef (PUZ: tel, vang, memory, dak, ritme, sorteer, verschil, code, rijm, boek, zoek, kijk, gym, schaduw), niveaus Pepernoot/Hoofdpiet. Hoofdpiet-knop = ouderhoek (pincode, ss_pa_parent): verstopplekken met raadsel, precieze plek en foto; finale: kaart omdraaien → Piet leest de aanwijzingen voor → Speurpieten-diploma. Codes PA…. Artwork: games/pakjes/ARTWORK.md.)
/operatie-kerstavond.html           Operatie Kerstavond (6–10, kerst)  /en/operation-christmas-eve.html  (logica in /games/kerst/: opvolger van Operatie Pakjesavond, zelfde opzet. 6/8/10 sneeuwsterren voor de sneeuwbol van Elf Twinkel, elk achter een Elfenproef; knop Hoofdelf = de verstopplekken van de ouders. Zie het hoofdstuk onderaan.)
/gezocht.html                       Gezocht – de florijnenroof (10+, twee teams) – TESTVERSIE, niet in de catalogus, noindex, nog geen EN (logica in /games/gezocht/: jacht à la Jachtseizoen voor twee teams met elk een telefoon plus een spelleider-scherm. De Crew opent de kluizen met de gestolen florijnen, de Recherche onderzoekt sporen en houdt aan; score in florijnen. Rondes van 30 tot 75 minuten (standaard een uur) met 6 tot 12 kluizen. net.js = koppeling met spelcode via openbare MQTT-doorgeefpunten (geen account of sleutel, alles versleuteld met de spelcode), puz.js = 34 teamopdrachten in escaperoom- en recherchestijl (kluis, alarm, toetsenpaneel, combinatieslot, luchtkoker, morse, vingerafdruk, kenteken, camerabeelden, line-up, compositietekening, reconstructie, zoeking met verstopte bewijskaart…), game.js = het spel met titelkaarten, telefoontjes met ondertiteling en een berichtenscherm. Zie de kop van die bestanden. Beelden in games/gezocht/img: portretten, titelkaarten, de florijn, emblemen en één beeld per opdracht; lijst en plaatsing in games/gezocht/ARTWORK.md.)
/gezocht-kaart.html                 Printbare uitrustingslijst en het dossier bij Gezocht: twee codekaarten (morse + geheimschrift), twee registers met vingerafdrukken en twee setjes bewijskaarten A–F; leest de tabellen uit games/gezocht/puz.js
/gezocht-opdrachten.html           Controlepagina bij Gezocht: alle 34 teamopdrachten los te openen (zonder spel of tweede telefoon); leest games/gezocht/puz.js
/shared/platform.js   gedeelde laag (Pro, groepspas, profiel, taal). Verschil met Moordwandeling: root = NL, /en/ = EN;
                      codes komen uit https://moordwandeling.nl/codes.json (één lijst voor beide sites), met /codes.json als terugval
/shared/catalog.js    de zaken op de hub      /shared/hub.js + hub.css   hub
/shared/walk.js       wandelmotor (kaart, gps, oefenwereld)
/shared/move.js       punten verleggen: de begeleider wijst op de straatkaart een andere plek aan voor een punt dat lastig of niet te bereiken is (knop "✥ Verleg punt"; op de kinderkaart niet zichtbaar). Zelfde bestand als wandel/shared/move.js van Enigma Mystery. Aansluiten: optie `move` in createMap, zie de kop van move.js
/shared/party.js      feestopties voor alle zaken (knop "Feestopties" op het startscherm, opslag ss_mm_party):
                      echte schat (laatste aanwijzing na de ontmaskering, MMP.finale), teamkleur + uitslagcode + teamstand (MMP.result),
                      begeleidersknop (lang drukken op de bovenste regel van een puzzel: overslaan +2 min, MMP.helper)
/shared/samen.js      samen spelen met één telefoon (23 dec 2026; in zes speurtochten): aantal spelers en namen, wie doet wat per opdracht,
                      de telefoon doorgeven, een geheim voor één speler, ieder een eigen vak, en opdrachten voor de hele groep tussendoor.
                      MW.Samen.game(cfg) sluit een speurtocht aan. Zie het hoofdstuk "Samen spelen" onderaan.
/shared/samen-skin.css de ronde stijl van het venster met de opdrachten voor de hele groep; kleuren en lettertypen komen van het spel (MW.Samen.skin)
/samen.html           het venster waarin zo'n opdracht voor de hele groep draait (noindex); leest shared/samen-puz.js en shared/samen-puz.css
/shared/samen-puz.js  de opdrachten zelf: een momentopname van games/gezocht/puz.js (23 dec 2026), ongewijzigd; samen-puz.css = die van games/gezocht/game.css.
                      De speurtochten hebben het spel Gezocht dus niet nodig en veranderen niet mee als Gezocht verandert.
/shared/fx3d.js       gedeelde 3D- en filmeffecten voor alle wandelingen (feest en Educatie), three.js uit /shared/lib wordt pas geladen als een zaak begint:
                      MW.FX.collect (het gevonden ding draait in 3D het beeld in, slepen = draaien, tikken = pakken; munt, edelsteen, ster, kaart, sleutel,
                      hoefijzer, scherf, verkeersbord, tandwiel, codeblok), MW.FX.win (gouden beker, sterren, vuurwerk op elke tik, knop ▶),
                      en vanzelf: de kaart vliegt binnen als #play in beeld komt en de openingsfilmpjes (#cine) krijgen een filmkader.
                      Geen WebGL of "minder beweging" aan → alles wordt overgeslagen. Testhaak in elk spel: ?debug → window.MM_DBG.
/assets/              logo, iconen, sfeerfoto's, deelplaatje, patroon, hoe-werkt-het-iconen, cover-<id>.webp per zaak
/sitemap.xml /robots.txt /404.html /CNAME
```

## Stemmen (stemstudio)
- `stemstudio.html` (noindex): per spel en taal alle zinnen; zelf inspreken via de microfoon (stilte knippen → mp3 met shared/lame.min.js), mp3's koppelen of ElevenLabs. Menu komt uit `shared/catalog.js` (`dir` = map onder games/).
- Zinnenlijsten: `games/<spel>/voice/<taal>/script.js`, gemaakt door `node _tools/stemscript.js` (alle spellen) of `node _tools/stemscript.js <map> <taal>` (één spel, ook voor de met de hand samengestelde lijsten van pony/jacht/agent/spiegel). Draai dit na elke tekstwijziging en bij elk nieuw spel; bestaande wie/waar blijven staan, vervallen zinnen krijgen een †.
- Spelregels per spel (welke sleutels geen spraak zijn, wie wat zegt, plaatshouders) staan in `RULES` in het gereedschap. Zinnen met een niet-ingevulde {plaatshouder} blijven browserstem.
- Opnames: `games/<spel>/voice/<taal>/<sleutel>.mp3` + `index.js` (uit het zip-pakket van de studio). `shared/voice.js` speelt een mp3 als die er is en laat anders de telefoon voorlezen.

## Codes
Nieuwe codes maak je zoals altijd met codes.html op Moordwandeling. MiniMystery leest die lijst direct mee.
Werk /codes.json hier af en toe bij als terugval (gewoon een kopie).

## Voortgang
Alles in `localStorage` onder `ss_*`, per domein. Wie Pro op moordwandeling.nl heeft, voert dezelfde code hier nog één keer in.

## Nieuwe zaak
Spelmap in /games/<naam>/, twee shells (NL in de root, EN in /en/, paden met ../), één object in shared/catalog.js, cover in assets/cover-<id>.webp, twee regels in sitemap.xml.

## MiniMystery Educatie: Engelse versies
De educatieve wandelingen (tijd, reken, taal, natuur, klok) hebben een Engelse versie in `en/` (Charlie is NL-only: Engels voor Nederlandse kinderen).
- Teksten van het spel staan in `games/<g>/data-en.js` (met de hand bijhouden naast `data-nl.js`).
- `games/<g>/game-en.js` is **gegenereerd** uit `game.js`: na een wijziging in `game.js` draai je `python3 _tools/edu_en.py` (vertaalregels in `_tools/edu_en.json`; het script meldt wat nog Nederlands is).
- De Engelse HTML-pagina's zijn **gegenereerd** uit de Nederlandse: `python3 _tools/edu_shell_en.py` (vertalingen in het script zelf; het meldt ontbrekende teksten).
- Landing: `educatie/` (NL) en `en/education/` (EN).

## Afdeling Educatie
- Spellen met `"line": "educatie"` in `shared/catalog.js` staan niet op de feest-hub (index.html, en/), maar alleen in `educatie/` en `en/education/`. De feest-hub toont één verwijskaart "MiniMystery Educatie".
- De terug-knop in de educatieve spellen gaat naar de afdeling Educatie.
- Betaald (sinds 8 nov 2026): `FREE:false` in alle educatieve data-bestanden. Eén **Schoolpas** (€ 39,99, 183 dagen) opent alle educatieve wandelingen: code in codes.json met `"t":"feest","spel":"educatie","dagen":183` (maak hem in codes.html, optie "MiniMystery Educatie – Schoolpas"). Prijs en Ko-fi-link staan in `shared/platform.js` onder `CFG.edu`; de koopknop op `educatie/` en `en/education/` heeft `id="eduBuy"` (link invullen, `hidden` weghalen, `#eduSoon` weg). De proefronde blijft gratis. `"spel":"alle"` opent ze ook.
- Plaatjes in de wandelingen worden meteen getoond (ook als ze nog laden) via `picTag()`; mislukt een plaatje, dan blijft de tekening/emoji staan.

## Speelwijzen (sinds 22 nov 2026): buiten, binnen op de plaats, op de bank
Alle speurtochten op de wandelmotor (feestjes én educatie) hebben op het startscherm de keuze "Hoe spelen jullie?" (`#len`, zichtbaar gemaakt door `shared/start.js`):
- **Buiten met kaart / zonder kaart** (`map`, `street`): zoals altijd.
- **Binnen, lopen op de plaats** (`in`; bij De Lichtjesdief en Operatie Pakjesavond heet de knop `stap`, omdat `in` daar "door het huis" is): de verhaalkaart met de stappenteller uit `shared/steps.js` (echte stappen of vanzelf op tempo). In het spel is dit `G.mode==="in"` met `G.in={kind:"sensor"|"tempo",…}`.
- **Op de bank, zonder lopen** (`bank`): dezelfde verhaalkaart, maar je tikt op de plek (of op de kaart onderaan) en het groepje loopt er vanzelf heen. In het spel `G.mode==="in"` met `G.in.kind==="tap"`; de functie `BANK()` in elk game.js. De kinderkaart behandelt dit als de proefronde (tikken = lopen).
- **In het gebouw** (`gebouw`, alleen de vak-wandelingen van Educatie) en **door het huis** (`in` bij Lichtjesdief/Pakjesavond): ongewijzigd.
- Zaakcode: de letter voor de stand is K (kaart), S (zonder kaart), B (binnen op de plaats; bij Pakjesavond = door het huis), T (Pakjesavond: op de plaats), G (gebouw), **Z (bank)**. De Lichtjesdief gebruikt de tabel `CL` (nu 30 tekens: 5 standen × 3 lengtes × 2 niveaus).
- De feestspellen aan tafel (Taart, Toverspiegel) hebben geen wandelmotor en dus geen standen.
- Nieuw spel op de wandelmotor: neem het blok "binnen: lopen op de plaats" + `BANK()` over uit `games/klok/game.js` en zet de vier of vijf knoppen in `#len`.

## Hoofdpagina en Educatie-pagina (nieuwe indeling, 22 nov 2026)
- `index.html` en `en/index.html`: de vaste tekst komt uit `python3 _tools/hub_body.py` (NL en EN in één script). De spelkaarten tekent `shared/hub.js` uit de catalogus: plaatje, titel, één zin (`short`), leeftijd (`age`), duur, speelwijzen (`ways`) en twee knoppen; de lange `desc` zit achter "Meer over dit spel". Filter "Hoe wil je spelen?" werkt op `ways`.
- `educatie/` en `en/education/`: lege schil + `shared/edu.js` en `shared/edu.css`. Elke wandeling met `"line":"educatie"` wordt vanzelf een kaart (plaatje, vak `subj`, groep `grp`, één zin `short`), met filter per vak. `"status":"soon"` = grijze kaart "Binnenkort"; `"isNew":true` = lintje "Nieuw". **Nieuwe educatieve wandeling = één regel in `shared/catalog.js` + cover**, de pagina hoeft niet aangepast.

## Educatie: bonusvraag per station (sinds 23 nov 2026)
- `shared/meer.js`: na de hoofdvraag van een station krijgt het team **één korte bonusvraag** met één zin uitleg; daarna komt de sleutel. Bewust kort: de doelgroep is de basisschool en jonge kinderen lezen nog niet vlot.
- Data: onderaan `games/<spel>/data-nl.js` en `data-en.js` staat per station `more:[niveau0,niveau1,niveau2]`. Stap = `["vraag",["goed","fout","fout"],"uitleg"]` (goede antwoord eerst, het spel husselt) of `["vraag","antwoord|alternatief","uitleg"]` (typen).
- Het spel kiest per station de kortste stap (keuzevragen gaan voor) en toont alleen de eerste zin van de uitleg. Een stap met een vierde element `1` is de vaste kindervraag; die staan in het blok "kindervraag" onderaan de datafiles, voor de plekken waar de andere vragen te lang waren.
- Het begeleidersblad toont alle stappen met de volledige uitleg, om na te praten.
- Staat in: natuur, reken, taal, tijd (NL en EN) en engels (NL). De verdwenen schoolklok is ongemoeid gelaten. The Letter Thief heeft eigen Engelse taalvragen, geen vertaling.

## De Sommensprint (automatiseren, live sinds 23 nov 2026)
- Eerste versie heette De Vergeetmist. Herzien na Kellies test: veel minder leestekst, geen mistverhaal, nadruk op oefenen.
- `/de-sommensprint.html` + `games/vlot/` (id `vm`, zaakcode VM…, alleen NL). Zelfde motor en standen als de andere vak-wandelingen.
- Verhaal in twee zinnen: de fiets van meneer Tik zit op slot; elke plek geeft één getal van de code.
- Elke plek: één korte regel (`kort[niveau]`) → ronde 1 typen → even bewegen (`doe`) → ronde 2 goed of fout → ronde 3 kiezen → sterren → getal. `fl[niveau](r)` maakt één som of woordkeuze uit de seed; `rdItems` geeft de vorm per ronde.
- Aangepast op 25 nov 2026 (kan groep 4 dit?): op niveau 0 doen de plekken met `from:1` niet mee (deeltafels, tafels van 3 en 4), sommen met een gat staan als `7 + … = 10`, de woorden zijn alleen klankzuiver.
- Per ronde 4/6/8 sommen (`FLN`); in ronde 3 komen twee sommen van de vorige plek bij. Een foute som komt terug (maximaal drie keer). Sterren: 90% in één keer goed is drie, 70% twee, anders één. Niemand loopt vast.
- Geen verdiepingsvragen in het spel. `truc`, `act`, `tip` en `more` staan alleen op het begeleidersblad (uitleg, beweegidee, weetje, napraatvragen).
- Finale: de getallen (veelvouden van één tafel, `TAFELS` per niveau) van klein naar groot.
- Klokkijken zit er bewust niet in (krijgt een eigen wandeling). Artwork compleet (23 nov 2026), lijst in `games/vlot/ARTWORK.md`.

## Operatie Kerstavond (kerst 2026)
- `/operatie-kerstavond.html` + `/en/operation-christmas-eve.html`, logica in `games/kerst/` (id `ka`, zaakcode KA…, opslag `ss_game_ka_*`, ouders `ss_ka_parent`). Opvolger van Operatie Pakjesavond: zelfde opzet, kerstverhaal. In de catalogus staat `access:"free"` (gratis, uitgelichte kaart op de hoofdpagina); `"pro"` maakt er een Feestpas-spel van.
- Verhaal: rendier Flits niest, de sneeuwsterren vallen uit de sneeuwbol van Elf Twinkel. Op elke plek (kamer in huis, plek op de verhaalkaart of plek in de buurt) ligt een ster achter een Elfenproef. Alle sterren terug, schudden, en de sneeuwbol laat de verstopplekken van de ouders zien (knop **Hoofdelf**, pincode; niets ingevuld = de kerstboom).
- Speelwijzen: `in` (door het huis, kaartjes), `stap` (binnen op de verhaalkaart, stappenteller), `bank` (tikken op de verhaalkaart), `map` (buiten met gps), `street` (buiten zonder kaart), `?oefen` (getekend Eindhoven). De verhaalkaart is een kerstdorp (`FP`, `LMK` in game.js).
- 19 proeven (`PUZ`, volgorde vast door `D.Z`): tel, vang, memory, dak, ritme, sorteer, verschil, code, rijm, boek, zoek, kijk, gym, schaduw, boom, ster, slee, koor, pop. Elke zaak heeft één `zoek` en minstens één van `boom`/`slee`. Niveaus Elfje (0) en Super-elf (1).
- Nieuw ten opzichte van Pakjesavond: openingsfilm (`cine`), hartjes en Flits die het scherm kaapt (`crew.js`), bonusstops (`bonus.js`), teamkleur en uitslagcode (`party.js`, eigen knop Teamkleur; `MMP.result`/`MMP.helper`), wie-tikt-er (`TURNS`), reeks zonder fout, weetje of beweging na elke ster, 3D-ster bij het pakken (`fx3d.js`, soort `flake`) en het 3D-winmoment.
- `games/kerst/kerst3d.js` (`KA3D`): de openingsfilm, de kerstboom, de sleevlucht en de sneeuwbol in 3D (three.js via `MW.FX.load`). Elk onderdeel heeft een plat alternatief in game.js (`cine2d`, `tree2d`, `flight2d`, `globe2d`) voor toestellen zonder WebGL en voor "minder beweging"; `window.KA_NO3D=true` zet 3D uit om dat te testen.
- Finale: `globeStage()` (vullen → schudden met `devicemotion`, of vegen en tikken → sneeuwstorm) → brief → `treasureSheet()` (foto van de ouders achter bevroren glas, vrij te wrijven) → winmoment → uitslag → diploma.
- Het kerstkoor gebruikt de microfoon alleen om het volume te meten (niets wordt opgenomen); zonder microfoon schuift de sneeuw op de tijd.
- Testhulp: `?debug` geeft `window.MM_DBG` (`go(id,niveau)` opent een proef, `accept()`, `finale()`, `tp()` zet het groepje op de volgende plek).
- Artwork compleet (10 dec 2026, door Kellie), tekeningen in code blijven als terugval; lijst in `games/kerst/ARTWORK.md`. Omslag `assets/cover-ka.webp`, deelplaatje `assets/og-ka.jpg`.

## Hoofdpagina: drie soorten spel (23 dec 2026)
- `shared/hub.js` tekent de spelkaarten in drie groepen: **Speurtochten**, **Teamspellen** en **Feestspellen aan tafel**. De groep komt uit `kind` in `shared/catalog.js`: `"walk"`, `"team"` (nieuw) of `"table"`. Een groep zonder spellen wordt niet getekend (Engels heeft nu geen teamspel: `"only":"nl"` bij Gezocht).
- Elke kaart heeft een vaste regel (`.gk`): "1 groep · 1 telefoon", "1 groep · 1 telefoon · iedereen een rol" (`"samen":true`: de speurtocht heeft samen spelen), "2 teams · 2 telefoons · begeleider per team" (teamspel) of "1 groep · 1 telefoon · aan tafel".
- `"vs":true` = de speurtocht kan ook als wedstrijd tussen twee teams (Feestopties, `shared/party.js`): op de kaart "🏁 ook als wedstrijd", en hij komt mee in de filterknop **👥 2 teams**.
- Een teamkaart heeft één knop en geen proefronde. Op de testsite staat Gezocht zo onder Teamspellen (lintje "Testversie"). **Live staat Gezocht niet in de catalogus** (besluit van Kellie, 23 dec 2026): daar is de groep Teamspellen leeg en wordt hij niet getekend; de filterknop 2 teams toont er de speurtochten met "ook als wedstrijd".
- Live sinds 23 dec 2026.

## Samen spelen (23 dec 2026; live sinds 23 dec 2026)
Het probleem: bij een speurtocht op één telefoon houdt één kind de telefoon vast en kijkt de rest mee. `shared/samen.js` (`MW.Samen`) laat de telefoon het werk verdelen.
Aangesloten: **De Grote Kraak** (de eerste, met eigen code), en via `MW.Samen.game` **Backstage, Glitch in de Buurt, Agent voor Eén Dag, Het Geheim van Pony Pluis en De Lichtjesdief**.
Niet aangesloten: Operatie Kerstavond (wijst zelf al aan wie er tikt, `D.TURNS`, en heeft eigen groepsmomenten), De Schat van Rosse Neel (eigen motor, niet de wandelmotor), de Educatie-wandelingen en de tafelspellen. Gezocht is het teamspel zelf en blijft zoals het is.

### In elk spel hetzelfde
- **Wie doen er mee?** Op het briefingscherm: 1 tot en met 6, verplicht, namen mogen erbij. Onderweg aan te passen in het menu.
- **Doorgeven.** Bij elke plek staat wie de telefoon krijgt en wie wat doet; vóór de puzzel "Geef de telefoon aan Noor" met een startknop. Per gedane plek schuift het een speler door.
- **De puzzels verdelen het werk** (`o.team` in `PUZ`): zie de tabel hieronder. `o.turn(j)` zet het kaartje "Aan de beurt: Sem" boven de puzzel; `o.turn(j, opschrift)` met een eigen opschrift ("Onthoud deze").
- **Opdrachten voor de hele groep** tussen de plekken door (teamopdrachten uit Gezocht in het jasje van het verhaal, `D.SAMEN`). De klok staat dan stil.
- **Alleen spelen** (1 speler) of een oude opgeslagen zaak: alles zoals voorheen.
- **Engels:** de rollen en de teamstand van de puzzels wel, de opdrachten voor de hele groep nog niet (`SAMEN:null`).

### Per spel
| Spel | Met z'n allen tegelijk | Ieder iets eigens | Eén speler weet iets | Om de beurt | Opdrachten voor de groep (na … plekken) | Beloning |
|---|---|---|---|---|---|---|
| De Grote Kraak | vingerafdrukken | verkenning (ieder een kant), alarmcode (eigen lampje), laser (ieder een straal) | vermomming, kluisslot, de juiste sleutel | plattegrond, stroom eraf, foto-agent, uitkijkpost | Opa Kluis: 9 soorten (2, 5, 7) | reputatie + goud, badge Echte bende |
| Backstage | glitter | ritme (eigen baan), choreo en lichtshow (eigen stap) | merch (bestelling), bestelling (aanwijzingen), mengtafel (getallen) | handtekening, verschillen, kabels, memory | Max: deel, toon, sleutels, scanner, combi (2, 5, 7) | fans + sterren, badge Echte crew |
| Glitch in de Buurt | bug-jacht | ritme (eigen baan), geheugenbrug (eigen tegel) | shop (het bedrag) | platformer (per gat), geheimschrift (per letter), pixels, hack, memory | Bit: deel, toon, sleutels, scanner, paneel, zeker, combi (2, 5, 7) | XP + munten, badge Co-op |
| Agent voor Eén Dag | vingerafdruk | portofoon (eigen kleur), sirene (eigen lamp), zoek de getuige (eigen vak), bewijszakken (eigen zak), codeslot (eigen raampje), kaartlezen (eigen stukje) | compositietekening (iedere getuige één stukje) | verrekijker, verhoor, achtervolging (het stuur gaat rond) | Chef Bos: tijdslot, toonslot, laserveld, scanner, buiten de camera; Rechercheur ook de code in stukken (1, 4, 6; niet op de fotomomenten) | teamster ⭐ |
| Pony Pluis | hoefspoor, roskam | appels (eigen vak, samen optellen), halster (eigen kleur), glimmertjes (eigen glimmertje) | verrekijker (de uitkijk doet het dier na) | Kato aaien, wie zegt dat, springparcours, memory, manen vlechten, de wei door | Fenna: zadelkist, liedje van het slot, schrikdraad, vingerslot, buiten Kraai Karel op de uitkijk; Ruiter ook de code in stukken (2, 5, 7) | wortel voor Pluis 🥕 |
| De Lichtjesdief | veegruit | lantaarns (makkelijk: eigen lantaarns), ogen in het donker (eigen dingen), lichtjes tellen (makkelijk: eigen vak), kleurcode (eigen kleur) | – | dief vangen, zaklamp, schuifpuzzel, wiens schaduw, memory, en de pittige lantaarns en lichtjes; foto's: wie de foto maakt | de Lichtjesdief: kistje met sleutels, muziekslot, lichtstralen, vingerslot, buiten de lantaarn die kijkt; Pittig ook de code in stukken (2, 5, 7) | extra lichtje ✨ |

### Een speurtocht aansluiten (`MW.Samen.game`)
- `shared/samen.js?v=…` laden na `party.js`, vóór `game.js`. In game.js één blok (zie "samen spelen" bovenin `games/backstage/game.js`, `games/agent/game.js`): `var SK=MW.Samen.game({lang, G, save, done, total, rol, pzT, words, sheet, close, say, voice, quiet, loud, story, at, level, move, who, teamName, bubble, reward})`.
- De haken: `SK.fix(g)` bij een opgeslagen zaak · `SK.use()` bij verder spelen · `SK.brief(vak, startknop)` op het briefingscherm · `SK.start()` in de startknop · `SK.warm()` bij het betreden van de kaart · in de functie die een plek opent `var S=SK.stop(soort)` (rollen `S.html`, uitleg `S.txt`, de groep `S.TM`) en `SK.gate(vak, TM, start)` · na een plek `SK.next(n, laatste)` en `SK.due(n, laatste)` / `SK.run(n, j, verder)` · `SK.menuBtn()` / `SK.menu()` · `SK.busy()` / `SK.back()` voor de terugknop en voor alles wat tussendoor in beeld wil komen.
- `rol` en `pzT` zijn een lijst per soort, of een functie (soort → tekst) als het niveau de puzzel verandert: Agent, Pony en Lichtjesdief gebruiken `{j: makkelijk, h: pittig}` in de data.
- Ieder een eigen vak, baan, zak of raampje: `SK.own(TM, K)` (wie welk van de K vakken heeft; meer spelers dan vakken = twee delen een vak) en `SK.zones(TM, K)` (de rij met de rondjes, even breed als de puzzel).
- Een geheim voor één speler: `MW.Samen.secret(vak, {who, html, onShow, then})`, daarna `MW.Samen.gate`; het vakje "Alleen Sem weet…" met de knop om nog eens te kijken is `SK.known(wie, tekst)` (knop `#smnPeek`). Zo'n puzzel staat in `OWNGATE`: hij regelt het doorgeven zelf.
- **Het verhaal** van de opdrachten voor de groep staat in `D.SAMEN` (data-nl.js): `eb`, `words` (de woorden van Gezocht in het jasje van het verhaal; ook hele zinnen en woordgroepen, de langste eerst; een sleutel met een kleine letter kijkt niet naar hoofdletters en neemt de hoofdletter van de vondst over), `pools` (per niveau en per moment een lijstje), `k` (per soort titel en wat de verteller zegt), `react`. **Let op:** de scanner kan pas vanaf drie spelers en sluipen alleen buiten; zorg dat elk niveau minstens drie soorten heeft die altijd kunnen, anders blijft er een moment leeg (per spel nagelopen voor 2 tot en met 6 spelers, binnen en buiten).
- **De stijl** van het venster: `MW.Samen.skin({css:"shared/samen-skin.css?v=1", fonts, art, wonImg, bg, theme:{"--bg":…, "--gold":…, "--btn1":…, "--f-type":…}})`. De variabelen staan bovenin `shared/samen-skin.css`. Het stoplicht van de sluipopdracht gebruikt `--ok` (lopen) en `--red` (stilstaan); noemt het verhaal de kleur anders, zet dan "roze":"rood" in `words`.
- **De stijl in het spel zelf** (rollen, doorgeven, kaartje, geheim): blok "samen spelen" onderaan `game.css`. De laag zet zijn eigen stijl later in de pagina; schrijf de regels daarom met `#sheetBody` ervoor (zie Agent, Pony, Lichtjesdief), anders wint de standaardstijl.
- Testhaken met `?debug`: `XX_TEST.G()`, `XX_TEST.task(i)` (plek i openen), `XX_DBG` (de lopende puzzel: `.done()`, `.peek…`), en in het venster `SMN_DBG.solve()`.
- Stemstudio (alleen op de testrepo): `_tools/stemscript.js` heeft per spel een regel `skipPaths` (rolteksten en losse knoppen zijn geen spraak). De lijsten van Agent, Pony en Lichtjesdief zijn ooit met de hand samengesteld en zijn nu niet opnieuw gemaakt (er zijn nog geen opnames); de nieuwe teksten gaan daar via de browserstem.

### De Grote Kraak (de eerste, met eigen code)
- **Wie doen er mee?** Op het briefingscherm kiest de groep 1 tot en met 6 (`MW.Samen.picker`; verplicht: tot die keuze zegt de startknop "Eerst: met hoeveel zijn jullie?"). De kinderen tellen af; elk nummer heeft een vaste kleur. **Namen mogen erbij**: dan staat er overal "Noor" in plaats van "Speler 1" (rollen, doorgeven, in de opdrachten voor de hele bende, en vooraf ingevuld op het certificaat). Onthouden op de telefoon in `ss_mm_kids` en `ss_mm_names`, per zaak in `G.kids` en `G.names`. Meer dan zes: tweetallen met één nummer. Onderweg aan te passen via het menu.
- **Iedereen een rol.** Bij elke stop staat wie de telefoon krijgt en wie wat doet (`MW.Samen.roles`; teksten per puzzel in `T.rol`: `[wie de telefoon heeft, de tweede, de rest]`, of `{a, all}` als iedereen hetzelfde doet). Wie er aan de beurt is hangt af van het aantal gedane stops, dus ook bij een eigen volgorde op de kaart komt iedereen om de beurt. Vóór de puzzel begint staat er "Geef de telefoon aan Noor" met een startknop (`MW.Samen.gate`); de tijd van de stop telt vanaf die knop. Na een stop staat er wie de telefoon hierna krijgt.
- **De bendestand van de puzzels.** Speelt er een bende, dan verdeelt de puzzel zelf het werk (`o.team` in game.js; de uitleg komt dan uit `T.pzT`):
  - Verkenning: twee tellers, ieder een kant, en twee vragen (links, rechts). De kleur van de teller staat langs de eigen kant van het beeld.
  - Vermomming: de beschrijving van Bas krijgt alleen de tweede speler te lezen (`MW.Samen.secret`), daarna gaat de telefoon naar de speler die de vermomming samenstelt. Nog een keer kijken kan, weer alleen door die speler.
  - Kluisslot: de een draait, de knop Vast is voor de tweede speler.
  - De juiste sleutel: slot en sleutels zijn nooit tegelijk in beeld. Wie de knop "sleutelgat" vasthoudt ziet het slot; dan zijn de sleutels weg.
  - Alarmcode: elk lampje is van één speler en heeft zijn kleur, nummer en naam.
  - Plattegrond, Stroom eraf: om de beurt één stap of één tegel. Foto-agent, Uitkijkpost: elke ronde tikt een ander. Een kaartje boven de puzzel zegt wie er aan de beurt is (`o.turn`).
  - Laser-doolhof: een estafette, ieder één straal. Bij elke straal hangt het nummer (en de kleur) van wie hem neemt. Voorbij een straal blijft de sluiper op een veilige plek staan tot de volgende speler hem oppakt (de vinger van de vorige doet dan niets meer); wie een straal raakt, gaat terug naar die plek en niet naar de start. Er zijn minstens zoveel stralen als spelers, ze lopen wat vlakker (ze kruisen elkaar niet), en de sluiper springt niet naar de vinger maar houdt zijn afstand.
  - Vingerafdrukken: meer afdrukken, en elke vinger veegt mee. Stille tocht: iedereen is stil.
  - Speel je alleen, dan is elke puzzel precies zoals voorheen.
- **Opdrachten voor de hele bende.** Na 2, 5 en 7 gedane stops (kort: 2 en 4; lang: 2, 6 en 9; `SAMEN_AT` in game.js) komt er een teamopdracht uit Gezocht, in het jasje van het verhaal (`D.SAMEN` in data-nl.js: titel en wat Opa Kluis zegt per soort, de woordenlijst crew → bende en Lynx → Opa Kluis, en per moment een lijstje om uit te kiezen). Welke het wordt ligt vast per zaak en groepsgrootte (`MW.Samen.deal`). Sluipen (De bewakingscamera) alleen buiten: met kaart of zonder kaart. Zit de Alarmcode in de zaak, dan valt Het toonslot af (dat is hetzelfde idee).
- De opdracht draait in **`samen.html`**, in een iframe over het spel heen (`MW.Samen.task`), zodat het spel geen code of stijl van Gezocht hoeft te laden. Het spel geeft zijn eigen stijl mee met `MW.Samen.skin({css, fonts, art, wonImg, bg})`: voor De Grote Kraak is dat `games/kraak/samen.css` (kleuren, lettertypen, ronde gouden knoppen), het beeld van het museum bovenin en Opa Kluis bij "gelukt". Het venster wordt vast opgehaald zodra de bende op pad gaat (`MW.Samen.warm`). Komt het niet binnen (geen bereik), dan gaat het spel na negen tellen gewoon door.
- De titel van het venster past altijd: is een woord breder dan het scherm (klein scherm, of het lettertype van het spel is niet geladen), dan wordt de letter kleiner in plaats van dat het woord breekt (`fitTitle` in samen.html). Spullen die alleen helpen (pen en papier) staan er als "Handig", niet als "Nodig".
- Een **bonusstop** (`shared/bonus.js`) opent niet over een opdracht voor de hele bende heen; hij komt daarna (`MW.Samen.busy()`).
- **De klok staat stil** tijdens zo'n opdracht (`G.t0` schuift op), zodat de teamstand eerlijk blijft. Gelukt = 120 reputatie en 20 goud; alle opdrachten gelukt = de badge "Echte bende". Overslaan kan (knop Stop), zonder beloning. Een opdracht die begonnen is komt niet terug, ook niet na opnieuw laden (`G.sm`).
- **Alleen spelen** (1 speler) of een oude opgeslagen zaak zonder aantal: geen rollen, geen doorgeven, geen opdrachten. Alles werkt dan zoals voorheen.
- **Engels:** de rollen, de namen en de bendestand van de puzzels wel; de opdrachten voor de hele bende nog niet (`SAMEN:null` in data-en.js; de teksten van `puz.js` zijn alleen Nederlands, `MW.Samen.ready()` regelt dit).
- **Let op bij wijzigingen aan Gezocht:** de speurtochten draaien op een momentopname (`shared/samen-puz.js`, `shared/samen-puz.css`), niet op de bestanden van Gezocht zelf. Verandert Gezocht, dan verandert hier niets. Een opdracht opnieuw overnemen: beide bestanden opnieuw kopiëren (kopregel laten staan), het versienummer in `samen.html` ophogen en de woordenlijsten (`SAMEN.words`) van de spellen nalopen, want die vervangen hele zinnen uit de opdrachten. Verandert `samen.html` zelf, hoog dan `VER` in `shared/samen.js` op (en `samen.js?v=…` in de pagina's); verandert `games/kraak/samen.css`, hoog dan het nummer in de aanroep van `SMN.skin` in game.js op. Het beeld bovenin het venster komt van het spel (`art` in `MW.Samen.skin`); de opdrachtbeelden van Gezocht gaan niet mee.
- Los bekijken: `samen.html#k=deel&n=4&seed=7` (soorten: deel, toon, sleutels, scanner, paneel, zeker, lucht, combi, bewaker; `t=` geeft een eigen titel), en in de stijl van De Grote Kraak: `samen.html?css=games/kraak/samen.css#k=deel&n=4&seed=7`.
- De Grote Kraak doet dit alles nog met eigen code in `games/kraak/game.js` (`MW.Samen.picker`, `roles`, `gate`, `task` rechtstreeks) en een eigen `games/kraak/samen.css`; de andere spellen gebruiken `MW.Samen.game` en `shared/samen-skin.css`.
- Stemstudio (alleen op de testrepo): de rolteksten en knoppen zijn losse stukjes en blijven browserstem (regel `kraak.skipPaths` in `_tools/stemscript.js`); de uitleg van de bendestand (`T.pzT`) en wat Opa Kluis bij een opdracht zegt staan wel in de zinnenlijst.
