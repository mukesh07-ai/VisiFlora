#!/usr/bin/env bash
set -euo pipefail

# IndexNow instant submission script for Bing, Copilot, Yandex & participating engines.
# Usage: ./scripts/submit-indexnow.sh [https://your-live-domain.com]

HOST_URL="${1:-https://eng-visi-flora.com}"
HOST_DOMAIN="${HOST_URL#https://}"
HOST_DOMAIN="${HOST_DOMAIN#http://}"
HOST_DOMAIN="${HOST_DOMAIN%%/*}"
KEY="b7e4a9c2d1f04e83a6c5b2d9e1f4082a"
KEY_LOCATION="${HOST_URL%/}/${KEY}.txt"

PAYLOAD=$(cat <<EOF
{
  "host": "${HOST_DOMAIN}",
  "key": "${KEY}",
  "keyLocation": "${KEY_LOCATION}",
  "urlList": [
    "${HOST_URL%/}/",
    "${HOST_URL%/}/terms-and-conditions.html",
    "${HOST_URL%/}/privacy-policy.html",
    "${HOST_URL%/}/disclaimer.html"
  ]
}
EOF
)

echo "Submitting URLs to Bing IndexNow for ${HOST_DOMAIN}..."
curl -i -sS -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d "${PAYLOAD}"
echo ""
