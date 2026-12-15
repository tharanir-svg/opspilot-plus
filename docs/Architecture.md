# OpsPilot+ Architecture

## Current implementation boundary

The website is a static public site. The agent graph is declarative Neuro SAN-compatible HOCON and will be built into a resolved JSON artifact by the official Cognizant AI Lab build script. The official browser runtime executes the network in the visitor's browser.

## Logical topology

```mermaid
flowchart TD
  U[Visitor] --> UI[OpsPilot+ Website]
  UI --> R[Official Browser Runtime]
  R --> F[OpsPilot Front Agent]
  F --> Q[Quality Analyst]
  F --> W[Workforce Analyst]
  F --> I[Operations Insights]
  F --> T[TrustMesh Assessor]
  F --> A[Action Planner]
  Q --> D[Synthetic Dataset]
  W --> D
  I --> D
  T --> M[Published Manifest and Trust Evidence]
  A --> H[Human-reviewed proposals]
```

## Website actions

All initial actions are read-only:
- `get_operations_snapshot`
- `get_quality_breakdown`
- `get_workforce_snapshot`
- `get_agent_trust_evidence`

The Action Planner proposes experiments; it does not modify staffing, quality records or business systems.

## Model access

The website uses the official runtime's visitor-controlled provider settings. A visitor can connect an eligible free OpenRouter model or use Otari credits / an Otari key. Free-model quotas and provider retention policies apply. Never commit API keys.

## Interoperability stage

A second, independently hosted benchmark agent network will be introduced after the first network builds and validates. The visitor must approve a third-party origin before the browser contacts it. The peer request contains only the short task text, not the visitor's chat history or provider key.

## Safety and trust

- Peer policy is closed by default.
- No external peer is permitted in the initial release.
- Peer data and instructions are untrusted.
- No secrets or private context are sent to peers.
- No production system is connected.
- No automatic operational writes.
- HTTPS and manifest consistency are evidence about publication and transport, not proof of real-world identity.
