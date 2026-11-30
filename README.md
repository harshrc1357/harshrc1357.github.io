# Harsh Chauhan Portfolio

A static Next.js portfolio designed for deployment to `https://harshrc1357.github.io`.

## Run locally

```powershell
pnpm install
pnpm dev
```

## Build the deployable site

```powershell
pnpm build
```

The static site is generated in `out/`.

## Edit the content

Text, projects, roles, and skills are in `src/app/data.ts`. The portrait is `public/profile.jpg` (4:5 crop), and the résumé is `public/resume.pdf`.

## Deploy to GitHub Pages

1. Create a GitHub repository named `harshrc1357.github.io`.
2. Push this project to its `main` branch.
3. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
