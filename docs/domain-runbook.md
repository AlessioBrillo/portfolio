# Deployment Runbook

Vercel builds and deploys through its Git integration (ADR-0027). Every merge to `main`
becomes a production deployment; `.github/workflows/smoke.yml` then checks the published
URL. No Vercel token lives in GitHub.

## 1. First deployment, no domain needed

1. Vercel, Add New, Project: import `AlessioBrillo/portfolio`.
2. Framework preset **Vite**, Node.js **24.x**, everything else at its default.
3. No environment variables. Deploy.
4. Settings, Git: the production branch is `main`.
5. Settings, Deployment Protection: protect **Preview** only.
6. Check it: `npm run smoke -- --url https://<project>.vercel.app`. A `skip` on `sitemap`
   is correct before the domain exists.

Without `VITE_SITE_URL` the build emits no canonical links and no sitemap.

## 2. Domain

1. Buy the domain, then add `<domain>` and `www.<domain>` in Settings, Domains. Create the
   DNS records Vercel shows there.
2. Redirect `www` to the bare domain (ADR-0024).
3. Settings, Environment Variables: `VITE_SITE_URL=https://<domain>`, **Production** only.
4. Redeploy. The value is read at build time.
5. Check it: `npm run smoke -- --url https://<domain> --apex <domain>`. No `fail` allowed.
6. By hand: `/` and `/en` open, a study has a canonical link, the link preview shows the
   card.
7. Set the repository homepage: `gh repo edit --homepage https://<domain>`.

`npm run ci:domain` builds in this mode with a sample domain and checks the result.

## If something is wrong

Vercel, Deployments, last good one, **Promote to Production**. Then fix it through a PR.
