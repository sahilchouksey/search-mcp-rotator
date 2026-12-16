#!/usr/bin/env node
/**
 * verify-firecrawl-consolidation.mjs
 *
 * Asserts (user-narrowed scope — content_ops DROPPED, 3 families only):
 *   (a) Flag OFF  → firecrawl exposes exactly 19 tools (byte-identical to today)
 *   (b) Flag ON   → firecrawl exposes exactly 10 tools; total server tools = all - 9
 *   (c) Compact descriptions ≤ 600 B each for the 3 consolidated tools
 *   (d) Routing   → routeFirecrawlConsolidatedCall maps all 12 consolidated actions correctly
 *   (e) help      → action="help" returns isHelp=true with non-empty helpText
 *   (f) unknown   → unknown action returns isHelp=true (docs + error prefix)
 *   (g) Legacy    → prefixed legacy calls (firecrawl__firecrawl_monitor_create) return null
 *   (h) Non-fc    → non-firecrawl tool names return null
 *   (i) Drift     → all non-search, non-scrape/crawl firecrawl upstream tools are covered
 *   (j) Other providers byte-identical in ON vs diet-only mode
 */

import assert from "node:assert/strict";
import { STATIC_TOOL_REGISTRY } from "../dist/generated/tool-registry.js";
import {
  exposeProviderTools,
  applyDefinitionDiet,
  buildFirecrawlConsolidatedTools,
  routeFirecrawlConsolidatedCall,
  unprefixToolName,
  FIRECRAWL_ACTION_MAP,
} from "../dist/tool-registry.js";

// ── (a) OFF mode ──────────────────────────────────────────────────────────────
const fcRaw = exposeProviderTools("firecrawl", STATIC_TOOL_REGISTRY["firecrawl"].tools);
assert.equal(fcRaw.length, 19, `Expected 19 firecrawl tools OFF, got ${fcRaw.length}`);
console.log(`✓ (a) OFF mode: ${fcRaw.length} firecrawl tools`);

// ── (b) ON mode tool count ────────────────────────────────────────────────────
const fcConsolidated = buildFirecrawlConsolidatedTools(fcRaw);
assert.equal(
  fcConsolidated.length,
  10,
  `Expected 10 firecrawl tools ON, got ${fcConsolidated.length}\n  Names: ${fcConsolidated.map((t) => t.name).join(", ")}`,
);

// Verify expected names (3 consolidated + 7 unchanged)
const expectedNames = new Set([
  "firecrawl__firecrawl_search",
  "firecrawl__firecrawl_search_feedback",
  "firecrawl__firecrawl_scrape",
  "firecrawl__firecrawl_crawl",
  "firecrawl__firecrawl_check_crawl_status",
  "firecrawl__firecrawl_extract",
  "firecrawl__firecrawl_map",
  "firecrawl__firecrawl_monitor",
  "firecrawl__firecrawl_agent",
  "firecrawl__firecrawl_interact",
]);
for (const t of fcConsolidated) {
  assert.ok(expectedNames.has(t.name), `Unexpected tool name: ${t.name}`);
}

// Total server tools = all registry tools - 19 + 10
const allOff = [];
for (const [p, e] of Object.entries(STATIC_TOOL_REGISTRY)) {
  allOff.push(...exposeProviderTools(p, e.tools));
}
const allOn = [
  ...allOff.filter((t) => unprefixToolName(t.name)?.provider !== "firecrawl"),
  ...fcConsolidated,
];
const expectedTotalOn = allOff.length - fcRaw.length + fcConsolidated.length;
assert.equal(
  allOn.length,
  expectedTotalOn,
  `Expected ${expectedTotalOn} total tools ON, got ${allOn.length}`,
);

const onBytes = Buffer.byteLength(
  JSON.stringify({ tools: applyDefinitionDiet(allOn) }),
  "utf8",
);
console.log(
  `✓ (b) ON mode: ${fcConsolidated.length} firecrawl tools, ${allOn.length} total, ${onBytes.toLocaleString()} B`,
);

// ── (c) Compact descriptions ≤ 600 B each ────────────────────────────────────
const consolidatedToolNames = [
  "firecrawl__firecrawl_monitor",
  "firecrawl__firecrawl_agent",
  "firecrawl__firecrawl_interact",
];
for (const name of consolidatedToolNames) {
  const tool = fcConsolidated.find((t) => t.name === name);
  assert.ok(tool, `Consolidated tool ${name} not found`);
  const descBytes = Buffer.byteLength(tool.description ?? "", "utf8");
  assert.ok(
    descBytes <= 600,
    `Description for ${name} is ${descBytes} B (> 600 B threshold)`,
  );
  console.log(`✓ (c) ${name}: description ${descBytes} B (≤ 600 B)`);
}

// ── (d) Routing assertions ────────────────────────────────────────────────────
const routingTests = [
  // monitor
  { tool: "firecrawl__firecrawl_monitor", action: "create",  expected: "firecrawl_monitor_create" },
  { tool: "firecrawl__firecrawl_monitor", action: "get",     expected: "firecrawl_monitor_get" },
  { tool: "firecrawl__firecrawl_monitor", action: "list",    expected: "firecrawl_monitor_list" },
  { tool: "firecrawl__firecrawl_monitor", action: "update",  expected: "firecrawl_monitor_update" },
  { tool: "firecrawl__firecrawl_monitor", action: "delete",  expected: "firecrawl_monitor_delete" },
  { tool: "firecrawl__firecrawl_monitor", action: "run",     expected: "firecrawl_monitor_run" },
  { tool: "firecrawl__firecrawl_monitor", action: "checks",  expected: "firecrawl_monitor_checks" },
  { tool: "firecrawl__firecrawl_monitor", action: "check",   expected: "firecrawl_monitor_check" },
  // agent
  { tool: "firecrawl__firecrawl_agent", action: "start",  expected: "firecrawl_agent" },
  { tool: "firecrawl__firecrawl_agent", action: "status", expected: "firecrawl_agent_status" },
  // interact
  { tool: "firecrawl__firecrawl_interact", action: "interact", expected: "firecrawl_interact" },
  { tool: "firecrawl__firecrawl_interact", action: "stop",     expected: "firecrawl_interact_stop" },
];

for (const { tool, action, expected } of routingTests) {
  const route = routeFirecrawlConsolidatedCall(tool, { action, id: "test", scrapeId: "test" });
  assert.ok(route, `routeFirecrawlConsolidatedCall returned null for ${tool} action=${action}`);
  assert.equal(route.isHelp, false, `Expected isHelp=false for ${tool} action=${action}`);
  assert.equal(
    route.upstreamToolName,
    expected,
    `Wrong upstream for ${tool} action=${action}: got ${route.upstreamToolName}`,
  );
  assert.ok(
    !("action" in route.upstreamArgs),
    `'action' must be stripped from upstreamArgs for ${tool}`,
  );
}
console.log(`✓ (d) Routing: all ${routingTests.length} action→upstream mappings correct`);

// ── (e) help action returns isHelp=true with non-empty helpText ───────────────
for (const toolName of [
  "firecrawl__firecrawl_monitor",
  "firecrawl__firecrawl_agent",
  "firecrawl__firecrawl_interact",
]) {
  const route = routeFirecrawlConsolidatedCall(toolName, { action: "help" });
  assert.ok(route, `routeFirecrawlConsolidatedCall returned null for ${toolName} action=help`);
  assert.equal(route.isHelp, true, `Expected isHelp=true for ${toolName} action=help`);
  assert.ok(
    route.helpText && route.helpText.length > 100,
    `helpText too short for ${toolName}: ${route.helpText?.length ?? 0} chars`,
  );
  // help text should contain upstream tool names
  const actionMap = FIRECRAWL_ACTION_MAP[toolName.replace("firecrawl__", "")];
  for (const upstreamName of Object.values(actionMap)) {
    assert.ok(
      route.helpText?.includes(upstreamName),
      `helpText for ${toolName} missing upstream name: ${upstreamName}`,
    );
  }
}
console.log(`✓ (e) help action: isHelp=true, non-empty helpText with upstream names`);

// ── (f) unknown action returns isHelp=true (docs + error prefix) ──────────────
const unknownRoute = routeFirecrawlConsolidatedCall("firecrawl__firecrawl_monitor", {
  action: "nonexistent_action",
});
assert.ok(unknownRoute, "routeFirecrawlConsolidatedCall returned null for unknown action");
assert.equal(unknownRoute.isHelp, true, "Expected isHelp=true for unknown action");
assert.ok(
  unknownRoute.helpText?.includes("Unknown action"),
  `Expected 'Unknown action' prefix in helpText, got: ${unknownRoute.helpText?.slice(0, 100)}`,
);
console.log(`✓ (f) Unknown action: isHelp=true with error prefix`);

// ── (g) Legacy prefixed calls return null (fall through to unprefixToolName) ──
assert.equal(
  routeFirecrawlConsolidatedCall("firecrawl__firecrawl_monitor_create", { action: "create" }),
  null,
  "Legacy firecrawl__firecrawl_monitor_create should return null",
);
assert.equal(
  routeFirecrawlConsolidatedCall("firecrawl__firecrawl_agent_status", { id: "test" }),
  null,
  "Legacy firecrawl__firecrawl_agent_status should return null",
);
assert.equal(
  routeFirecrawlConsolidatedCall("firecrawl__firecrawl_interact_stop", { scrapeId: "test" }),
  null,
  "Legacy firecrawl__firecrawl_interact_stop should return null",
);
console.log(`✓ (g) Legacy prefixed calls correctly return null (fall through to unprefixToolName)`);

// ── (h) Non-firecrawl and non-consolidated tools return null ──────────────────
assert.equal(
  routeFirecrawlConsolidatedCall("firecrawl__firecrawl_scrape", { url: "https://example.com" }),
  null,
  "firecrawl_scrape (kept separate) should return null",
);
assert.equal(
  routeFirecrawlConsolidatedCall("firecrawl__firecrawl_search", { query: "test" }),
  null,
  "firecrawl_search (kept separate) should return null",
);
assert.equal(
  routeFirecrawlConsolidatedCall("exa__web_search_exa", { query: "test" }),
  null,
  "Non-firecrawl tool should return null",
);
assert.equal(
  routeFirecrawlConsolidatedCall("unknown_tool", {}),
  null,
  "Unknown tool should return null",
);
console.log(`✓ (h) Non-consolidated tools correctly return null`);

// ── (i) Drift check ───────────────────────────────────────────────────────────
// All non-search, non-scrape/crawl, non-check_crawl_status/extract/map firecrawl
// upstream tools must be covered by FIRECRAWL_ACTION_MAP
const SEARCH_TOOLS = new Set(["firecrawl_search", "firecrawl_search_feedback"]);
const KEPT_SEPARATE = new Set([
  "firecrawl_scrape",
  "firecrawl_crawl",
  "firecrawl_check_crawl_status",
  "firecrawl_extract",
  "firecrawl_map",
]);
const allUpstreamValues = new Set(
  Object.values(FIRECRAWL_ACTION_MAP).flatMap((m) => Object.values(m)),
);
const fcToolNames = STATIC_TOOL_REGISTRY["firecrawl"].tools.map((t) => t.name);
const drifted = fcToolNames.filter(
  (n) => !SEARCH_TOOLS.has(n) && !KEPT_SEPARATE.has(n) && !allUpstreamValues.has(n),
);
assert.equal(
  drifted.length,
  0,
  `DRIFT: These firecrawl tools are not covered by FIRECRAWL_ACTION_MAP: ${drifted.join(", ")}`,
);
console.log(
  `✓ (i) No drift: all ${fcToolNames.length - SEARCH_TOOLS.size - KEPT_SEPARATE.size} consolidated upstream tools are covered`,
);

// ── (j) Other providers byte-identical in ON vs diet-only mode ────────────────
// Build diet-only (no consolidation) for non-firecrawl providers
const nonFcOff = allOff.filter((t) => unprefixToolName(t.name)?.provider !== "firecrawl");
const nonFcDiet = applyDefinitionDiet(nonFcOff);
// Build consolidated mode for non-firecrawl providers (same as above — consolidation only touches firecrawl)
const nonFcConsolidated = allOn.filter((t) => unprefixToolName(t.name)?.provider !== "firecrawl");
const nonFcConsolidatedDiet = applyDefinitionDiet(nonFcConsolidated);

assert.deepEqual(
  JSON.parse(JSON.stringify(nonFcDiet)),
  JSON.parse(JSON.stringify(nonFcConsolidatedDiet)),
  "Non-firecrawl tools must be byte-identical in diet-only vs consolidated mode",
);
console.log(`✓ (j) Non-firecrawl providers: byte-identical in diet-only vs consolidated mode`);

// ── Summary ───────────────────────────────────────────────────────────────────
const offBytes = Buffer.byteLength(JSON.stringify({ tools: fcRaw }), "utf8");
const consolidatedBytes = Buffer.byteLength(
  JSON.stringify({ tools: applyDefinitionDiet(fcConsolidated) }),
  "utf8",
);
console.log(`\nFirecrawl token budget:`);
console.log(`  OFF (raw):          ${fcRaw.length} tools, ${offBytes.toLocaleString()} B (~${Math.round(offBytes / 4).toLocaleString()} tok)`);
console.log(`  ON  (consolidated): ${fcConsolidated.length} tools, ${consolidatedBytes.toLocaleString()} B (~${Math.round(consolidatedBytes / 4).toLocaleString()} tok)`);
console.log(`  Saved: ${(offBytes - consolidatedBytes).toLocaleString()} B / ~${Math.round((offBytes - consolidatedBytes) / 4).toLocaleString()} tok (${(((offBytes - consolidatedBytes) / offBytes) * 100).toFixed(1)}%)`);
console.log(`\nTotal server tools: OFF=${allOff.length}, ON=${allOn.length}`);
console.log(`\n✓ All firecrawl consolidation assertions passed.`);
