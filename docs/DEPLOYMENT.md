# Deployment

Two supported targets:

- **Self-hosted** — Docker container behind a host-level Nginx with Certbot TLS. Several sites can share one server.
- **Vercel** — zero-config alternative.

Nothing in this repository deploys automatically or touches DNS.

## Before any deployment

```bash
bash scripts/validate-project.sh --release   # fails on demo brand, missing NEXT_PUBLIC_SITE_URL, etc.
```

and complete `workflows/08-production-release.md` (env, legal pages, analytics consent if any, contact delivery, visual QA sign-off).

## Environment

| Variable | When | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **build time** | Canonical origin for metadata, sitemap, robots, JSON-LD (e.g. `https://www.example.com`) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | build time | `false` for staging → `robots.txt` disallows all |
| `CONTACT_WEBHOOK_URL` | runtime | HTTPS endpoint that receives contact enquiries as JSON |
| `CONTACT_WEBHOOK_SECRET` | runtime | Sent as `Authorization: Bearer …` |
| `CONTACT_REQUIRE_DELIVERY` | runtime | `true` → the form shows an error if delivery isn't configured/fails (recommended in production) |
| `CONTACT_RATE_LIMIT_MAX` | runtime | Submissions per IP per 10 min (per instance) |

`NEXT_PUBLIC_*` values are compiled into the bundle: changing them needs a rebuild. Never put secrets in them.

Webhook payload:

```json
{ "type": "contact_enquiry", "receivedAt": "ISO-8601", "name": "", "email": "", "company": "", "engagement": "discovery|build|embedded|unsure", "message": "" }
```

## Self-hosted: Docker + Nginx + Certbot

### Server prerequisites

Linux host with Docker Engine + Compose v2, Nginx ≥ 1.25.1 (for `http2 on;`), Certbot with the Nginx plugin, a DNS A/AAAA record for `example.com` and `www.example.com` pointing at the server, ports 80/443 open.

### 1. Build and run the container

```bash
git clone <project-repo> /srv/sites/example-com && cd /srv/sites/example-com
cp deploy/.env.production.example deploy/.env.production
# edit: COMPOSE_PROJECT_NAME, IMAGE_TAG (git SHA), APP_HOST_PORT (unique per site),
#       NEXT_PUBLIC_SITE_URL, contact variables
export IMAGE_TAG=$(git rev-parse --short HEAD)   # or set it in the env file
docker compose -f deploy/docker-compose.yml --env-file deploy/.env.production up -d --build
docker compose -f deploy/docker-compose.yml --env-file deploy/.env.production ps   # wait for "healthy"
curl -fsS http://127.0.0.1:${APP_HOST_PORT}/api/health                          # {"status":"ok"}
```

The container: Node 24 Alpine, standalone Next.js output, non-root user (uid 1001), read-only root filesystem with tmpfs for `/tmp` and the Next cache, all capabilities dropped, `no-new-privileges`, Docker `HEALTHCHECK` on `/api/health`, log rotation. It binds only to `127.0.0.1:${APP_HOST_PORT}`.

### 2. Nginx virtual host

```bash
export DOMAIN=example.com SITE_ID=example_com APP_HOST_PORT=3000   # SITE_ID: letters, digits, underscores
envsubst '${DOMAIN} ${SITE_ID} ${APP_HOST_PORT}' < deploy/nginx/site.conf.template \
  | sudo tee /etc/nginx/sites-available/${DOMAIN}.conf >/dev/null
envsubst '${DOMAIN} ${SITE_ID}' < deploy/nginx/proxy.conf.template \
  | sudo tee /etc/nginx/snippets/${DOMAIN}-proxy.conf >/dev/null
sudo ln -s /etc/nginx/sites-available/${DOMAIN}.conf /etc/nginx/sites-enabled/
```

Always pass the variable list to `envsubst`, otherwise it blanks Nginx's own `$host`, `$request_uri`, etc.

The vhost: HTTP→HTTPS redirect (ACME path kept on port 80), apex→`www` redirect (swap if the apex is canonical), HSTS, gzip, long-lived caching for `/_next/static/`, a rate limit on POSTs to `/contact` (server actions), `server_tokens off`, `client_max_body_size 1m`.

### 3. Certificates

First issuance (before certs exist the 443 blocks fail `nginx -t`):

```bash
# Option A: temporarily comment out the two 443 server blocks, then
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d example.com -d www.example.com
# Option B: webroot, without editing the vhost
sudo mkdir -p /var/www/certbot
sudo certbot certonly --webroot -w /var/www/certbot -d example.com -d www.example.com
```

Then re-enable the 443 blocks, `sudo nginx -t && sudo systemctl reload nginx`. Renewal is handled by the Certbot timer (`systemctl list-timers | grep certbot`; test with `sudo certbot renew --dry-run`).

Verified in this repository: the rendered templates pass `nginx -t` (nginx:alpine, self-signed stand-in certificates).

### 4. Verify the live site

```bash
curl -sI https://www.example.com | grep -iE 'HTTP/|strict-transport|content-security'
curl -s https://www.example.com/api/health
curl -s https://www.example.com/robots.txt
curl -s https://www.example.com/sitemap.xml | head
curl -sI https://example.com | grep -i location       # → https://www.example.com/
# Run the suites against production (read-only except the contact test):
EXPECTED_SITE_URL=https://www.example.com PLAYWRIGHT_BASE_URL=https://www.example.com \
  npx playwright test tests/e2e/pages.spec.ts tests/e2e/seo.spec.ts tests/accessibility
```

Submit one real enquiry through the form and confirm it arrives at the webhook destination.

### Multiple sites on one server

Per site: its own checkout, `COMPOSE_PROJECT_NAME`, `APP_HOST_PORT`, `SITE_ID` and rendered vhost. Nothing else is shared.

### Updates and rollback

Tag every image with the git SHA so each release is addressable.

```bash
# deploy
git pull && export IMAGE_TAG=$(git rev-parse --short HEAD)
docker compose -f deploy/docker-compose.yml --env-file deploy/.env.production up -d --build

# roll back to the previous image (still in the local image cache)
docker image ls ${IMAGE_NAME}                       # find the previous tag
IMAGE_TAG=<previous-sha> docker compose -f deploy/docker-compose.yml --env-file deploy/.env.production up -d --no-build
curl -fsS http://127.0.0.1:${APP_HOST_PORT}/api/health
```

Prune old images deliberately (keep at least the last two): `docker image ls`, then `docker image rm <repo>:<tag>`. If you push images to a registry, deploy by tag from the registry instead of building on the server.

### Logs and monitoring

`docker compose … logs -f web` (json-file driver, rotated 10 MB × 5). Point an uptime monitor at `/api/health`. Contact delivery failures are logged with `[contact]`.

## Vercel

1. Import the repository in Vercel (framework preset: Next.js; no build settings needed — `output: "standalone"` is ignored by Vercel).
2. Set environment variables per environment (Production / Preview): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING=false` for Preview, contact variables.
3. Add the domain in Vercel and follow its DNS instructions.
4. The in-memory rate limiter is per serverless instance: add Vercel Firewall rate-limiting or a shared store (e.g. Upstash Redis) if spam becomes a problem.
5. Rollback: promote a previous deployment from the Vercel dashboard (or `vercel rollback`).

The Docker/Nginx files are unused on Vercel and harmless.

## Release checklist (summary)

- [ ] `validate-project.sh --release` passes; visual QA signed off in `project-docs/QA_REPORT.md`
- [ ] Real brand, copy, legal/privacy pages; no demo content; no placeholder email
- [ ] `NEXT_PUBLIC_SITE_URL` correct; indexing allowed only for production
- [ ] Contact delivery tested end-to-end; `CONTACT_REQUIRE_DELIVERY=true`
- [ ] TLS, redirects, HSTS, security headers verified on the live domain
- [ ] Health monitor configured; rollback tag noted in `QA_REPORT.md`
