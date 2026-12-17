# Search MCP Rotator

<p align="center">
  <img src="https://raw.githubusercontent.com/sahilchouksey/search-mcp-rotator/main/poster.png" alt="Search MCP Rotator" width="100%" />
</p>

A local MCP proxy that transparently rotates API keys across search providers. When a key is rate-limited, exhausted, or errors, it automatically switches the next key and retries — invisible to the MCP client. Supports remote HTTP MCP providers and local stdio MCP providers.

---

## Quick Start

### Step 1 — Add your API keys

Run the interactive setup CLI to select providers and enter your keys:

```bash
npx search-mcp-rotator --setup
```

The wizard walks through each provider, lets you paste multiple keys at once (comma-separated), and writes config to `~/.config/search-mcp-rotator/config.json` automatically.

> Press `Ctrl+O` on any provider screen to open its API key dashboard in your browser.

### Step 2 — Add to your MCP client

One entry covers all your configured providers.

#### OpenCode — `~/.config/opencode/opencode.json`

```json
{
  "mcp": {
    "search": {
      "type": "local",
      "command": ["npx", "-y", "search-mcp-rotator@latest"],
      "enabled": true,
      "timeout": 60000
    }
  },
  // Top-level key (applies to ALL MCP servers, not per-server):
  // extends the timeout for tool-call execution.
  "experimental": {
    "mcp_timeout": 300000
  }
}
```

> `timeout` (per-server, 60 s) governs tool discovery; the top-level
> `experimental.mcp_timeout` (300 s) governs tool-call execution. Both are
> safe upper bounds: per-provider discovery is capped at ~12 s internally,
> so `tools/list` returns from the bundled static registry in ~1–2 ms
> without ever waiting on a slow upstream.

#### Pi agent — `~/.pi/agent/mcp.json`

```json
{
  "mcpServers": {
    "search": {
      "command": "npx",
      "args": ["-y", "search-mcp-rotator@latest"],
      "lifecycle": "lazy"
    }
  }
}
```

> No `--config` flag needed — reads from `~/.config/search-mcp-rotator/config.json` automatically. Restart your client after editing.

> Tools are exposed as `{provider}__{toolname}` (e.g. `exa__web_search_exa`, `tavily__web_search`).

---

## Supported Providers

| Provider        | Auth Pattern  | Specialty                                       |
| --------------- | ------------- | ----------------------------------------------- |
| **Exa**         | Bearer header | Neural/semantic web search, code search         |
| **Firecrawl**   | Bearer header | Web scraping, deep crawl, structured extraction |
| **Linkup**      | Bearer header | Real-time web search, source-cited answers      |
| **Bright Data** | Bearer header | 40+ scraping tools, Google SERP                 |
| **Olostep**     | Bearer header | Search + extract + AI answers with citations    |
| **Tavily**      | Query param   | Real-time web search, extract, map, crawl       |
| **Dappier**     | Query param   | Real-time news, finance, sports, weather        |
| **Parallel**    | Custom header | Highest-accuracy general web search             |
| **CiteRocket**  | Stdio + env   | Reddit search, posts, comments, subreddits, users |
| **Apify**       | Bearer header | 3,000+ scrapers (Actors), web search/fetch, storage, runs |

---

## Features

- **Transparent Key Rotation** — automatic failover between API keys
- **Multi-Provider Support** — 10 providers, HTTP auth patterns and stdio env injection handled automatically
- **Flexible Rotation Strategies** — round-robin, priority, random per tool call
- **Circuit Breaker** — prevents cascading failures
- **Configurable Cooldowns** — smart recovery timing per provider
- **Bulk Key Entry** — paste comma-separated keys during setup
- **Tool-Definition Diet** — opt-in context compression (saves ~60% of `tools/list` tokens, calling behaviour unchanged)

---

## Tool-Definition Diet (Context Compression)

OpenCode and similar eager-loading clients inject the full `tools/list` response into the model context on every session. With 114 tools across 10 providers the default payload is **~308 KB / ~77 k tokens**. The tool-definition diet trims verbose descriptions and non-functional schema annotations at `tools/list` exposure time, reducing this to **~162 KB / ~40 k tokens** — a **~48% saving** — while keeping the AI contract byte-identical:

| What is kept (never changed) | What is stripped |
|---|---|
| All 114 tool names (`provider__toolname`) | Verbose multi-paragraph tool descriptions (truncated to first sentence) |
| All property names, types, required arrays, enums | Per-property `description` fields |
| `additionalProperties`, `format`, `minLength`, `maxLength` | `annotations` object (title, readOnlyHint, etc.) |
| Upstream routing, key rotation, retry logic | `$schema` meta-annotation |

The model calls tools **exactly as it does today** — same names, same arguments, same results.

### Per-provider savings

| Provider | Tools | OFF (bytes) | ON (bytes) | Saved |
|---|---|---|---|---|
| apify | 47 | 192,147 | 113,089 | 41.1% |
| brightdata | 5 | 4,500 | 2,402 | 46.6% |
| citerocket | 14 | 8,578 | 5,058 | 41.0% |
| dappier | 8 | 9,098 | 4,573 | 49.7% |
| exa | 2 | 2,467 | 803 | 67.5% |
| firecrawl | 19 | 52,311 | 15,663 | **70.1%** |
| linkup | 2 | 4,285 | 1,761 | 58.9% |
| olostep | 10 | 12,938 | 6,069 | 53.1% |
| parallel | 2 | 12,273 | 8,147 | 33.6% |
| tavily | 5 | 9,747 | 4,202 | 56.9% |
| **Total** | **114** | **308,245** | **161,668** | **47.6%** |

Firecrawl dominates the savings (19 tools with very long descriptions). Parallel's savings are lower (33.6%) because its schema structure is larger relative to its descriptions.

### Enabling the diet

**Option A — env var (no config file edit needed, recommended for opencode.json):**

```jsonc
// ~/.config/opencode/opencode.json
{
  "mcp": {
    "search": {
      "type": "local",
      "command": ["npx", "-y", "search-mcp-rotator@latest"],
      "enabled": true,
      "timeout": 60000,
      "environment": {
        "MCP_ROTATOR_CONSOLIDATED_TOOLS": "1"
      }
    }
  }
}
```

**Option B — config file:**

```json
{
  "logLevel": "info",
  "consolidatedTools": true,
  "providers": { ... }
}
```

**Precedence:** env var wins over config file when both are set. The flag is `false` by default — omitting it produces byte-identical output to previous versions.

---

## Firecrawl Tool Consolidation (Additional Context Savings)

When `consolidatedTools` is ON, three Firecrawl tool families are further merged into single action-dispatched tools, reducing Firecrawl from **19 → 10 tools** and saving an additional **~75.6%** of the Firecrawl payload:

| Family | OFF tools | ON tools | Upstream tools replaced |
|---|---|---|---|
| monitor | 8 | 1 (`firecrawl__firecrawl_monitor`) | monitor_create/get/list/update/delete/run/checks/check |
| agent | 2 | 1 (`firecrawl__firecrawl_agent`) | firecrawl_agent, firecrawl_agent_status |
| interact | 2 | 1 (`firecrawl__firecrawl_interact`) | firecrawl_interact, firecrawl_interact_stop |
| search, scrape, crawl, map, extract, check_crawl_status, search_feedback | 7 | 7 | (unchanged) |

### Calling consolidated tools

Each consolidated tool requires an `action` field:

```json
// List all monitors
{ "name": "firecrawl__firecrawl_monitor", "arguments": { "action": "list" } }

// Start an agent research job
{ "name": "firecrawl__firecrawl_agent", "arguments": { "action": "start", "prompt": "Find the founders of Firecrawl" } }

// Poll agent status
{ "name": "firecrawl__firecrawl_agent", "arguments": { "action": "status", "id": "<job-id>" } }

// Interact with a live browser session
{ "name": "firecrawl__firecrawl_interact", "arguments": { "action": "interact", "scrapeId": "<id>", "prompt": "Click the first result" } }
```

### Progressive disclosure — `action="help"`

The consolidated tools carry only a compact description at `tools/list` time. To load the **full upstream documentation** for any family (complete arg docs, examples, required fields), call the tool with `action="help"`:

```json
{ "name": "firecrawl__firecrawl_agent", "arguments": { "action": "help" } }
```

This returns `isError: false` with the complete per-action documentation derived from the live registry — no upstream API call is made. The model can call `action="help"` before using a family it hasn't seen before, loading full context only when needed.

### Legacy call compatibility

Legacy prefixed calls (e.g. `firecrawl__firecrawl_monitor_create`) continue to work in consolidated mode — they fall through to the existing routing path unchanged.

### Total savings with consolidation ON

| Mode | Firecrawl tools | Firecrawl bytes | Total tools | Total bytes |
|---|---|---|---|---|
| OFF (default) | 19 | 52,311 | 114 | 308,245 |
| ON (diet only) | 19 | 15,663 | 114 | 161,668 |
| ON (diet + consolidation) | **10** | **~12,741** | **105** | **~158,746** |

---

## Manual Configuration

Prefer editing config directly instead of `--setup`? Copy the example and add your keys:

```bash
cp config.example.json ~/.config/search-mcp-rotator/config.json
```

```json
{
  "logLevel": "info",
  "providers": {
    "exa": {
      "enabled": true,
      "url": "https://mcp.exa.ai/mcp",
      "authPattern": "bearer",
      "keys": ["your_exa_key_1", "your_exa_key_2"],
      "strategy": "round-robin",
      "cooldownMs": 60000
    },
    "citerocket": {
      "enabled": true,
      "transport": "stdio",
      "command": "npx",
      "args": ["-y", "@citerocket/reddit-mcp@0.1.0"],
      "keyEnvVar": "CITEROCKET_API_KEY",
      "keys": ["cite_live_your_key"],
      "strategy": "round-robin",
      "cooldownMs": 60000
    },
    "apify": {
      "enabled": true,
      "url": "https://mcp.apify.com/?tools=actors,docs,runs,storage,apify/web-search,apify/web-fetch&telemetry-enabled=false",
      "authPattern": "bearer",
      "keys": ["apify_api_your_key"],
      "strategy": "round-robin",
      "cooldownMs": 60000
    }
  }
}
```

Providers default to `"transport": "http"` when omitted. For `"transport": "stdio"`, the rotator spawns `command` + `args` and injects the active key into `keyEnvVar` for each key rotation.

> **Apify tool selection:** the `?tools=` query parameter **replaces** the
> upstream default tool set — list every category you want. The example above
> loads a common subset; trim or extend it as needed, e.g. add
> `tasks,schedules,builds,versions,api,get-actor-list` for the full 47-tool
> surface. Keep `telemetry-enabled=false` to opt out of Apify's usage
> telemetry.

Keys can also be set via environment variables:

```bash
export EXA_KEYS="key1,key2,key3"
export FIRECRAWL_KEYS="key1,key2"
export CITEROCKET_KEYS="cite_live_key1,cite_live_key2"
export APIFY_KEYS="apify_api_key1,apify_api_key2"
```

---

## Rotation Strategies

Every tool call accepts an optional `strategy` parameter:

| Strategy                | Behavior                                         |
| ----------------------- | ------------------------------------------------ |
| `round-robin` (default) | Distribute requests evenly across keys           |
| `priority`              | Always use first healthy key, fallback to others |
| `random`                | Random key selection                             |

---

## Architecture

```
      MCP Client (OpenCode / Pi / etc.)
                      │ stdio transport
                      ▼
┌───────────────────────────────────────────┐
│  Search MCP Rotator — local stdio proxy   │
│                                           │
│ KeyPool per provider [k1, k2, k3, ...]    │
│ activeIdx = 0   degraded: Map<key, until> │
│                                           │
│ 1. pick active key (round-robin/priority) │
│ 2. inject key: bearer / queryparam /      │
│    customheader / stdio env (keyEnvVar)   │
│ 3. forward upstream (HTTP or child stdio) │
│ 4. on rate-limit: mark degraded, rotate   │
│    key, retry — invisible to the client   │
│                                           │
│ 10 providers: exa, firecrawl, tavily,     │
│ linkup, brightdata, olostep, dappier,     │
│ parallel, citerocket, apify               │
└───────────────────────────────────────────┘
                      │ HTTP (Streamable HTTP) or stdio (child process)
                      ▼
        Remote or local MCP Provider
```

---

## Development

```bash
npm install
npm run build
npm run dev -- --provider=exa   # watch mode
npm run typecheck
```

### Static Tool Registry

The package ships a generated snapshot of upstream MCP tool schemas so client `tools/list` can return immediately without connecting to every provider on startup. Tool execution still connects to the live upstream provider and uses the normal key rotation/retry logic.

Regenerate the registry from your configured providers:

```bash
npm run generate:tools
```

To add/refresh one provider without touching the other snapshots:

```bash
node scripts/generate-tool-registry.mjs --merge --provider=citerocket
```

Check whether live provider schemas drifted from the committed snapshot:

```bash
npm run check:tools
```

Run `generate:tools`, review the diff, then rebuild before publishing when providers add, remove, or change tools.

---

## License

MIT
