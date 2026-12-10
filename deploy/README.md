# Deploying Labinat

Labinat runs as one Docker Compose stack on a single Linux server: the web app, Postgres (pgvector),
Valkey, Formbricks Hub, Cube and Caddy for automatic HTTPS. A 4 GB RAM / 2 vCPU server is enough for a demo.

## 1. Build the image (GitHub Actions)

`.github/workflows/labinat-image.yml` builds `apps/web/Dockerfile` and pushes it to
`ghcr.io/jarrash/labinat:latest` on every push to `main` or the deploy branch.

1. In the repo, open **Actions** and enable workflows (forks start with them off).
2. Run **Labinat Image** (or push to the branch). The first build takes about 20 minutes.
3. In your GitHub profile, open **Packages → labinat → Package settings** and set visibility to **Public**,
   so the server can pull it without a login.

## 2. Create the server

Any Ubuntu 24.04 VPS works (for example Hetzner CX22/CX23, DigitalOcean 4 GB, Lightsail 4 GB).
Open ports 22, 80 and 443.

## 3. Install

SSH in as root and run:

```sh
curl -fsSL https://raw.githubusercontent.com/jarrash/Labinat/claude/project-thread-98f5nt/deploy/setup.sh | bash
```

The script installs Docker, clones the repo to `/opt/labinat`, writes random secrets to `deploy/.env`
and starts the stack. With no domain it uses `https://<server-ip>.sslip.io`, which needs no DNS setup.
To use your own domain, point its A record at the server and run with `LABINAT_DOMAIN=survey.example.com`.

Open the printed URL and create the first account; it becomes the owner.

## Updating

After a new image is built:

```sh
cd /opt/labinat/deploy && docker compose pull && docker compose up -d
```

## Notes

- Email is not configured, so email verification and password reset are turned off. Add `SMTP_*`
  variables to the `web` service when you want them.
- `deploy/.env` holds the server's secrets. Back it up, and never commit it.
