
#!/usr/bin/env bash
set -euo pipefail

echo "Preparing official Agentic Web runtime..."

AGENTIC_WEB_DIR="/tmp/agentic-web"

rm -rf "$AGENTIC_WEB_DIR"

git clone --depth 1 \
  https://github.com/cognizant-ai-labs/agentic-web.git \
  "$AGENTIC_WEB_DIR"

SKILL_DIR="$AGENTIC_WEB_DIR/skills/agentify-website"

echo "Installing official browser runtime..."

mkdir -p runtime network/runtime

cp -R "$SKILL_DIR/runtime/." ./runtime/
cp -R runtime/. ./network/runtime/

echo "Building OpsPilot+ network..."

node "$SKILL_DIR/scripts/build_network.mjs" \
  network/opspilot-plus.hocon \
  --manifest agent-manifest.json \
  --out ./opspilot-plus.network.json

echo "Validating generated network..."

node "$SKILL_DIR/scripts/build_network.mjs" \
  network/opspilot-plus.hocon \
  --manifest agent-manifest.json \
  --out ./opspilot-plus.network.json \
  --check

echo "Checking required files..."

test -f runtime/index.js
test -f runtime/sandbox-worker.js
test -f opspilot-plus.network.json
test -f agent-mcp.json
test -f .well-known/nsdeploy.json
test -f .well-known/nsdeploy-agent.json
test -f bridge/action-bridge.html
test -f site.js

echo "Preparing clean Netlify publish directory..."

rm -rf public
mkdir -p public

cp index.html script.js site.js styles.css site-actions.js \
   agent-manifest.json opspilot-plus.network.json \
   links.json agent-mcp.json public/

cp -R data runtime .well-known bridge public/

cp _headers public/_headers

echo "OpsPilot+ deployment files prepared successfully."
