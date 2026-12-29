# De hond kwam alleen thuis (`hw`)

Mysteriewandeling met veel punten en weinig puzzels (29 dec 2026). NL en EN (The Dog Came Home Alone), alleen op test, werktitel.

- Shells: `nl/de-hond-kwam-alleen-thuis.html` en `the-dog-came-home-alone.html` (noindex). De taalknop wisselt via `D.ALT` (het spel staat niet in de catalogus, dus niet via `MW.switchLang`). Niet in `shared/catalog.js` en niet op de wandelingenpagina.
- `data-nl.js` / `data-en.js`: alle tekst, zelfde sleutels. In het Engels blijft de setting Nederlands (namen, nr. 17); alleen de hond heet daar Woof. `ART` = tekst die op een beeld staat. `ST` = de veertien stops in vaste volgorde (log, scène, aanwijzing, getuige met twee vragen, denkvraag, prikbordregel, notities per persoon).
- `game.js`: verloop op de wandelmotor (`shared/walk.js`, `move.js`, `steps.js`). Per stop bladzijden: stop → aanwijzing → getuige → denkvraag → prikbord.
- `game.css`: basis uit `games/spellenmaker/game.css`, eigen kleuren en onderdelen onderaan.
- Standen: Buiten (gps), Binnen (stappen: sensor of vast tempo, de workout), Op de bank (tikken), proefronde (eerste drie stops).
- Afstand: Compact (R 300, ± 2 km) of Ruim (R 450, ± 3 km). Dertien plekken uit de buurt (minstens 90 m uit elkaar), stop 14 "Thuis" ligt bij het startpunt.
- Beelden in `img/` (zie `ARTWORK.md`). Lijst, handtekeningen en het blaadje tekent de pagina zelf (`art()` in game.js).
- Test: `HW.goto()` zet je op de volgende stop, `HW.skip()` slaat een keuze over; in het menu "Test: spring naar de stop". Met `?live` gedraagt de testsite zich als live (ticket-slot; er is nog geen code of Ko-fi-product voor `hw`).
- Opslag: `ss_game_hw_<taal>`, `ss_ways_hw_<taal>`, `ss_hw_where`, `ss_hw_r`.
