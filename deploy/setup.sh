#!/usr/bin/env bash
# One-command Labinat server setup for a fresh Ubuntu/Debian server (run as root).
#
#   curl -fsSL https://raw.githubusercontent.com/jarrash/Labinat/claude/project-thread-98f5nt/deploy/setup.sh | bash
#
# Optional environment variables:
#   LABINAT_DOMAIN  your own domain (its DNS A record must point at this server).
#                   Default: <server-ip>.sslip.io, which works with no DNS setup.
#   LABINAT_BRANCH  git branch to check out (default: claude/project-thread-98f5nt)
#   LABINAT_IMAGE   image to run (default: ghcr.io/jarrash/labinat:latest)
set -euo pipefail

REPO_URL="https://github.com/jarrash/Labinat.git"
BRANCH="${LABINAT_BRANCH:-claude/project-thread-98f5nt}"
INSTALL_DIR="/opt/labinat"

if ! command -v docker >/dev/null 2>&1; then
  echo "Installing Docker..."
  curl -fsSL https://get.docker.com | sh
fi
command -v git >/dev/null 2>&1 || { apt-get update && apt-get install -y git; }

if [ -d "$INSTALL_DIR/.git" ]; then
  git -C "$INSTALL_DIR" fetch --depth 1 origin "$BRANCH"
  git -C "$INSTALL_DIR" checkout -B "$BRANCH" FETCH_HEAD
else
  git clone --depth 1 --branch "$BRANCH" "$REPO_URL" "$INSTALL_DIR"
fi
cd "$INSTALL_DIR/deploy"

if [ ! -f .env ]; then
  domain="${LABINAT_DOMAIN:-}"
  if [ -z "$domain" ]; then
    ip="$(curl -fsS4 https://api.ipify.org)"
    domain="${ip}.sslip.io"
  fi
  secret() { openssl rand -hex 32; }
  umask 077
  cat >.env <<ENV
LABINAT_DOMAIN=${domain}
LABINAT_IMAGE=${LABINAT_IMAGE:-ghcr.io/jarrash/labinat:latest}
POSTGRES_PASSWORD=$(secret)
NEXTAUTH_SECRET=$(secret)
ENCRYPTION_KEY=$(secret)
CRON_SECRET=$(secret)
HUB_API_KEY=$(secret)
CUBEJS_API_SECRET=$(secret)
ENV
  echo "Created deploy/.env (keep it private; it holds this server's secrets)."
fi

docker compose pull
docker compose up -d

domain="$(grep '^LABINAT_DOMAIN=' .env | cut -d= -f2)"
echo
echo "Labinat is starting. In 1-3 minutes open: https://${domain}"
echo "The first account you create there becomes the owner."
echo "Logs: cd ${INSTALL_DIR}/deploy && docker compose logs -f web"
