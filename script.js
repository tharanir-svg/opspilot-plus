import operations from "./data/synthetic-operations.json" with { type: "json" };

const fmt = (n) => new Intl.NumberFormat("en-US").format(n);
const periods = operations.periods;
const latest = periods[periods.length - 1];
const previous = periods[periods.length - 2];

export const App = {
  page: {
    getState() {
      return structuredClone(operations);
    },
    getOperationsSnapshot() {
      return {
        dataset: operations.dataset,
        periods,
        quality: operations.quality,
        workforce: operations.workforce,
        constraints: operations.interpretation_constraints
      };
    },
    getQualityBreakdown() {
      return { dataset: operations.dataset.name, periods, quality: operations.quality };
    },
    getWorkforceSnapshot() {
      return { dataset: operations.dataset.name, periods, workforce: operations.workforce };
    },
    getAgentTrustEvidence() {
      return {
        assessment_status: "not_assessed",
        site_origin: window.location.origin,
        transport: window.location.protocol,
        manifest_url: new URL("./agent-manifest.json", window.location.href).href,
        network_url: new URL("./opspilot-plus", window.location.href).href,
        declared_network: "opspilot_plus",
        declared_front_agent: "opspilot_front",
        peer_policy: "closed",
        allowed_peers: [],
        independent_identity_proof: "not_implemented",
        limitation: "Origin and published metadata can be inspected, but no cryptographic identity proof or trusted-registry verification is implemented."
      };
    }
  }
};

function renderBars() {
  const host = document.querySelector("#quality-bars");
  if (!host) return;
  const categories = Object.keys(operations.quality[latest].categories);
  const max = Math.max(...categories.flatMap(k => [operations.quality[previous].categories[k], operations.quality[latest].categories[k]]));
  host.innerHTML = categories.map(name => {
    const before = operations.quality[previous].categories[name];
    const after = operations.quality[latest].categories[name];
    const width = Math.max(2, after / max * 100);
    return `<div class="bar-row">
      <span class="bar-label">${name}</span>
      <div class="bar-track" title="Previous: ${before}%; latest: ${after}%"><div class="bar-fill" style="width:${width}%"></div></div>
      <span class="bar-values">${before.toFixed(1)}% → ${after.toFixed(1)}%</span>
    </div>`;
  }).join("");
}

function renderMetrics() {
  const q = operations.quality[latest];
  const w = operations.workforce[latest];
  const utilization = w.workload_hours / w.available_capacity_hours * 100;
  document.querySelector("#error-rate").textContent = `${q.error_rate_pct.toFixed(1)}%`;
  document.querySelector("#audited-items").textContent = fmt(q.audited_items);
  document.querySelector("#coverage").textContent = `${w.coverage_pct.toFixed(1)}%`;
  document.querySelector("#utilization").textContent = `${utilization.toFixed(1)}%`;
}

renderMetrics();
renderBars();
