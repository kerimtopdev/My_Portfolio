# Kerim Yalchin — Portfolio

Personal portfolio based on GitFolio (Next.js, React, Tailwind CSS). Original template copyright GitHub, Inc.; see LICENSE.

## Run locally on Windows

Install Node.js 22 LTS (or a supported Node.js version >= 20.9). Open PowerShell in this folder and run:

```powershell
npm ci
npm run dev
```

Open http://localhost:3000 in a browser.

## Edit the content

- `app/profile.ts`: summary, roles, work examples, skills and optional verified contact links.
- `app/page.tsx`: page layout and hero.
- `app/globals.css`: global styles.
- `public/Kerim_Yalchin_Resume.txt`: downloadable resume, based on the supplied text.

The source resume did not supply dates, the first employer's name, a portrait or contact links. Those are intentionally omitted. Set the contact fields in `app/profile.ts` to display a contact section. The KY monogram is used instead of the template portrait. Work cards describe experience areas, not independent public repositories.

## Production build

```powershell
npm run build
```

The static website is generated in `out/`. Serve that directory using a static web server. The included GitHub Pages workflow sets the base path using the Pages configuration. For manual deployment to a subdirectory, set `$env:NEXT_PUBLIC_BASE_PATH = '/your-repository'` before building. Leave it unset for a root-domain deployment.

## UI refresh

The portfolio uses a responsive, mint-accented dark design, a conceptual SVG backend architecture diagram, career metric panels, engineering work cards and an experience timeline. Navigation and downloads remain compatible with the static GitHub Pages export. No new dependencies are required. The diagram is illustrative, not a claim about a particular employer's infrastructure.
