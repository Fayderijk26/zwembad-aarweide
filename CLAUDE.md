# Zwembad Aarweide: projectcontext

Doel: een nieuwe, hoogwaardige en rustig mooie website voor openluchtzwembad Aarweide (Schilkerweg 21, Nieuwveen) ter vervanging van https://www.zwembadaarweide.nl/. Taal van de site: Nederlands. Doelgroep: gezinnen, zwemmers en inwoners van Nieuwveen en omgeving.

## Huidige staat
- Inhoud staat in `content/`: `site.ts` (feiten, prijzen, tijden, huisregels), `sponsoren.ts`, en nieuws als losse Markdown-bestanden in `content/nieuws/*.md` (frontmatter: title, date, tag, summary, image, imageAlt, links). `lib/news.ts` leest die tijdens het bouwen.
- Medewerkers schrijven nieuws via een beheerscherm: Sveltia CMS op `/admin/` (`public/admin/config.yml`) of Pages CMS (`.pages.yml`). Beide schrijven dezelfde bestanden. Handleiding voor medewerkers: `BEHEER.md`. Houd velden in beide configs gelijk met `lib/news.ts`.
- `.github/workflows/site.yml` bouwt bij elke push naar main en publiceert naar GitHub Pages zodra de repo-variabele `PUBLISH_PAGES` op `true` staat.
- `index.html` is de oude losse versie, alleen nog als referentie.
- De hero (`components/Hero.tsx`) legt WebGL-water over `public/images/hero.webp`, binnen het masker `public/images/hero-water-mask.png`. Eronder een wit infobord met status van vandaag, prijs en watertemperatuur. De scroll-waterlijn is in december 2026 geschrapt.
- Losse pagina's onder `app/` (bezoek, activiteiten, nieuws met een pagina per bericht, foto's, over ons, contact, privacy). Gedeelde bouwstenen (paginakop met golfrand, `Block`, `NextSteps`) in `components/ui.tsx`.
- Statische export (`output: "export"`), zodat de site op GitHub Pages kan. Bouw met `GITHUB_PAGES=true` voor het pad `/zwembad-aarweide`. Links naar bestanden in `public/` lopen via `asset()` uit `components/ui.tsx`, anders missen ze dat pad.
- De site staat nog NIET online. Pages niet aanzetten en niet publiceren zonder akkoord van de eigenaar.

## Hero
- Echte foto van het zwembad, met rustig bewegend water en een plons bij een klik. Geen getekende scène, geen mensen, geen grapjes.
- Respecteer `prefers-reduced-motion`: dan een stilstaande foto.

## Foto's
- De oude miniaturen van de vorige site (100 px en 450 px, met watermerk) zijn verwijderd uit de repository en mogen niet meer worden gebruikt. Gebruik alleen foto's die de eigenaar daarna toevoegt in `public/images/`.
- Foto's komen van de oude site en zijn mogelijk klein. Een schermvullende hero heeft minimaal ~1920 px breed nodig. Controleer de afmetingen en kies de scherpste foto voor de hero.
- Verbeteren mag: bijsnijden, kleurcorrectie, lichte scherpte, ruisreductie, eventueel een AI-upscaler (dat voegt geen echte details toe, dus niet overdrijven). Combineren tot één beeld (panorama of compositie) alleen als de foto's overlappen of dezelfde hoek hebben. Geen mensen of dingen erbij verzinnen.
- Beste oplossing op termijn: nieuwe foto's of drone-opnames bij zonnig weer als het zwembad open is.
- Houd bestanden onder een paar MB. Gebruik `next/image` voor WebP en responsieve groottes. Geen video's in git.

## Gewenste volgende stappen
1. Tarieven, data en activiteiten staan op seizoen 2026 en moeten voor 2027 worden bijgewerkt. Zie `TODO` hieronder.
2. ~~Inhoud van de oude site overnemen.~~ Gedaan; links naar pdf's en formulieren wijzen nog naar zwembadaarweide.nl.
3. Toegankelijkheid (contrast, toetsenbord, `prefers-reduced-motion`) en snelheid (Lighthouse) controleren. Een Awwwards-niveau uitvoering is het streven.

## Ontwerprichting ("badbord", december 2026)
- De eigenaar vond de vorige versie te AI-achtig. Nu: helder als de bebording van een zwembad. Duidelijk en informatief gaat voor sfeer.
- Kleuren: tegelblauw `#0a63a8` (links, verplicht-bordjes), baanlijnblauw `#12305a` (koppen, balken, footer), geel `#ffc928` (alleen de kaartjesknop en accenten), rood `#c8282e` (verbodsbordjes), groen `#13804a` (open). Witte achtergrond, licht tegelraster (`tiles`) voor paginakoppen.
- Lettertypen: Archivo (koppen, iets smal, extra vet) en Atkinson Hyperlegible Next (tekst, goed leesbaar voor iedereen).
- Vormen: rechte hoeken (4 px), dikke donkerblauwe lijnen onder koppen, baanlijn-T in het logo. Geen verlopen, gloed, pillen, scroll-animaties of uppercase-labels.
- Huisregels: bordjes zoals op het terrein (blauw rond = zo hoort het, rood met streep = mag niet, `components/RuleSign.tsx`), tabel "welk bad met/zonder diploma", daarna het volledige reglement genummerd (1.1, 1.2...) en afdrukbaar.

## TODO voor de eigenaar
- Prijzen, openingstijden en activiteiten voor 2027 aanleveren.
- Betere foto's aanleveren als de bestaande te klein zijn.
- Betekenis van het sterretje bij "Zondag*" en "Feestdagen*" op de oude openingstijdenpagina bevestigen.
- Bestuursrollen bevestigen: de oude stichtingspagina is onduidelijk over wie voorzitter is (Jan Otto of Anton Captein a.i.).
- Pdf's (privacy, vacatures, sponsorformulier, zwembandjes) aanleveren als ze op de nieuwe site zelf moeten staan.

## Werkafspraken
- Kleine commits met duidelijke Nederlandse of Engelse berichten.
- Draai de dev-server en bekijk de pagina op desktop en mobiel voordat je iets als klaar meldt.
