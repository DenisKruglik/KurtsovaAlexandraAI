# Alexandra Kurtsova portfolio

This is a static TanStack Start site. The build prerenders the pages and GitHub Pages serves the generated files; there is no production server or database.

## Deploy to GitHub Pages

1. Push this repository to GitHub. The workflow at `.github/workflows/pages.yml` builds the site and publishes `app/dist/client` on every push to `main` or `master`.
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.

The build detects the repository name from GitHub Actions and sets the correct base path for both project pages (`username.github.io/repository/`) and user or organization pages (`username.github.io/`). You can override it locally with `BASE_PATH`.

## Local development

```sh
cd app
npm install
npm run dev
```

In Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is restricted:

```powershell
cd app
npm.cmd ci
npm.cmd run dev
npm.cmd run build
```

Build the static site with `npm run build` from `app`. The deployable files are in `app/dist/client`.
