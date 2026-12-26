# Doraking Portfolio

A focused personal developer and research portfolio for Doraking / [@dorakingx](https://github.com/dorakingx).

This project is intended for the GitHub Pages user-site repository:

```text
dorakingx.github.io
```

Because this is a GitHub Pages user site, the published URL is:

```text
https://dorakingx.github.io/
```

The site is built with Next.js, TypeScript, Tailwind CSS, and static export. A Cloudflare Worker delivers contact form messages by email.

## Language Support

English and Japanese share the same URL, https://doraking.xyz/. The header switcher changes the language in place and keeps the current section. The site remembers the selection in `localStorage` under `portfolio-language`. On a first visit it uses Japanese for a Japanese browser locale and English otherwise.

Existing links to `/en/` and `/ja/` select that language and update the address to `/`, preserving the query string and section fragment.

The business information and privacy pages keep one address per language, such as `/en/privacy/` and `/ja/privacy/`. There the switcher opens the same page in the other language.

To clear the saved preference and trigger browser-language detection again:

```js
localStorage.removeItem("portfolio-language")
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The dev server serves:

- `http://localhost:3000/` — bilingual portfolio
- `http://localhost:3000/en/` — English portfolio
- `http://localhost:3000/ja/` — Japanese portfolio
- `http://localhost:3000/ja/business/` and `/ja/privacy/`, and the same under `/en/` — business information and privacy policy

## Production Build

```bash
npm run build
```

The static export is written to `out/`. The following files are generated:

- `out/index.html` — bilingual portfolio
- `out/en/index.html` — English portfolio
- `out/ja/index.html` — Japanese portfolio
- `out/{en,ja}/business/index.html` and `out/{en,ja}/privacy/index.html` — business information and privacy policy

## GitHub Pages Setup

1. Create a GitHub repository named `dorakingx.github.io`.
2. Push this project to that repository.
3. Go to Settings > Pages.
4. Set Source to GitHub Actions.
5. Push to `main` to deploy.

The included workflow builds the static Next.js export and deploys `out/` to GitHub Pages.

## Repository Name

Use `dorakingx.github.io` for this portfolio website. Do not use a repository simply named `dorakingx` for the website; that repository is better suited for the GitHub profile README.

## Updating Projects

Selected Projects uses an explicit allowlist. It never discovers or displays every public repository automatically.

The repository allowlist lives in:

```text
data/selected-repositories.ts
```

Selected Projects are displayed by repository update date, newest first, from
left to right and then top to bottom. The
array only controls the allowlist. The current selection is:

- `q11-emergency`
- `novelpilot`
- `qisquiz`
- `musiq`
- `AlphaQuoridor`
- `QSimCity`

Human-authored portfolio content lives in:

```text
data/project-curation.ts
```

This file preserves:

- English and Japanese descriptions
- project types (`Library`, `App`, or `Agent`)
- custom display names and tags
- custom icons/favicons
- optional live website URL overrides

GitHub API metadata is generated into:

```text
data/github-projects.generated.ts
```

The generated fields are repository name, owner, GitHub URL, GitHub description,
homepage URL, primary language, topics, star count, and last-updated timestamp.
Do not edit the generated file manually.

### Add a selected repository

1. Add the exact repository name to `selectedRepositoryNames` in
   `data/selected-repositories.ts`.
2. Add the matching English/Japanese curation entry to
   `data/project-curation.ts`.
3. Run:

```bash
npm run sync:github-projects
```

The sync script includes the repository only when it is public, owned by
`dorakingx`, and is not a fork, archived repository, or template.

### Remove a selected repository

1. Remove its name from `data/selected-repositories.ts`.
2. Remove its curation entry from `data/project-curation.ts`.
3. Run `npm run sync:github-projects`.

### Website buttons

The GitHub Repository button is always displayed. Visit Website is displayed
only when GitHub provides a valid HTTP(S) homepage or the curation entry provides
a valid `liveUrlOverride`.

### Automated metadata updates

`.github/workflows/sync-selected-repositories.yml` runs weekly and supports
manual dispatch. When generated metadata changes, it updates the dedicated
`automation/sync-selected-repositories` branch and opens a pull request. It
does not commit directly to `main`, create empty pull requests, or add newly
discovered repositories to the allowlist.

Pull requests are validated by `.github/workflows/ci.yml`. A pull request
created by the weekly workflow with `GITHUB_TOKEN` may wait for a maintainer to
click **Approve workflows to run** before pull-request CI starts. This
automation does not use a personal access token, GitHub App token, or additional
secret.

## Updating Translations

All other UI text (intro, navigation, section headers, etc.) lives in `data/translations.ts`, organised by locale (`en` / `ja`). The text of the business information page, the privacy policy and the footer lives in `data/business.ts`.

## Portfolio layout and images

The English and Japanese pages share four sections: Doraking’s introduction
(including About), Selected Projects, Selected Awards, and Contact. Selected Awards includes Q11
Emergency’s first place at the IIIT Dharwad node of the Qollab × IonQ Global
Quantum Hackathon 2026, with a link to the event results. Both languages use
`contact@doraking.xyz` for direct email and form submissions. The form is followed by X,
YouTube, Substack, Bluesky, Mastodon, and Reddit, using the profiles in `data/social-links.ts`.

Project cards use local WebP previews, short descriptions, three tags, website /
GitHub links, and the repository update date. Stars and primary-language metadata
remain available to the sync tooling but are not shown on cards. Projects retain
newest-update-first ordering, left to right and then top to bottom.

Update preview paths and English/Japanese alt text in `data/project-curation.ts`.
Keep previews in `public/images/projects/`; use actual product screenshots,
compress to WebP, and preserve the whole image inside the card frame.

Image sources (captured / retrieved 2026-10-19):

- Doraking: public GitHub profile avatar, https://github.com/dorakingx
- Q11 Emergency: `dorakingx/q11-emergency`, `docs/images/city.png`
- QSimCity: `dorakingx/QSimCity`, `docs/assets/readme/hero-city-day.png`
- AlphaQuoridor: `dorakingx/AlphaQuoridor`, `images/midgame.png`
- NovelPilot: https://novelpilot.vercel.app, curated demo’s planning workspace
- Musiq: https://musiquantum.vercel.app, local simulator with the GHZ template
- Qisquiz: https://qisquiz.vercel.app, home screen
- Social logos: https://github.com/simple-icons/simple-icons (CC0), stored in
  `public/social-icons/`. Brand names and marks belong to their respective owners.

## Contact form

The static form in `components/ContactForm.tsx` posts to
`https://doraking-xyz-contact.doraking.workers.dev/contact`. The Worker in
`worker/contact.mjs` sends plain text through Cloudflare Email Service. It
fixes the sender and recipient to `contact@doraking.xyz` and sets Reply-To to
the visitor's email. It does not log or store submissions.

The privacy policy in `data/business.ts` tells visitors what the form sends,
through whom, and what may be kept. It mentions Cloudflare's delivery records
because the Email preview setting of a sending domain, on by default, keeps
sent messages for about seven days. When the form, the Worker or the mail
service changes, update the policy in both languages in the same pull request.

GitHub Pages only deploys the front end. To update the Worker separately,
run `npm test` and then `npx wrangler@4 deploy --config worker/wrangler.json`
in the Doraking Cloudflare account. The binding restricts delivery to the
contact address. Keep Email Sending enabled for the domain and the inbound
forwarding rule active. Verify delivery and Reply-To in the receiving mailbox.
