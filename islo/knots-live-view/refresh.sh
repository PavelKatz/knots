set -eu
A=/tmp/knots-live/app
T=$(curl -fsS -X POST https://api.islo.dev/auth/token -H 'content-type: application/json' -d "{\"access_key\":\"$ISLO_API_KEY\"}" | jq -r .session_token) || T=
F=https://api.islo.dev/factories/01a29e37-1c41-712a-aa0f-4b5e393bb076/knowledge
S=$(islo knowledge list -o json | grep -o 'knots-map-[0-9a-f-]*' | sort | tail -1) || S=
echo "source: ${S:-none}"; : > $A/map.html
[ -z "$S" ] || curl -fsS -H "Authorization: Bearer $T" "$F/$S/content" -o $A/map.html || echo "source not readable, using built-in data"
node $A/cbuild.mjs $A/conflict.html $A/map.html /tmp/knots-live/www/index.html
