import assert from "node:assert/strict";

import { ExhaustionDetector, extractCooldown } from "../dist/detector.js";

const wrapped402 = {
  isError: true,
  message: "Tool execution failed",
  mcpResultText: "Tool execution failed: Request failed with status code 402",
  toolErrorText: "Tool execution failed: Request failed with status code 402",
};

for (const provider of [
  "exa",
  "firecrawl",
  "brightdata",
  "olostep",
  "dappier",
  "parallel",
]) {
  assert.equal(
    new ExhaustionDetector(provider).isExhausted(wrapped402),
    true,
    `${provider} should rotate on wrapped 402`,
  );
}

for (const provider of ["tavily", "linkup"]) {
  assert.equal(
    new ExhaustionDetector(provider).isExhausted(wrapped402),
    false,
    `${provider} should not rotate on wrapped 402`,
  );
}

assert.equal(
  new ExhaustionDetector("firecrawl").isExhausted({
    isError: true,
    mcpResultText: "Request failed with status code 408",
  }),
  false,
  "firecrawl should not rotate hard wrapped 408",
);

assert.equal(
  new ExhaustionDetector("tavily").isExhausted({
    isError: true,
    mcpResultText: "Request failed with status code 432",
  }),
  true,
  "tavily should rotate wrapped 432 usage limit",
);

assert.equal(
  new ExhaustionDetector("linkup").isExhausted({
    isError: true,
    mcpResultText: "Request failed with status code 429",
  }),
  true,
  "linkup should rotate wrapped 429",
);

assert.equal(
  extractCooldown({ headers: { "x-ratelimit-reset": "2" } }, "linkup", 60_000),
  2_000,
  "linkup x-ratelimit-reset is a seconds duration",
);

// CiteRocket's MCP server strips HTTP status/headers and returns only the body
// text in content[0].text, so the detector must match the documented body text.
const citeRocket = new ExhaustionDetector("citerocket");

assert.equal(
  citeRocket.isExhausted({
    isError: true,
    mcpResultText:
      '{"error":"QPS limit exceeded - slow down or upgrade your plan","code":"QPS_LIMIT_EXCEEDED","qpsLimit":2}',
  }),
  false,
  "citerocket QPS limit is account-wide; surface it instead of rotating keys",
);

assert.equal(
  citeRocket.isExhausted({
    isError: true,
    mcpResultText: '{"error":"Invalid token"}',
  }),
  true,
  "citerocket should rotate on invalid token 403 body",
);

assert.equal(
  citeRocket.isExhausted({
    isError: true,
    mcpResultText: '{"error":"Missing Bearer token"}',
  }),
  true,
  "citerocket should rotate on missing bearer token 401 body",
);

assert.equal(
  citeRocket.isExhausted({
    isError: true,
    mcpResultText: '{"error":"q is required"}',
  }),
  false,
  "citerocket should not rotate on input validation 400 body",
);

assert.equal(
  citeRocket.isExhausted({
    isError: true,
    mcpResultText: "Error: fetch failed",
  }),
  false,
  "citerocket should not rotate on transient fetch error",
);

// CiteRocket documents 402 "Insufficient credits" with an ErrorResponse body
// whose `error`/`code` strings are not pinned, so accept the common variants.
const creditBodies = [
  '{"error":"Insufficient credits"}',
  '{"error":"Insufficient credits","code":"INSUFFICIENT_CREDITS"}',
  '{"error":"insufficient_credits"}',
  '{"error":"Credits exhausted","code":"CREDITS_EXHAUSTED"}',
  '{"error":"credits_exhausted"}',
  '{"error":"No credits remaining"}',
  '{"error":"Out of credits"}',
  '{"error":"Payment required","code":"PAYMENT_REQUIRED"}',
];

for (const body of creditBodies) {
  assert.equal(
    citeRocket.isExhausted({ isError: true, mcpResultText: body }),
    true,
    `citerocket should rotate on credit exhaustion body: ${body}`,
  );
  assert.equal(
    extractCooldown({ isError: true, mcpResultText: body }, "citerocket", 60_000),
    60 * 60 * 1000,
    `citerocket credit exhaustion cooldown should be one hour: ${body}`,
  );
}

assert.equal(
  citeRocket.isExhausted({ statusCode: 402 }),
  true,
  "citerocket should rotate on a direct 402 response",
);

assert.equal(
  extractCooldown({ statusCode: 402 }, "citerocket", 60_000),
  60 * 60 * 1000,
  "citerocket direct 402 cooldown should be one hour",
);

assert.equal(
  citeRocket.isExhausted({
    isError: true,
    mcpResultText:
      '{"error":{"code":"route_not_found","message":"The requested endpoint does not exist."}}',
  }),
  false,
  "citerocket should not rotate on a 404 route_not_found body",
);

assert.equal(
  extractCooldown(
    { isError: true, mcpResultText: '{"error":"Invalid token"}' },
    "citerocket",
    60_000,
  ),
  365 * 24 * 60 * 60 * 1000,
  "citerocket invalid token cooldown should be one year",
);

// Apify MCP (mcp.apify.com): verified live contract.
// - 401 invalid_token / no token -> rotate key, 1 year cooldown
// - 402 platform credits exhausted -> rotate key, 1 hour cooldown
// - 429 code -32050 "Rate limit exceeded" data.retryAfter -> account-wide
//   (20 req/s per user), surfaced to the caller with the retryAfter cooldown,
//   never rotated
const apify = new ExhaustionDetector("apify");

assert.equal(
  apify.isExhausted({
    statusCode: 401,
    body: '{"error":"invalid_token","error_description":"Missing or invalid access token."}',
  }),
  true,
  "apify should rotate on 401 invalid_token",
);

assert.equal(
  extractCooldown(
    {
      statusCode: 401,
      body: '{"error":"invalid_token","error_description":"Missing or invalid access token."}',
    },
    "apify",
    60_000,
  ),
  365 * 24 * 60 * 60 * 1000,
  "apify 401 invalid_token cooldown should be one year",
);

assert.equal(
  apify.isExhausted({ isError: true, mcpResultText: '{"error":"invalid_token"}' }),
  true,
  "apify should rotate on invalid_token body without status",
);

assert.equal(
  apify.isExhausted({ statusCode: 402 }),
  true,
  "apify should rotate on a direct 402 response",
);

assert.equal(
  extractCooldown({ statusCode: 402 }, "apify", 60_000),
  60 * 60 * 1000,
  "apify 402 credits exhausted cooldown should be one hour",
);

assert.equal(
  apify.isExhausted({
    isError: true,
    mcpResultText: "Insufficient credits to run this Actor",
  }),
  true,
  "apify should rotate on insufficient credits body",
);

assert.equal(
  apify.isExhausted({
    isError: true,
    mcpResultText:
      '{"jsonrpc":"2.0","error":{"code":-32050,"message":"Rate limit exceeded","data":{"retryAfter":1}}}',
  }),
  false,
  "apify 429 rate limit is account-wide; surface it instead of rotating keys",
);

assert.equal(
  extractCooldown(
    {
      isError: true,
      mcpResultText:
        '{"jsonrpc":"2.0","error":{"code":-32050,"message":"Rate limit exceeded","data":{"retryAfter":1}}}',
    },
    "apify",
    60_000,
  ),
  1_000,
  "apify 429 cooldown should honor the embedded retryAfter seconds",
);

assert.equal(
  apify.isExhausted({
    isError: true,
    mcpResultText:
      "Actor 'definitely/not-exist-actor-xyz' was not found.\nPlease verify Actor ID or name format",
  }),
  false,
  "apify should not rotate on actor-not-found input error",
);

assert.equal(
  apify.isExhausted({
    isError: true,
    mcpResultText:
      'Invalid arguments for tool "call-actor".\nValidation errors: root: must have required property \'actor\'.',
  }),
  false,
  "apify should not rotate on input validation errors",
);

assert.equal(
  apify.isExhausted({ isError: true, mcpResultText: "Error: fetch failed" }),
  false,
  "apify should not rotate on transient fetch error",
);

console.log("detector regression tests passed");
