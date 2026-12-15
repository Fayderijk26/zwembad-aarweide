# Zwembad Aarweide

Nieuwe website voor openluchtzwembad Aarweide in Nieuwveen.

Gebouwd met Next.js (App Router), TypeScript en Tailwind CSS v4. Statische site, geen server nodig.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # statische export naar out/
npm run typecheck
```

## Waar staat wat
- `content/site.ts`: teksten, tijden, prijzen, activiteiten, huisregels, stichting. Nieuwsberichten: één Markdown-bestand per bericht in `content/nieuws/`. `content/sponsoren.ts`: sponsoren. Voor een nieuw seizoen hoeven vooral deze bestanden bijgewerkt te worden.
- `app/`: één map per pagina; `app/nieuws/[slug]` maakt een pagina per bericht.
- `components/`: menu, hero, footer en gedeelde bouwstenen (`ui.tsx`).
- `lib/opening.ts`: live open/dicht-status in Amsterdamse tijd.
- `app/globals.css`: kleurtokens, Tailwind-thema, hero en afdrukstijl.
- `public/admin/` en `.pages.yml`: beheerscherm voor nieuws. Uitleg voor medewerkers in `BEHEER.md`.
- `index.html`: de eerste, losse versie. Blijft als referentie.

## Online zetten (nog niet aan)
`.github/workflows/site.yml` bouwt de site bij elke wijziging op `main`. Publiceren naar GitHub Pages:
1. Settings > Pages > Source: **GitHub Actions**.
2. Settings > Secrets and variables > Actions > Variables: `PUBLISH_PAGES` = `true`.
Daarna staat elke wijziging, ook een nieuwsbericht uit het beheerscherm, na een à twee minuten online.

Inhoud en tarieven komen van https://www.zwembadaarweide.nl/ (seizoen 2026) en moeten voor 2027 worden bijgewerkt. Zie `CLAUDE.md`.
