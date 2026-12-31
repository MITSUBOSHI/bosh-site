# bosh website

The project website for [bosh](https://github.com/MITSUBOSHI/bosh). Intended GitHub Pages URL: https://mitsuboshi.github.io/bosh-site/.

A small static site with no production dependencies, external fonts, analytics or runtime API calls. English content covers environment provenance, explicit configuration, interactive features, installation and documentation. Project documentation remains in the bosh repository.

Initial screenshots: [desktop](docs/preview-desktop.png) and [mobile](docs/preview-mobile.png).

## Local development

Requires Node.js 24 or newer.

```sh
npm ci
npx playwright install chromium
npm run dev
# http://127.0.0.1:4173/bosh-site/
npm test
npm run build
```

Only `site/` is published, staged into `dist/`. Browser tests cover installation tabs, keyboard operation, clipboard success/failure, no-JavaScript content, accessibility and responsive widths from 320 to 1440 pixels. Browser tools are development-only dependencies locked in package-lock.json.

## Content updates

Update release versions, asset links and command examples together in site/index.html. Confirm the platform validation status against the actual release and successful native CI; do not turn a compile-only result into a runtime support claim. Test the keyboard and no-JavaScript paths when changing tabs. The design and accuracy requirements are in [docs/design.md](docs/design.md).

## Review and publishing

GitHub Pages uses an Actions deployment, not automatic branch publishing. The `Site checks and Pages` job runs browser tests before staging and publishing. PRs only validate; deployment steps only run on main. The `github-pages` environment requires approval from MITSUBOSHI with administrator bypass disabled. Authorizing a code review does not authorize CI. Never approve runs automatically using the owner's credentials.

The main ruleset requires MITSUBOSHI code-owner review and the site check, with the named owner's direct-push exception. Force push and deletion remain disabled. All external fork contributors require workflow approval; default workflow permissions are read-only. The publishing job requests only the additional Pages and OIDC permissions required by GitHub.

After inspecting changes, MITSUBOSHI can use **Review deployments** in the Actions run to approve `github-pages`. The first public URL remains unavailable until the first approved deployment completes.

The custom use-restricted project license is preserved in LICENSE; it is not standard MIT. fishshell.com was a structural reference, not a source of copied branding, copy or imagery.
