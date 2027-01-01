# Still Online (`so`)

Mysteriewandeling voor gamers en anime-/webtoonliefhebbers (1 jan 2027). Alleen NL, alleen op de testsite. Gemaakt uit `games/hond/`.

Verhaal: drie jaar geleden ging het (verzonnen) online spel Lanternfall uit. In de laatste nacht verdween de Eerste Lantaarn uit de kluis van het gilde De Zes Lantaarns. Gildeleider Mirae stuurt de speler haar logbestand: tien momenten van 01:30 tot 03:00. Oplossing: Sol en Nix waren dezelfde speler; die verkocht de Lantaarn voor echt geld aan bazaar_77. Mirae zweeg om de laatste avond heel te laten en meldt zich nu omdat een fan-server de kluis terugzet van vóór de diefstal.

- Shell: `nl/still-online.html` (noindex). Geen Engelse versie; `D.ALT` is `null` en de taalknop staat niet op de pagina.
- `data-nl.js`: alle tekst. `ST` = de tien momenten (panelen van de strip, logbestand, bericht aan een oud-gildelid met twee vragen, denkvraag, logboekregel). `SUS` = de zes lantaarns met kleur en attribuut. `SIGNS` = de twaalf woorden, `EPI` = het laatste hoofdstuk.
- `game.js`: verloop op de wandelmotor. Per moment: strip → logbestand → bericht → denkvraag → logboek.
- Samen lopen: één telefoon, 1 tot 5 spelers (keuze in de proloog, `G.party`). Elke plek is van één lantaarn (`voice`); de speler met die lantaarn leest voor. Er is geen koppeling tussen telefoons en geen koppeling met Discord of een andere dienst.
- Verkleden: elke lantaarn heeft een kleur en één attribuut. Aan het eind maakt de pagina een personagekaart (canvas, 1080×1350) met eventueel een eigen foto. De foto verlaat het toestel niet.
- De twaalf lantaarns: wie uitloopt krijgt één van de twaalf woorden (liefst een die het toestel nog niet heeft). Op het startscherm, knop "Lantaarns", vul je woorden van andere groepen in; met alle twaalf opent `EPI`. Alles staat in `localStorage` (`ss_so_signs`), er is geen server. De woorden staan leesbaar in `data-nl.js`.
- Standen: Buiten (gps), Binnen (stappen), Op de bank (tikken), proefronde (eerste twee momenten). Afstand: Compact (R 300) of Ruim (R 450). Negen plekken uit de buurt, moment 10 ligt bij het startpunt.
- Beelden: zie `ARTWORK.md`. Zonder beelden tekent de pagina gekleurde vlakken.
- Test: `SO.goto()` zet je op het volgende moment, `SO.skip()` slaat een keuze over; in het menu "Test: spring naar het moment". Met `?live` gedraagt de testsite zich als live.
- Opslag: `ss_game_so_nl`, `ss_ways_so_nl`, `ss_so_where`, `ss_so_r`, `ss_so_signs`.
- Toegang: catalogus-id `so`, `access:"trial"`. Op de testsite staat alles open. Voor live zijn nog nodig: een ticketcode in `codes.json`, de Ko-fi-link in `CFG.team.url.so` (`shared/platform.js`), een kaart op de wandelingenpagina en het weghalen van `noindex`. De Engelse gegevens in de catalogus wijzen voorlopig naar de NL-pagina.
