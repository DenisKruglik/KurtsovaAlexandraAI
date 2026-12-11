# Alexandra Kurtsova portfolio

This is a static TanStack Start site. The build prerenders the pages and GitHub Pages serves the generated files; there is no production server or database.

## Deploy to GitHub Pages

1. Push this repository to GitHub. The workflow at `.github/workflows/pages.yml` builds the site and publishes `app/dist/client` on every push to `main`.
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.

The build detects the repository name from GitHub Actions and sets the correct base path for both project pages (`username.github.io/repository/`) and user or organization pages (`username.github.io/`). You can override it locally with `BASE_PATH`, for example `BASE_PATH=/preview/ bun run build` from `app`.

## Local development

```sh
cd app
bun install
bun run dev
```

Build the static site with `bun run build` from `app`. The deployable files are in `app/dist/client`.
