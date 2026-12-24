# Cloudflare deployment

One Cloudflare Worker (`wrangler.jsonc`) serves the static site and the admin
API at `/api`. No Vercel project is needed for this setup.

## Connect the repository

In the Cloudflare dashboard, open **Workers & Pages**, import
`snehithlal/TrippyGo`, and set:

- Project name: `trippygo`
- Build command: `npm run build:cloudflare`
- Deploy command: `npx wrangler deploy`
- Build variables: `VITE_ADMIN_ROUTE` (your private admin path) and `SITE_URL`
  (the full public address, for example
  `https://trippygo.<subdomain>.workers.dev`)

Every push to the production branch then deploys, including admin edits.

## Secrets

These are runtime secrets. Do not add them as build variables under
**Settings → Builds**, because the running Worker cannot read those.

Add these in the Worker's **Settings → Variables and Secrets**, or with
`npx wrangler secret put <NAME>`:

- `GITHUB_TOKEN`: fine-grained token for this repository with Contents
  read and write
- `ADMIN_PASSWORD`: a long, unique password
- `SESSION_SECRET`: output of `openssl rand -base64 32`

## Custom domain

Move the domain's DNS to Cloudflare, add it under the Worker's **Settings →
Domains & Routes**, then change `SITE_URL` and redeploy. The API needs no
change because it shares the site's origin.

## Free plan limits to watch

- 100,000 API requests a day; static files are not counted.
- 10 ms CPU per API request. Test an admin upload with a large image.
- 50 outgoing requests per API request. The admin reads one file per package,
  so this needs rework at roughly 35 packages.
- Sign-in allows five attempts a minute for each address. Cloudflare counts
  these per location and approximately, so the password must still be strong.

## Other hosts

The old Vercel project is paused and disconnected from this repository, so
admin sign-in works only on the Cloudflare site.
