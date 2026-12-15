# TrustMesh Trust Model

TrustMesh is an evidence assessor, not an identity oracle.

| Dimension | MVP evidence | What it establishes |
|---|---|---|
| Origin | Browser origin and HTTPS scheme | Which web origin served the page |
| Manifest consistency | Manifest references and generated network | Whether public references agree |
| Schema validity | Official runtime build and validation | Whether the published network passes structural checks |
| Capability transparency | Agent descriptions and tool declarations | What the publisher declares the agents can do |
| Permission boundary | Closed peer policy and visitor consent | Whether a peer origin is permitted and approved |
| Provenance | Not implemented initially | No independent identity claim can be made |

## Status vocabulary

- **Not assessed**: no peer evidence has been evaluated.
- **Structurally valid**: public artifacts pass the official build/runtime checks.
- **Policy permitted**: the origin is allowlisted and the visitor approved the interaction.
- **Provenance verified**: only use if a real signature or trusted registry proof is checked against a defined trust root.

Never label a peer "verified" merely because it uses HTTPS or declares a name.
