// The runtime exposes only actions listed in agent-manifest.json.
// All current actions are read-only and return synthetic aggregate data.
import { App } from "./script.js";

class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_operations_snapshot",
      description: "Read the complete synthetic aggregate operations snapshot, including quality, workforce and interpretation constraints. Call before cross-functional comparisons.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getOperationsSnapshot()
    });
    actions.register({
      name: "get_quality_breakdown",
      description: "Read synthetic weekly audit volume, overall error rate and category-level error rates. Call for every quality metric or category comparison.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getQualityBreakdown()
    });
    actions.register({
      name: "get_workforce_snapshot",
      description: "Read synthetic weekly planned capacity, available capacity, workload and coverage. Call for every staffing or utilization question.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getWorkforceSnapshot()
    });
    actions.register({
      name: "get_agent_trust_evidence",
      description: "Read this site's published agent metadata and trust-evidence limitations. This does not prove a real-world identity.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getAgentTrustEvidence()
    });
  }
}
export const registerActions = SiteActions.registerActions;
