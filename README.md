# OpsPilot+

**Open Agentic Operations & Trust Network**

OpsPilot+ is a synthetic-data demonstration of an open agentic operations website. It combines quality and workforce analysis with a transparent TrustMesh evidence assessment and human-reviewed improvement proposals.

## Status

This is the first application milestone: a static website shell, synthetic dataset, read-only page actions, initial agent-network source, and deployment notes. It is **not yet a conforming/deployed agentic website**. The official browser runtime must be copied unchanged, and the network must be built and validated with the official scripts before the agent chat is enabled.

## Core experience

1. Explore fictional operational indicators.
2. Ask the OpsPilot network to analyze quality and workforce data.
3. Let specialist agents produce evidence-grounded findings.
4. Inspect TrustMesh's published-origin and capability evidence.
5. Review proposed experiments; no operational changes are executed.

## Quick start

The official Cognizant AI Lab starter requires Node.js 22 or newer.

1. Clone the official repository: https://github.com/cognizant-ai-labs/agentic-web
2. Copy `skills/agentify-website/runtime/` into this project's `runtime/` folder **unchanged**.
3. Copy the official scripts from `skills/agentify-website/scripts/` into a local working copy or run them from the cloned starter repository.
4. Build and validate the network:

   ```bash
   node /path/to/agentic-web/skills/agentify-website/scripts/build_network.mjs network/opspilot-plus.hocon --manifest agent-manifest.json
   ```

5. Serve the website using the official CORS-enabled server:

   ```bash
   node /path/to/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8080
   ```

6. Open the local URL and use **AI model settings** to connect an eligible free OpenRouter model or an Otari key/credits.

Do not use Python's basic HTTP server for cross-origin agent testing; it does not provide the required CORS behavior.

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── site-actions.js
├── agent-manifest.json
├── links.json
├── network/
│   └── opspilot-plus.hocon
├── data/
│   └── synthetic-operations.json
├── docs/
│   ├── ARCHITECTURE.md
│   └── TRUST_MODEL.md
└── bridge/
```

The official build will generate the resolved network JSON, discovery metadata, and action bridge files. Do not hand-edit generated files.

## Data and privacy

All demo metrics are fictional. Never add employer, associate, customer, client, or other confidential records. The public network and instructions are inspectable by design. Do not commit model credentials, tokens, or `.env` files.

## License

MIT. See `LICENSE`.
