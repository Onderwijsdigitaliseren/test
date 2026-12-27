# Artwork – Gezocht: de florijnenroof (games/gezocht/img)

Stand 23 december 2026: **compleet geleverd door Kellie** (47 beelden in vier zips) en ingebouwd.
44 beelden staan in `img/`, de tegel en het deelplaatje in `assets/`. Het productplaatje voor Ko-fi (`kofi-gz.jpg`) staat niet in de repo.

Alles is extra: laadt een beeld niet, dan blijft de getekende versie staan. Het spel wacht nergens op een plaatje.

Stijl: filmisch en stoer, voor jeugd van 10 tot 14. Half realistisch getekend, altijd nacht, met nevel en lichtbundels.
Kleuren van het spel: nachtblauw, goud (de buit), mintgroen (crew), hemelsblauw (recherche), roze (alarm). Geen zwart, geen tekst in de beelden.
Vaste regel bij elke prompt: "Cinematic digital illustration, modern graphic-novel style, semi-realistic, dramatic night lighting with haze
and light beams, deep indigo-blue night, glowing accents in gold, mint green, sky blue and hot pink, tough and adventurous, made for ages
10 to 14, no readable text, letters or numbers, no logos, no weapons, no pure black (shadows stay deep navy)."

De beelden zijn bij het inbouwen verkleind (alles WebP). De maat hieronder is de maat in de repo; aangeleverd werd groter.

## Het spel zelf
| Bestand | Maat | Waar |
|---|---|---|
| hero.webp | 1080×1080 | Startscherm, achter de titel. Het beeld zit in de bovenste helft, de onderste helft is donker: daar staat de titel. |
| lynx.webp | 400×400 | Portret van Lynx: in de ringen op het belscherm van de crew, klein bij meldingen en in Berichten. Uitsnede van het aangeleverde portret (600×600), dichter op het gezicht. |
| brandt.webp | 400×400 | Portret van inspecteur Brandt: zelfde plekken, voor de recherche. Ook een uitsnede. |
| ronde-crew.webp | 900×1350 | Titelkaart "Jullie zijn de crew": bovenin tussen de filmbalken, de tekst op de mist eronder. |
| ronde-recherche.webp | 900×1350 | Titelkaart "Jullie zijn de recherche". |
| gepakt.webp | 1040×585 | Boven "Getikt?" en "Aangehouden". |
| buit.webp | 1040×585 | Eindscherm, boven de code van de kist. |
| florijn.webp | 256×256, doorzichtig | De munt bij de score (bovenbalk, tussenstand, eindstand), in de stempel "Kluis open" en in de confetti. Het teken ƒ blijft in de tekst staan voor wie geen plaatje krijgt. Sinds 27 dec ook op de kaart: elke kluis is een florijn. |
| embleem-crew.webp | 320×320, doorzichtig | Lobby (bij het team dat als crew begint), titelkaart op hoge schermen, kop van het dossier. |
| embleem-recherche.webp | 320×320, doorzichtig | Zelfde plekken, en in de stempel "Spoor bevestigd". |

Sinds 27 dec staan de twee emblemen ook op de kaart: het eigen team en het andere team zijn een rondje met het embleem van hun rol (lynx = crew, schild = recherche).

## Eén beeld per opdracht (34×, 960×540)
`op-<soort>.webp`, de soort in kleine letters zoals in `puz.js` (`fotoR` is `op-fotor.webp`).
Crew: kluis, draad, laser, paneel, sleutels, scanner, deel, morse, drop, koerier, limbo, foto, combi, zeker, lucht, toon, bewaker, plaat.
Recherche: vinger, kenteken, camera, signalement, alibi, peiling, zoeking, geheim, kleur, fotor, compo, tijdlijn, geld, route, observ, porto.

Hoe het beeld in een opdracht komt (`GZPuz.banner` in `puz.js`, gebruikt door het spel en door `gezocht-opdrachten.html`):
- Begint de opdracht met uitleg en een startknop, dan staat het beeld als strook boven de uitleg. Bij de volgende stap schuift de strook weg.
  Past de uitleg met strook niet op het scherm, dan wordt de strook lager.
- Begint de opdracht meteen (`now:1` in `LIST`: laser, sleutels, scanner, limbo, combi, toon, geheim), of is het scherm te klein voor een strook,
  dan komt het beeld een paar tellen over de bovenkant en vervaagt het. Zo verschuift er niets onder een vinger.
- Op de controlepagina staat het beeld ook klein achter "Speel".

Het spel haalt de beelden van een ronde op de achtergrond vast op (één tegelijk), zodat ze er buiten op mobiel internet al zijn.
Met databesparing aan op de telefoon gebeurt dat niet; dan komt een beeld pas als het nodig is.

## Voor de site
| Bestand | Maat | Waar |
|---|---|---|
| assets/cover-gz.webp | 600×600 | Tegel op de hoofdpagina. Nog niet gebruikt: het spel staat niet in de catalogus. |
| assets/og-gz.jpg | 1200×630 | Deelplaatje (`og:image` in `gezocht.html`). **Wijst nu naar de testsite**, zodat de uitnodiging in WhatsApp een plaatje heeft. Bij live zetten: het adres naar www.minimystery.nl en `og:url` erbij. |

## Blijft getekend
De kaart met de spelden, de puzzels zelf (sloten, draden, lasers, doolhof, gezichten, vingerafdrukken: die moeten gelijk blijven aan het
geprinte dossier), de pictogrammen, de stempels en het dossier.

## Een beeld vervangen
Zelfde bestandsnaam en zelfde maat in `img/` zetten; aan de code hoeft niets te veranderen. Een telefoon die het oude beeld nog bewaart,
toont het nieuwe meestal binnen een minuut of tien. `BUILD` in `game.js` hoeft niet omhoog: de spelregels veranderen niet.
