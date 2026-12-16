import type { Tool } from "@modelcontextprotocol/sdk/types.js";
import { STATIC_TOOL_REGISTRY } from "./generated/tool-registry.js";

// ── Firecrawl family consolidation ───────────────────────────────────────────
// When consolidatedTools flag is ON, three firecrawl tool families are merged
// into single action-dispatched tools:
//   monitor  (8 tools) → firecrawl_monitor  (action: create|get|list|update|delete|run|checks|check)
//   agent    (2 tools) → firecrawl_agent    (action: start|status)
//   interact (2 tools) → firecrawl_interact (action: interact|stop)
//
// The 9 remaining firecrawl tools (scrape, crawl, search, search_feedback,
// check_crawl_status, extract, map) are kept as-is.
//
// Progressive disclosure: tools/list returns compact descriptions only.
// tools/call with action="help" returns full per-action documentation derived
// from STATIC_TOOL_REGISTRY at call time (no hand-maintained copy).

// Maps consolidated tool name (unprefixed) → action → upstream tool name
export const FIRECRAWL_ACTION_MAP: Record<string, Record<string, string>> = {
  firecrawl_monitor: {
    create:  "firecrawl_monitor_create",
    get:     "firecrawl_monitor_get",
    list:    "firecrawl_monitor_list",
    update:  "firecrawl_monitor_update",
    delete:  "firecrawl_monitor_delete",
    run:     "firecrawl_monitor_run",
    checks:  "firecrawl_monitor_checks",
    check:   "firecrawl_monitor_check",
  },
  firecrawl_agent: {
    start:   "firecrawl_agent",
    status:  "firecrawl_agent_status",
  },
  firecrawl_interact: {
    interact: "firecrawl_interact",
    stop:     "firecrawl_interact_stop",
  },
};

// Compact (list-time) tool definitions — descriptions intentionally short.
// strategy is NOT baked in here; injectStrategyParam adds it via exposeProviderTools.
export const FIRECRAWL_CONSOLIDATED_TOOLS: Tool[] = [
  {
    name: "firecrawl_monitor",
    description:
      "CRUD and run operations on Firecrawl web-change monitors. " +
      "action=create|get|list|update|delete|run|checks|check. " +
      "Pass action=\"help\" to get full per-action documentation.",
    inputSchema: {
      type: "object",
      properties: {
        action: {
          type: "string",
          enum: ["create", "get", "list", "update", "delete", "run", "checks", "check", "help"],
        },
        id:          { type: "string" },
        checkId:     { type: "string" },
        body:        { type: "object", additionalProperties: {} },
        page:        { type: "string" },
        pages:       { type: "array", items: { type: "string" } },
        goal:        { type: "string" },
        name:        { type: "string" },
        scheduleText:{ type: "string" },
        timezone:    { type: "string" },
        email:       { type: "string" },
        includeDiffs:{ type: "boolean" },
        webhookUrl:  { type: "string" },
        limit:       { type: "integer", exclusiveMinimum: 0 },
        offset:      { type: "integer", minimum: 0 },
        skip:        { type: "integer", minimum: 0 },
        pageStatus:  { type: "string", enum: ["same", "new", "changed", "removed", "error"] },
        status:      { type: "string", enum: ["queued", "running", "completed", "failed", "partial", "skipped_overlap"] },
      },
      required: ["action"],
      additionalProperties: false,
    },
  },
  {
    name: "firecrawl_agent",
    description:
      "Autonomous web research agent. " +
      "action=start (requires prompt) to launch; action=status (requires id) to poll results. " +
      "Pass action=\"help\" to get full per-action documentation.",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["start", "status", "help"] },
        prompt: { type: "string", minLength: 1, maxLength: 10000 },
        id:     { type: "string" },
        urls:   { type: "array", items: { type: "string", format: "uri" } },
        schema: { type: "object", additionalProperties: {} },
      },
      required: ["action"],
      additionalProperties: false,
    },
  },
  {
    name: "firecrawl_interact",
    description:
      "Interact with a live browser session. " +
      "action=interact (scrapeId required) to run commands; action=stop to free the session. " +
      "Pass action=\"help\" to get full per-action documentation.",
    inputSchema: {
      type: "object",
      properties: {
        action:   { type: "string", enum: ["interact", "stop", "help"] },
        scrapeId: { type: "string" },
        prompt:   { type: "string" },
        code:     { type: "string" },
        language: { type: "string", enum: ["bash", "python", "node"] },
        timeout:  { type: "number", minimum: 1, maximum: 300 },
      },
      required: ["action"],
      additionalProperties: false,
    },
  },
];

// Set of upstream tool names that are replaced by consolidated tools
const FIRECRAWL_REPLACED_UPSTREAM = new Set<string>(
  Object.values(FIRECRAWL_ACTION_MAP).flatMap((m) => Object.values(m)),
);

// Set of consolidated tool names (unprefixed)
const FIRECRAWL_CONSOLIDATED_NAMES = new Set(
  FIRECRAWL_CONSOLIDATED_TOOLS.map((t) => t.name),
);

/**
 * Build the per-action help text for a consolidated firecrawl tool.
 * Derives descriptions from STATIC_TOOL_REGISTRY so generate:tools drift
 * automatically updates the help output.
 */
function buildFirecrawlHelpText(consolidatedToolName: string): string {
  const actionMap = FIRECRAWL_ACTION_MAP[consolidatedToolName];
  if (!actionMap) return `No help available for ${consolidatedToolName}.`;

  const fcTools = STATIC_TOOL_REGISTRY["firecrawl"]?.tools ?? [];
  const toolByName = new Map(fcTools.map((t) => [t.name, t]));

  const lines: string[] = [
    `=== ${consolidatedToolName} — full action documentation ===`,
    "",
  ];

  for (const [action, upstreamName] of Object.entries(actionMap)) {
    const upstream = toolByName.get(upstreamName);
    lines.push(`--- action="${action}" → upstream: ${upstreamName} ---`);
    if (upstream) {
      // Full upstream description
      lines.push(upstream.description?.trim() ?? "(no description)");
      // Required fields
      const req = upstream.inputSchema?.required ?? [];
      if (req.length > 0) {
        lines.push(`Required: ${req.join(", ")}`);
      }
      // Key properties (names + types only, no descriptions — keep compact)
      const props = upstream.inputSchema?.properties ?? {};
      const propSummary = Object.entries(props)
        .filter(([k]) => k !== "strategy")
        .map(([k, v]) => {
          const vObj = v as Record<string, unknown>;
          const type = vObj.type ?? "any";
          const enumVals = vObj.enum ? ` (${(vObj.enum as unknown[]).join("|")})` : "";
          return `  ${k}: ${type}${enumVals}`;
        })
        .join("\n");
      if (propSummary) {
        lines.push("Properties:");
        lines.push(propSummary);
      }
    } else {
      lines.push("(upstream tool not found in registry)");
    }
    lines.push("");
  }

  return lines.join("\n");
}

/**
 * Replace the 12 upstream firecrawl tools (monitor×8, agent×2, interact×2)
 * with 3 consolidated tools, keeping the remaining 7 tools unchanged.
 * Input: already-prefixed + strategy-injected tools from exposeProviderTools.
 */
export function buildFirecrawlConsolidatedTools(rawTools: Tool[]): Tool[] {
  // Keep tools that are NOT replaced by consolidation
  const kept = rawTools.filter((t) => {
    const parsed = unprefixToolName(t.name);
    if (!parsed || parsed.provider !== "firecrawl") return true;
    return !FIRECRAWL_REPLACED_UPSTREAM.has(parsed.toolName);
  });

  // Add consolidated tools (prefix + strategy-inject same as exposeProviderTools)
  const consolidated = FIRECRAWL_CONSOLIDATED_TOOLS.map((t) => ({
    ...t,
    name: prefixToolName("firecrawl", t.name),
    inputSchema: injectStrategyParam(t.inputSchema),
  }));

  return [...kept, ...consolidated];
}

/**
 * Route a consolidated firecrawl tool call to the upstream tool name and args.
 *
 * Returns null if toolName is not a consolidated firecrawl tool (caller falls
 * through to existing unprefixToolName routing — legacy prefixed calls work).
 *
 * Returns { upstreamToolName, upstreamArgs, isHelp } where:
 *   isHelp=true  → caller should return help text, NOT call upstream
 *   isHelp=false → caller should call upstream with upstreamToolName/upstreamArgs
 *
 * Throws if action is missing or unknown (model error).
 */
export function routeFirecrawlConsolidatedCall(
  toolName: string,
  args: Record<string, unknown>,
): {
  upstreamToolName: string;
  upstreamArgs: Record<string, unknown>;
  isHelp: boolean;
  helpText?: string;
} | null {
  const parsed = unprefixToolName(toolName);
  if (!parsed || parsed.provider !== "firecrawl") return null;
  if (!FIRECRAWL_CONSOLIDATED_NAMES.has(parsed.toolName)) return null;

  const consolidatedName = parsed.toolName;
  const actionMap = FIRECRAWL_ACTION_MAP[consolidatedName];
  // actionMap is always defined here because FIRECRAWL_CONSOLIDATED_NAMES
  // only contains names that are keys in FIRECRAWL_ACTION_MAP

  const action = args.action as string | undefined;

  // help action or missing/invalid action → return full docs, no upstream call
  if (!action || action === "help" || !actionMap[action]) {
    const helpText = buildFirecrawlHelpText(consolidatedName);
    const prefix =
      !action
        ? `Missing required 'action' field for ${consolidatedName}.\n\n`
        : action !== "help"
          ? `Unknown action '${action}' for ${consolidatedName}.\n\n`
          : "";
    return {
      upstreamToolName: consolidatedName,
      upstreamArgs: {},
      isHelp: true,
      helpText: prefix + helpText,
    };
  }

  const upstreamToolName = actionMap[action]!;
  // Strip 'action' field; pass everything else verbatim
  const { action: _action, ...upstreamArgs } = args;

  return { upstreamToolName, upstreamArgs, isHelp: false };
}

const STRATEGY_PROPERTY = {
  type: "string",
  enum: ["round-robin", "priority", "random"],
  description:
    "Key rotation strategy for this call. Overrides provider default.",
};

export function prefixToolName(provider: string, toolName: string): string {
  return `${provider}__${toolName}`;
}

export function unprefixToolName(
  prefixedName: string,
): { provider: string; toolName: string } | null {
  const idx = prefixedName.indexOf("__");
  if (idx === -1) return null;

  return {
    provider: prefixedName.slice(0, idx),
    toolName: prefixedName.slice(idx + 2),
  };
}

export function injectStrategyParam(
  schema: Tool["inputSchema"],
): Tool["inputSchema"] {
  return {
    ...schema,
    properties: {
      ...schema.properties,
      strategy: STRATEGY_PROPERTY,
    },
  };
}

export function getStaticProviderTools(provider: string): Tool[] {
  return STATIC_TOOL_REGISTRY[provider]?.tools ?? [];
}

export function exposeProviderTools(provider: string, tools: Tool[]): Tool[] {
  return tools.map((tool) => ({
    ...tool,
    name: prefixToolName(provider, tool.name),
    inputSchema: injectStrategyParam(tool.inputSchema),
  }));
}

// ── Tool-definition diet ──────────────────────────────────────────────────────
// Trims verbose descriptions and non-functional schema annotations from tool
// definitions to reduce context footprint. Applied at tools/list exposure time
// when consolidatedTools flag is ON.
//
// What is KEPT (never changed):
//   - tool name, property names, types, required arrays, enums
//   - additionalProperties, format, minLength, maxLength, minimum, maximum
//   - first sentence of tool description (for model tool-selection)
//
// What is STRIPPED:
//   - verbose multi-paragraph tool descriptions (truncated to first sentence)
//   - property-level description fields (verbose, rarely needed for routing)
//   - annotations object (title, readOnlyHint, etc. — non-functional)
//   - $schema meta-annotation
//   - default values on properties (not needed for routing)

function trimDescription(desc: string | undefined): string | undefined {
  if (!desc) return desc;
  // Take first non-empty sentence (up to first ". " or "\n" or 120 chars)
  const trimmed = desc.trim();
  // Find first sentence boundary
  const sentenceEnd = trimmed.search(/[.!?](\s|$)/);
  if (sentenceEnd !== -1 && sentenceEnd < 200) {
    return trimmed.slice(0, sentenceEnd + 1).trim();
  }
  // No sentence boundary found — truncate at 120 chars
  if (trimmed.length > 120) {
    return trimmed.slice(0, 120).trimEnd() + "…";
  }
  return trimmed;
}

function dietSchema(schema: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(schema)) {
    // Drop non-functional annotations
    if (key === "$schema" || key === "annotations") continue;

    if (key === "properties" && value && typeof value === "object") {
      // Recurse into properties, stripping per-property descriptions
      const props: Record<string, unknown> = {};
      for (const [propName, propSchema] of Object.entries(
        value as Record<string, unknown>,
      )) {
        if (propSchema && typeof propSchema === "object") {
          const { description: _desc, ...rest } = propSchema as Record<
            string,
            unknown
          >;
          // Recurse for nested objects (e.g. nested schemas)
          props[propName] = dietSchema(rest as Record<string, unknown>);
        } else {
          props[propName] = propSchema;
        }
      }
      result[key] = props;
    } else if (
      key === "items" &&
      value &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      result[key] = dietSchema(value as Record<string, unknown>);
    } else {
      result[key] = value;
    }
  }

  return result;
}

/**
 * Apply the tool-definition diet to a list of tools.
 * When the consolidatedTools flag is ON, this trims verbose descriptions and
 * non-functional schema annotations to reduce context footprint.
 * Tool names, property names, types, required arrays, and enums are NEVER changed.
 * Default OFF produces byte-identical output to today.
 */
export function applyDefinitionDiet(tools: Tool[]): Tool[] {
  return tools.map((tool) => {
    const { annotations: _annotations, ...toolRest } = tool as Tool & {
      annotations?: unknown;
    };
    return {
      ...toolRest,
      description: trimDescription(tool.description),
      inputSchema: dietSchema(
        tool.inputSchema as Record<string, unknown>,
      ) as Tool["inputSchema"],
    };
  });
}
