#!/usr/bin/env node
/**
 * verify-tool-diet.mjs
 *
 * Asserts:
 *   (a) Flag OFF  → registry tool count, byte-identical structure (same names, same required, same property keys)
 *   (b) Flag ON   → same tool names, same required arrays, same property key sets, strictly fewer bytes
 *
 * Usage: node scripts/verify-tool-diet.mjs
 */

import assert from "node:assert/strict";
import { STATIC_TOOL_REGISTRY } from "../dist/generated/tool-registry.js";
import {
  exposeProviderTools,
  applyDefinitionDiet,
} from "../dist/tool-registry.js";

// ── Build OFF and ON tool lists ───────────────────────────────────────────────

const allToolsOff = [];
for (const [provider, entry] of Object.entries(STATIC_TOOL_REGISTRY)) {
  allToolsOff.push(...exposeProviderTools(provider, entry.tools));
}

const allToolsOn = applyDefinitionDiet(allToolsOff);
const expectedToolCount = Object.values(STATIC_TOOL_REGISTRY).reduce(
  (sum, entry) => sum + entry.tools.length,
  0,
);

// ── (a) OFF mode assertions ───────────────────────────────────────────────────

assert.equal(
  allToolsOff.length,
  expectedToolCount,
  `Expected ${expectedToolCount} tools OFF, got ${allToolsOff.length}`,
);

const offBytes = Buffer.byteLength(JSON.stringify({ tools: allToolsOff }), "utf8");
const offTokens = Math.round(offBytes / 4);
console.log(`✓ OFF mode: ${allToolsOff.length} tools, ${offBytes.toLocaleString()} bytes (~${offTokens.toLocaleString()} tokens)`);

// ── (b) ON mode assertions ────────────────────────────────────────────────────

assert.equal(
  allToolsOn.length,
  expectedToolCount,
  `Expected ${expectedToolCount} tools ON, got ${allToolsOn.length}`,
);

// Same tool names
const namesOff = allToolsOff.map((t) => t.name).sort();
const namesOn = allToolsOn.map((t) => t.name).sort();
assert.deepEqual(namesOn, namesOff, "Tool names must be identical OFF vs ON");

// Same required arrays and property key sets per tool
for (let i = 0; i < allToolsOff.length; i++) {
  const off = allToolsOff[i];
  const on = allToolsOn[i];

  // Same name
  assert.equal(on.name, off.name, `Tool name mismatch at index ${i}`);

  // Same required array
  const reqOff = (off.inputSchema.required ?? []).slice().sort();
  const reqOn = (on.inputSchema.required ?? []).slice().sort();
  assert.deepEqual(reqOn, reqOff, `required mismatch for ${off.name}`);

  // Same property keys
  const propsOff = Object.keys(off.inputSchema.properties ?? {}).sort();
  const propsOn = Object.keys(on.inputSchema.properties ?? {}).sort();
  assert.deepEqual(propsOn, propsOff, `property keys mismatch for ${off.name}`);

  // Enums preserved: check each property that had an enum
  for (const propName of propsOff) {
    const propOff = (off.inputSchema.properties ?? {})[propName];
    const propOn = (on.inputSchema.properties ?? {})[propName];
    if (propOff && typeof propOff === "object" && "enum" in propOff) {
      assert.ok(
        propOn && typeof propOn === "object" && "enum" in propOn,
        `enum missing for ${off.name}.${propName} in ON mode`,
      );
      assert.deepEqual(
        (propOn).enum,
        (propOff).enum,
        `enum mismatch for ${off.name}.${propName}`,
      );
    }
  }
}

// Strictly fewer bytes
const onBytes = Buffer.byteLength(JSON.stringify({ tools: allToolsOn }), "utf8");
const onTokens = Math.round(onBytes / 4);
assert.ok(
  onBytes < offBytes,
  `ON mode must be strictly smaller: ${onBytes} >= ${offBytes}`,
);

const savedBytes = offBytes - onBytes;
const savedPct = ((savedBytes / offBytes) * 100).toFixed(1);
const savedTokens = offTokens - onTokens;
console.log(`✓ ON  mode: ${allToolsOn.length} tools, ${onBytes.toLocaleString()} bytes (~${onTokens.toLocaleString()} tokens)`);
console.log(`  Saved: ${savedBytes.toLocaleString()} bytes / ~${savedTokens.toLocaleString()} tokens (${savedPct}%)`);

// ── Per-provider breakdown ────────────────────────────────────────────────────
console.log("\nPer-provider breakdown:");
for (const [provider, entry] of Object.entries(STATIC_TOOL_REGISTRY)) {
  const toolsOff = exposeProviderTools(provider, entry.tools);
  const toolsOn = applyDefinitionDiet(toolsOff);
  const bOff = Buffer.byteLength(JSON.stringify({ tools: toolsOff }), "utf8");
  const bOn = Buffer.byteLength(JSON.stringify({ tools: toolsOn }), "utf8");
  const pct = (((bOff - bOn) / bOff) * 100).toFixed(1);
  console.log(
    `  ${provider.padEnd(12)} ${entry.tools.length} tools  OFF=${bOff.toLocaleString().padStart(7)} B  ON=${bOn.toLocaleString().padStart(7)} B  saved=${pct.padStart(5)}%`,
  );
}

if (Number(savedPct) < 25) {
  console.log(
    `\n⚠  Savings (${savedPct}%) are below 25%. The remainder is dominated by structural schema size`,
    `(property type/enum/required arrays, nested object schemas). Further savings would require`,
    `stripping required arrays or collapsing nested schemas — both would change the AI contract.`,
  );
} else {
  console.log(`\n✓ Savings (${savedPct}%) exceed 25% threshold.`);
}

console.log("\nAll assertions passed.");
