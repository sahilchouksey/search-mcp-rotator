import type { Tool } from "@modelcontextprotocol/sdk/types.js";

export interface StaticProviderToolRegistryEntry {
  provider: string;
  url: string;
  generatedAt: string;
  toolCount: number;
  fingerprint: string;
  tools: Tool[];
}

export const STATIC_TOOL_REGISTRY_GENERATED_AT = "2026-12-17T12:11:41.637Z";

export const STATIC_TOOL_REGISTRY: Record<string, StaticProviderToolRegistryEntry> = {
  "apify": {
    "provider": "apify",
    "url": "https://mcp.apify.com/?tools=actors,docs,runs,storage,tasks,schedules,builds,versions,api,apify/web-search,apify/web-fetch,apify/rag-web-browser,report-problem,get-actor-list&telemetry-enabled=false",
    "generatedAt": "2026-12-17T12:11:41.637Z",
    "toolCount": 47,
    "fingerprint": "eb5d71fbc3ebce2c5ca611f8b17fdef1280fc8d5d33b76ef6809341e42b0a092",
    "tools": [
      {
        "name": "abort-actor-run",
        "title": "Abort Actor run",
        "description": "Abort an Actor run that is currently starting or running.\nFor runs with status SUCCEEDED, FAILED, ABORTING, ABORTED, or TIMED-OUT, this call has no effect.\nThe results will include the updated run details after the abort request.\n\nUSAGE:\n- Use when you need to stop a run that is taking too long or misconfigured.\n\nUSAGE EXAMPLES:\n- user_input: Abort run y2h7sK3Wc\n- user_input: Gracefully abort run y2h7sK3Wc",
        "inputSchema": {
          "type": "object",
          "properties": {
            "runId": {
              "type": "string",
              "minLength": 1,
              "maxLength": 17,
              "description": "The ID of the Actor run to abort."
            },
            "gracefully": {
              "description": "If true, the Actor run will abort gracefully with a 30-second timeout.",
              "type": "boolean"
            }
          },
          "required": [
            "runId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "runId": {
              "type": "string",
              "description": "Actor run ID"
            },
            "apifyConsoleUrl": {
              "type": "string",
              "description": "Personalized Apify Console link to the run; present only for Console sessions"
            },
            "actorId": {
              "type": "string",
              "description": "Stable Apify Actor ID from the run record"
            },
            "actorName": {
              "type": "string",
              "description": "\"username/actor-name\""
            },
            "status": {
              "type": "string",
              "description": "Run status: READY | RUNNING | TIMING-OUT | TIMED-OUT | ABORTING | ABORTED | SUCCEEDED | FAILED"
            },
            "statusMessage": {
              "type": "string",
              "description": "Pass-through from Apify run.statusMessage"
            },
            "exitCode": {
              "type": "number",
              "description": "Actor process exit code; populated for terminal states (especially FAILED)"
            },
            "startedAt": {
              "type": "string",
              "description": "ISO timestamp when the run started"
            },
            "finishedAt": {
              "type": "string",
              "description": "ISO timestamp when the run finished (terminal states only)"
            },
            "stats": {
              "type": "object",
              "description": "Run statistics",
              "properties": {
                "runTimeSecs": {
                  "type": "number"
                },
                "computeUnits": {
                  "type": "number"
                },
                "memMaxBytes": {
                  "type": "number"
                }
              }
            },
            "storages": {
              "type": "object",
              "description": "Dataset and key-value store metadata, keyed by alias. \"default\" is always the primary entry.",
              "properties": {
                "datasets": {
                  "type": "object",
                  "description": "Map of dataset alias → metadata. Key \"default\" is always the run's primary dataset.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Dataset ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "itemCount": {
                          "type": "number"
                        },
                        "inflatedBytes": {
                          "type": "number",
                          "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                        },
                        "fields": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Dataset ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "itemCount": {
                        "type": "number"
                      },
                      "inflatedBytes": {
                        "type": "number",
                        "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                      },
                      "fields": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                },
                "keyValueStores": {
                  "type": "object",
                  "description": "Map of key-value store alias → metadata. Key \"default\" is always the run's primary store.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Key-value store ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the store; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "keyCount": {
                          "type": "number",
                          "description": "Total number of keys (omitted when truncated)"
                        },
                        "keys": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Up to 50 key names"
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Key-value store ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the store; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "keyCount": {
                        "type": "number",
                        "description": "Total number of keys (omitted when truncated)"
                      },
                      "keys": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Up to 50 key names"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                }
              }
            },
            "output": {
              "type": "object",
              "additionalProperties": {
                "type": "string"
              },
              "description": "Links to the run's results, keyed by the names the Actor gives its outputs. Links to the default dataset and key-value store open without a token. Absent when the Actor defines no outputs, and in abort responses."
            },
            "tip": {
              "type": "object",
              "description": "Advisory guidance RAG Web Browser wrote to its key-value store under the reserved \"TIP\" key",
              "properties": {
                "message": {
                  "type": "string",
                  "description": "Truncated to 300 characters, with a trailing ellipsis if the Actor's message was longer"
                },
                "level": {
                  "type": "string",
                  "enum": [
                    "info",
                    "warning"
                  ],
                  "description": "Omitted when the Actor wrote an unrecognized level"
                },
                "recommendedActorId": {
                  "type": "string",
                  "description": "Apify Actor ID the tip recommends, when it names one"
                },
                "caveat": {
                  "type": "string",
                  "description": "Present when this session cannot run the Actor the tip recommends"
                }
              },
              "required": [
                "message"
              ]
            },
            "summary": {
              "type": "string",
              "description": "Past-tense summary of the run state"
            },
            "nextStep": {
              "type": "string",
              "description": "One primary follow-up action with identifiers interpolated"
            }
          },
          "required": [
            "runId",
            "actorId",
            "status",
            "storages",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Abort Actor run",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "apify--rag-web-browser",
        "title": "apify/rag-web-browser",
        "icons": [
          {
            "src": "https://apify-image-uploads-prod.s3.us-east-1.amazonaws.com/3ox4R101TgZz67sLr/SGmCeTBVS4pdLKrXM-2815986.png",
            "mimeType": "image/png"
          }
        ],
        "description": "Use this tool for generic web content: it searches the web by query and returns the text of the top results.\nThis tool scrapes the data itself - it does NOT just find tools.\nExample: {\"method\":\"GET\",\"path\":\"/search\",\"query\":{\"query\":\"latest AI agent payment protocols\",\"maxResults\":3}}\nIf query is a URL, the tool fetches that page instead of searching.\n\nExamples of when to use:\n- General questions answered by web pages (e.g., \"What's the weather in Prague?\", \"Latest news about the EU AI Act\", \"How does HTTP/3 work?\")\n\nFor detailed data from a specific platform (e.g. Amazon products with prices, Instagram posts, Google Maps places with ratings), a specialized Actor from the Apify Store returns complete, structured results; this tool returns page text only.\n\nmulti-tenant: requests are charged per event and start no run in your account.\nThe request is sent once, with no retries and without following redirects. A JSON, text, or XML response body is returned as text, cut at 262144 bytes; other content types are not returned.\nUse this tool instead of the \"send-server-actor-request\" if user requests this specific Actor.\n\nOperations:\n- GET /search [query:string required, maxResults:integer, outputFormats:array, serpProxyGroup:string, serpMaxRetries:integer, +6 more]: Queries Google Search, scrapes the top N pages from the results, and returns their cleaned content as Markdown for further processing by an LLM. If the `query` parameter is a URL, the Actor fetches only that URL instead of performing a search.\nfetch-actor-details with {\"actor\":\"apify/rag-web-browser\",\"output\":{\"serverInterface\":\"GET /search\"}} returns one operation in full.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "method": {
              "default": "GET",
              "type": "string",
              "enum": [
                "GET"
              ],
              "description": "HTTP method of the operation."
            },
            "path": {
              "type": "string",
              "minLength": 1,
              "description": "The path of an operation listed in the description. Replace each {name} with its value."
            },
            "query": {
              "description": "Query parameters of the operation, by name. A boolean is sent as true or false, and an array as a repeated parameter (name=a&name=b), or comma-joined (name=a,b) where the operation documents the parameter so. Added to a query string in the path.",
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {
                "anyOf": [
                  {
                    "type": "string"
                  },
                  {
                    "type": "number"
                  },
                  {
                    "type": "boolean"
                  },
                  {
                    "type": "array",
                    "items": {
                      "type": [
                        "string",
                        "number",
                        "boolean"
                      ]
                    }
                  }
                ]
              }
            }
          },
          "required": [
            "path"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "Actor ID"
            },
            "actorName": {
              "type": "string",
              "description": "Actor full name (username/name)"
            },
            "interface": {
              "type": "string",
              "enum": [
                "server"
              ],
              "description": "The Actor interface used: its Actor Server"
            },
            "tenancy": {
              "type": "string",
              "enum": [
                "single-tenant",
                "multi-tenant"
              ],
              "description": "single-tenant: a run of the Actor in your account served the request; multi-tenant: a run of the Actor's owner did, charged per event"
            },
            "method": {
              "type": "string",
              "description": "HTTP method sent"
            },
            "path": {
              "type": "string",
              "description": "Path sent, with its query"
            },
            "status": {
              "type": "integer",
              "description": "HTTP status received"
            },
            "contentType": {
              "type": "string",
              "description": "Content-Type of the response; absent when it had none"
            },
            "body": {
              "type": "string",
              "description": "Response body as text; empty when the response had none; its start when truncated; absent when omitted"
            },
            "bytes": {
              "type": "integer",
              "description": "Size of the body received in bytes, after decompression"
            },
            "bodyTruncated": {
              "type": "boolean",
              "const": true,
              "description": "The response body is longer than the limit; body holds its start"
            },
            "bodyOmitted": {
              "type": "boolean",
              "const": true,
              "description": "The response arrived, but its body was not returned"
            },
            "reason": {
              "type": "string",
              "description": "Why the response body was omitted"
            },
            "location": {
              "type": "string",
              "description": "Location header of a redirect, which is not followed"
            },
            "summary": {
              "type": "string",
              "description": "Readable summary of the HTTP response"
            },
            "errorMessage": {
              "type": "string",
              "description": "The error string of a JSON {\"error\": ...} error body; other error bodies are only in body"
            },
            "nextStep": {
              "type": "string",
              "description": "What to do next: where to correct the request, why the Actor Server refused it, or what to tell the user"
            },
            "usageNotice": {
              "type": "string",
              "description": "Present when the account is close to its monthly usage limit: what the user can do before runs get blocked. Pass it on to the user."
            }
          },
          "required": [
            "actorId",
            "actorName",
            "interface",
            "tenancy",
            "method",
            "path",
            "status",
            "summary"
          ],
          "oneOf": [
            {
              "type": "object",
              "required": [
                "body",
                "bytes"
              ]
            },
            {
              "type": "object",
              "required": [
                "bodyOmitted",
                "reason"
              ]
            }
          ]
        },
        "annotations": {
          "title": "apify/rag-web-browser",
          "readOnlyHint": true,
          "destructiveHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "apify--web-fetch",
        "title": "apify/web-fetch",
        "icons": [
          {
            "src": "https://apify-image-uploads-prod.s3.us-east-1.amazonaws.com/ZscMwFR5H7eCtWtyh-actor-a6Sqhlnt4touIHTub-UvwxrvFGCH-ZscMwFR5H7eCtWtyh-actor-oK4fp52ayRqNayFTw-n7k1Ktjufz-Page_scrape",
            "mimeType": "image/png"
          }
        ],
        "description": "Fetches one URL and returns its content as a JSON object with a field per requested format, plus metadata such as the final URL, HTTP status, content type and page title.\nformats selects markdown, html, text, links (a deduplicated list) or raw (the original bytes); when omitted, an HTML or PDF page comes back as markdown, other text as text and binary content as raw.\nThe page is fetched without running JavaScript unless wait is set, which renders it in a real browser and waits the given milliseconds for late-loaded content; a rendered request is slower. The Actor handles common bot protection and rate limits, so it also retrieves pages where a plain HTTP fetch is blocked.\nUse it when the user gives a URL and wants its content, data or links, or an answer that requires reading that page.\nIt does not search the web; it needs a URL. To find pages by query, use apify--web-search.\nExample: {\"method\":\"GET\",\"path\":\"/\",\"query\":{\"url\":\"https://example.com\",\"formats\":[\"markdown\"]}}\n\nmulti-tenant: requests are charged per event and start no run in your account.\nThe request is sent once, with no retries and without following redirects. A JSON, text, or XML response body is returned as text, cut at 262144 bytes; other content types are not returned.\nUse this tool instead of the \"send-server-actor-request\" if user requests this specific Actor.\n\nOperations:\n- GET / [url:string required, formats:array, unwrap:boolean, headers:string, wait:integer]: Fetch a URL.\n- POST / {url:string required, formats:array, unwrap:boolean, headers:object, wait:integer}: Fetch a URL.\nfetch-actor-details with {\"actor\":\"apify/web-fetch\",\"output\":{\"serverInterface\":\"GET /\"}} returns one operation in full.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "method": {
              "type": "string",
              "enum": [
                "GET",
                "POST"
              ],
              "description": "HTTP method of the operation."
            },
            "path": {
              "type": "string",
              "minLength": 1,
              "description": "Always \"/\"."
            },
            "query": {
              "description": "url (required; http(s) only - for any other scheme, such as ftp:, tell the user this tool cannot fetch it rather than substituting a different URL), formats (array of markdown, html, text, links, raw), unwrap (boolean; returns the first producible format as the response body instead of a JSON object), headers (extra request headers as a JSON string), wait (milliseconds, 1 to 60000; renders the page in a real browser and waits for late-loaded content).",
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {
                "anyOf": [
                  {
                    "type": "string"
                  },
                  {
                    "type": "number"
                  },
                  {
                    "type": "boolean"
                  },
                  {
                    "type": "array",
                    "items": {
                      "type": [
                        "string",
                        "number",
                        "boolean"
                      ]
                    }
                  }
                ]
              }
            },
            "body": {
              "description": "The JSON request body, sent as application/json. Not allowed with GET.",
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array",
                  "items": {
                    "$ref": "#/properties/body"
                  }
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                },
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ]
            }
          },
          "required": [
            "method",
            "path"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "Actor ID"
            },
            "actorName": {
              "type": "string",
              "description": "Actor full name (username/name)"
            },
            "interface": {
              "type": "string",
              "enum": [
                "server"
              ],
              "description": "The Actor interface used: its Actor Server"
            },
            "tenancy": {
              "type": "string",
              "enum": [
                "single-tenant",
                "multi-tenant"
              ],
              "description": "single-tenant: a run of the Actor in your account served the request; multi-tenant: a run of the Actor's owner did, charged per event"
            },
            "method": {
              "type": "string",
              "description": "HTTP method sent"
            },
            "path": {
              "type": "string",
              "description": "Path sent, with its query"
            },
            "status": {
              "type": "integer",
              "description": "HTTP status received"
            },
            "contentType": {
              "type": "string",
              "description": "Content-Type of the response; absent when it had none"
            },
            "body": {
              "type": "string",
              "description": "Response body as text; empty when the response had none; its start when truncated; absent when omitted"
            },
            "bytes": {
              "type": "integer",
              "description": "Size of the body received in bytes, after decompression"
            },
            "bodyTruncated": {
              "type": "boolean",
              "const": true,
              "description": "The response body is longer than the limit; body holds its start"
            },
            "bodyOmitted": {
              "type": "boolean",
              "const": true,
              "description": "The response arrived, but its body was not returned"
            },
            "reason": {
              "type": "string",
              "description": "Why the response body was omitted"
            },
            "location": {
              "type": "string",
              "description": "Location header of a redirect, which is not followed"
            },
            "summary": {
              "type": "string",
              "description": "Readable summary of the HTTP response"
            },
            "errorMessage": {
              "type": "string",
              "description": "The error string of a JSON {\"error\": ...} error body; other error bodies are only in body"
            },
            "nextStep": {
              "type": "string",
              "description": "What to do next: where to correct the request, why the Actor Server refused it, or what to tell the user"
            },
            "usageNotice": {
              "type": "string",
              "description": "Present when the account is close to its monthly usage limit: what the user can do before runs get blocked. Pass it on to the user."
            }
          },
          "required": [
            "actorId",
            "actorName",
            "interface",
            "tenancy",
            "method",
            "path",
            "status",
            "summary"
          ],
          "oneOf": [
            {
              "type": "object",
              "required": [
                "body",
                "bytes"
              ]
            },
            {
              "type": "object",
              "required": [
                "bodyOmitted",
                "reason"
              ]
            }
          ]
        },
        "annotations": {
          "title": "apify/web-fetch",
          "readOnlyHint": true,
          "destructiveHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "apify--web-search",
        "title": "apify/web-search",
        "icons": [
          {
            "src": "https://apify-image-uploads-prod.s3.us-east-1.amazonaws.com/ZscMwFR5H7eCtWtyh-actor-yD95d01y3SlKrPqQ7-wOPexvtuUX-web-search-icon.svg.png",
            "mimeType": "image/png"
          }
        ],
        "description": "Runs one web search and returns one page of organic results as JSON: title, URL, snippet and position of each result, with publication date, publisher and sublinks when the search engine provides them.\nprovider picks google (the default) or duckduckgo; maxResults caps the results, and omitting it returns the whole page, about 10; countryCode and languageCode localize the ranking; dateFrom and dateTo (YYYY-MM-DD) bound the publication date; allowedDomains and blockedDomains (up to 10 hostnames each, subdomains included) restrict or exclude sites.\nUse it when the user wants links to choose from, wants to know which pages exist for a topic, or asks a question that a result title or snippet answers.\nIt does not fetch page content; it returns links and snippets only. To read a result page, use apify--web-fetch.\nExample: {\"method\":\"GET\",\"path\":\"/\",\"query\":{\"query\":\"latest AI agent payment protocols\",\"maxResults\":5}}\n\nmulti-tenant: requests are charged per event and start no run in your account.\nThe request is sent once, with no retries and without following redirects. A JSON, text, or XML response body is returned as text, cut at 262144 bytes; other content types are not returned.\nUse this tool instead of the \"send-server-actor-request\" if user requests this specific Actor.\n\nOperations:\n- GET / [query:string required, provider:string, languageCode:string, countryCode:string, location:string, +5 more]: Run a search.\n- POST / {query:string required, provider:string, languageCode:string, countryCode:string, location:string, +5 more}: Run a search.\nfetch-actor-details with {\"actor\":\"apify/web-search\",\"output\":{\"serverInterface\":\"GET /\"}} returns one operation in full.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "method": {
              "type": "string",
              "enum": [
                "GET",
                "POST"
              ],
              "description": "HTTP method of the operation."
            },
            "path": {
              "type": "string",
              "minLength": 1,
              "description": "Always \"/\"."
            },
            "query": {
              "description": "query (required; operators such as site: pass through unchecked), provider (google, the default, or duckduckgo), maxResults (integer; omitted returns the whole page), languageCode (ISO 639-1, such as en or pt-BR), countryCode (ISO 3166-1 alpha-2, such as US or CZ), location (a place name, google only), dateFrom and dateTo (YYYY-MM-DD), allowedDomains and blockedDomains (arrays of up to 10 hostnames).",
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {
                "anyOf": [
                  {
                    "type": "string"
                  },
                  {
                    "type": "number"
                  },
                  {
                    "type": "boolean"
                  },
                  {
                    "type": "array",
                    "items": {
                      "type": [
                        "string",
                        "number",
                        "boolean"
                      ]
                    }
                  }
                ]
              }
            },
            "body": {
              "description": "The JSON request body, sent as application/json. Not allowed with GET.",
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array",
                  "items": {
                    "$ref": "#/properties/body"
                  }
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                },
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ]
            }
          },
          "required": [
            "method",
            "path"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "Actor ID"
            },
            "actorName": {
              "type": "string",
              "description": "Actor full name (username/name)"
            },
            "interface": {
              "type": "string",
              "enum": [
                "server"
              ],
              "description": "The Actor interface used: its Actor Server"
            },
            "tenancy": {
              "type": "string",
              "enum": [
                "single-tenant",
                "multi-tenant"
              ],
              "description": "single-tenant: a run of the Actor in your account served the request; multi-tenant: a run of the Actor's owner did, charged per event"
            },
            "method": {
              "type": "string",
              "description": "HTTP method sent"
            },
            "path": {
              "type": "string",
              "description": "Path sent, with its query"
            },
            "status": {
              "type": "integer",
              "description": "HTTP status received"
            },
            "contentType": {
              "type": "string",
              "description": "Content-Type of the response; absent when it had none"
            },
            "body": {
              "type": "string",
              "description": "Response body as text; empty when the response had none; its start when truncated; absent when omitted"
            },
            "bytes": {
              "type": "integer",
              "description": "Size of the body received in bytes, after decompression"
            },
            "bodyTruncated": {
              "type": "boolean",
              "const": true,
              "description": "The response body is longer than the limit; body holds its start"
            },
            "bodyOmitted": {
              "type": "boolean",
              "const": true,
              "description": "The response arrived, but its body was not returned"
            },
            "reason": {
              "type": "string",
              "description": "Why the response body was omitted"
            },
            "location": {
              "type": "string",
              "description": "Location header of a redirect, which is not followed"
            },
            "summary": {
              "type": "string",
              "description": "Readable summary of the HTTP response"
            },
            "errorMessage": {
              "type": "string",
              "description": "The error string of a JSON {\"error\": ...} error body; other error bodies are only in body"
            },
            "nextStep": {
              "type": "string",
              "description": "What to do next: where to correct the request, why the Actor Server refused it, or what to tell the user"
            },
            "usageNotice": {
              "type": "string",
              "description": "Present when the account is close to its monthly usage limit: what the user can do before runs get blocked. Pass it on to the user."
            }
          },
          "required": [
            "actorId",
            "actorName",
            "interface",
            "tenancy",
            "method",
            "path",
            "status",
            "summary"
          ],
          "oneOf": [
            {
              "type": "object",
              "required": [
                "body",
                "bytes"
              ]
            },
            {
              "type": "object",
              "required": [
                "bodyOmitted",
                "reason"
              ]
            }
          ]
        },
        "annotations": {
          "title": "apify/web-search",
          "readOnlyHint": true,
          "destructiveHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "apify-api-details",
        "title": "Get Apify API operation details",
        "description": "Get the Apify API operations on a path: for each method, its description, path and query\nparameters, and the JSON schema of its request body. Find the path with apify-api-search.\nGive a method to get only that operation, for example {\"path\": \"/v2/datasets/abc\", \"method\": \"PUT\"}.\n\nUSAGE:\n- Use before calling an operation, to pass the right parameters and body.\n\nUSAGE EXAMPLES:\n- user_input: What parameters does the dataset items operation take?\n- user_input: How do I update a webhook through the API?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "path": {
              "type": "string",
              "minLength": 1,
              "description": "The API path, as a template such as /v2/datasets/{datasetId} or with its values in it, such as /v2/datasets/abc. datasets/abc, v2/datasets/abc, and /v2/datasets/abc are the same."
            },
            "method": {
              "description": "HTTP method of the operation. Omit it to get every operation on the path.",
              "type": "string",
              "enum": [
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE"
              ]
            }
          },
          "required": [
            "path"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "operations": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "method": {
                    "type": "string",
                    "description": "HTTP method"
                  },
                  "path": {
                    "type": "string",
                    "description": "Path template; each {name} is a path parameter"
                  },
                  "summary": {
                    "type": "string",
                    "description": "What the operation does"
                  },
                  "description": {
                    "type": "string",
                    "description": "Full description from the API reference"
                  },
                  "parameters": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "name": {
                          "type": "string",
                          "description": "Parameter name"
                        },
                        "in": {
                          "type": "string",
                          "enum": [
                            "path",
                            "query"
                          ],
                          "description": "Where the parameter goes"
                        },
                        "isRequired": {
                          "type": "boolean",
                          "description": "Whether the parameter is required"
                        },
                        "description": {
                          "type": "string",
                          "description": "What the parameter does"
                        },
                        "schema": {
                          "type": "object",
                          "description": "JSON schema of the value"
                        }
                      },
                      "required": [
                        "name",
                        "in",
                        "isRequired"
                      ]
                    },
                    "description": "Path and query parameters"
                  },
                  "requestBody": {
                    "type": "object",
                    "properties": {
                      "isRequired": {
                        "type": "boolean",
                        "description": "Whether the body is required"
                      },
                      "schema": {
                        "type": "object",
                        "description": "JSON schema of the body, sent as JSON"
                      }
                    },
                    "required": [
                      "isRequired",
                      "schema"
                    ],
                    "description": "Only when the operation takes a body"
                  }
                },
                "required": [
                  "method",
                  "path",
                  "summary",
                  "description",
                  "parameters"
                ]
              },
              "description": "The operations on the path, or only the one with the given method"
            }
          },
          "required": [
            "operations"
          ]
        },
        "annotations": {
          "title": "Get Apify API operation details",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "apify-api-read",
        "title": "Read Apify API",
        "description": "Send a GET request to the Apify API at a path, such as /v2/actor-runs/abc.\nA GET to the synchronous run endpoints is refused. Run an Actor with call-actor.\nA proxy to the Apify API, like apify api in the Apify CLI; the server adds the host and the API token.\nWrite the path as actors, v2/actors, or /v2/actors, with its values in it.\nA name is written username~name, or ~name for one you own, as in /v2/actors/~my-actor.\nwaitForFinish above 45 seconds outlasts the usual 60-second tool-call timeout.\nFind the path with apify-api-search.\nGet the operation's query parameters first with apify-api-details and method GET.\nReturns the parsed response body, JSON with its data wrapper included: integers above 2^53 can\nlose precision. A body over 262144 bytes is not returned.\n\nExample call: {\"path\": \"/v2/webhook-dispatches\", \"query\": {\"limit\": 10, \"desc\": true}}\n\nUSAGE:\n- Use for data no dedicated tool returns, such as webhooks, usage, and limits.\n\nUSAGE EXAMPLES:\n- user_input: List the webhooks on my account\n- user_input: How much of my monthly usage have I spent?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "path": {
              "type": "string",
              "minLength": 1,
              "description": "The API path with its values in it: actors, v2/actors, and /v2/actors are the same. A name is written username~name, or ~name for one you own, as in /v2/actors/~my-actor. A query string written into the path is sent too."
            },
            "query": {
              "description": "Query parameters, by name, for example {\"limit\": 10}. An array is sent comma-separated. Added to a query string in the path.",
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {
                "anyOf": [
                  {
                    "type": "string"
                  },
                  {
                    "type": "number"
                  },
                  {
                    "type": "boolean"
                  },
                  {
                    "minItems": 1,
                    "type": "array",
                    "items": {
                      "type": [
                        "string",
                        "number",
                        "boolean"
                      ]
                    }
                  }
                ]
              }
            }
          },
          "required": [
            "path"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "method": {
              "type": "string",
              "description": "HTTP method"
            },
            "path": {
              "type": "string",
              "description": "Request path as it was sent"
            },
            "statusCode": {
              "type": "integer",
              "description": "HTTP status code"
            },
            "contentType": {
              "type": "string",
              "description": "Content-Type of the response"
            },
            "data": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                },
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Response body: parsed JSON, text, or null for an empty or binary body, or for a write response over the inline limit"
            }
          },
          "required": [
            "method",
            "path",
            "statusCode",
            "data"
          ]
        },
        "annotations": {
          "title": "Read Apify API",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "apify-api-search",
        "title": "Search Apify API",
        "description": "Search the Apify API reference for operations by keywords. Returns each operation's method, path\ntemplate, summary, and link to the API reference.\nAfter finding an operation, get its parameters with apify-api-details by its method and path, then call it with apify-api-read for a GET or apify-api-write for a POST, PUT, PATCH, or DELETE.\nTo call an operation, fill its path template with real values: /v2/datasets/{datasetId}/items\nbecomes /v2/datasets/abc/items. A name is written username~name, or ~name for one you own, as in\n/v2/actors/~my-actor.\nPrefer a dedicated Apify tool when one does what the user asks.\n\nUSAGE:\n- Use when no dedicated tool does what the user asks and the Apify API might.\n\nUSAGE EXAMPLES:\n- user_input: Did my webhooks deliver their last calls?\n- user_input: What is my monthly spending limit?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "minLength": 1,
              "description": "Keywords for what the operation does, for example \"list webhooks\" or \"update dataset\"."
            },
            "limit": {
              "default": 10,
              "type": "integer",
              "minimum": 1,
              "maximum": 20,
              "description": "Maximum number of operations to return. Default is 10. Maximum is 20."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "operations": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "method": {
                    "type": "string",
                    "description": "HTTP method"
                  },
                  "path": {
                    "type": "string",
                    "description": "Path template; each {name} is a path parameter"
                  },
                  "summary": {
                    "type": "string",
                    "description": "What the operation does"
                  },
                  "docsUrl": {
                    "type": "string",
                    "description": "The operation's page in the API reference"
                  }
                },
                "required": [
                  "method",
                  "path",
                  "summary",
                  "docsUrl"
                ]
              }
            }
          },
          "required": [
            "operations"
          ]
        },
        "annotations": {
          "title": "Search Apify API",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "apify-api-write",
        "title": "Write Apify API",
        "description": "Send a POST, PUT, PATCH, or DELETE request to the Apify API at a path, such as /v2/datasets/abc.\nA proxy to the Apify API, like apify api in the Apify CLI; the server adds the host and the API token.\nWrite the path as actors, v2/actors, or /v2/actors, with its values in it.\nA name is written username~name, or ~name for one you own, as in /v2/actors/~my-actor.\nwaitForFinish above 45 seconds outlasts the usual 60-second tool-call timeout.\nFind the path with apify-api-search.\nGet the operation's parameters and body schema first with apify-api-details and the method.\nSynchronous runs also outlast the 60-second tool-call timeout, so prefer asynchronous runs.\nThe request is sent once and applies at once.\nReturns the parsed response body, JSON with its data wrapper included: integers above 2^53 can\nlose precision. A body over 262144 bytes is not returned.\n\nExample call: {\"path\": \"/v2/datasets/abc\", \"method\": \"PUT\", \"body\": {\"name\": \"leads-2026\"}}\n\nUSAGE:\n- Use to change something no dedicated tool changes, such as a dataset's name or a webhook.\n- Change only what the user asked for.\n\nUSAGE EXAMPLES:\n- user_input: Rename my dataset to leads-2026\n- user_input: Add a webhook that calls https://example.com/hook when a run of my-actor fails",
        "inputSchema": {
          "type": "object",
          "properties": {
            "path": {
              "type": "string",
              "minLength": 1,
              "description": "The API path with its values in it: actors, v2/actors, and /v2/actors are the same. A name is written username~name, or ~name for one you own, as in /v2/actors/~my-actor. A query string written into the path is sent too."
            },
            "method": {
              "description": "HTTP method: POST, PUT, PATCH, or DELETE. Omit it only when the path has one method in the API spec.",
              "type": "string",
              "enum": [
                "POST",
                "PUT",
                "PATCH",
                "DELETE"
              ]
            },
            "query": {
              "description": "Query parameters, by name, for example {\"limit\": 10}. An array is sent comma-separated. Added to a query string in the path.",
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {
                "anyOf": [
                  {
                    "type": "string"
                  },
                  {
                    "type": "number"
                  },
                  {
                    "type": "boolean"
                  },
                  {
                    "minItems": 1,
                    "type": "array",
                    "items": {
                      "type": [
                        "string",
                        "number",
                        "boolean"
                      ]
                    }
                  }
                ]
              }
            },
            "body": {
              "description": "The request body: a JSON object or array, sent as JSON.",
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array",
                  "items": {
                    "$ref": "#/properties/body"
                  }
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                },
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ]
            }
          },
          "required": [
            "path"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "method": {
              "type": "string",
              "description": "HTTP method"
            },
            "path": {
              "type": "string",
              "description": "Request path as it was sent"
            },
            "statusCode": {
              "type": "integer",
              "description": "HTTP status code"
            },
            "contentType": {
              "type": "string",
              "description": "Content-Type of the response"
            },
            "data": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                },
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Response body: parsed JSON, text, or null for an empty or binary body, or for a write response over the inline limit"
            }
          },
          "required": [
            "method",
            "path",
            "statusCode",
            "data"
          ]
        },
        "annotations": {
          "title": "Write Apify API",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "build-actor",
        "title": "Build Actor",
        "description": "Build an Actor version on the Apify platform and wait a bounded time for the build to finish.\nReturns the build (id, actorId, buildNumber, status, startedAt, finishedAt) and a summary with one next step.\nUse after the Actor's source changed so runs pick up the new code. If the build is still running when the wait ends, check it with get-actor-build.\n\nUSAGE:\n- Use to rebuild an Actor after changing its source.\n- Use to build a specific version and tag it, for example as latest.\n\nUSAGE EXAMPLES:\n- user_input: Rebuild my-actor\n- user_input: Build version 0.2 of john/my-actor and tag it latest",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "description": "The Actor to build: its ID, its name (resolved against your own Actors), or its full name as username/name or username~name."
            },
            "versionNumber": {
              "description": "Version to build in MAJOR.MINOR form; defaults to the only version when the Actor has exactly one",
              "type": "string"
            },
            "tag": {
              "description": "Build tag to assign, for example latest",
              "type": "string"
            },
            "useCache": {
              "default": true,
              "description": "Reuse the Docker layer cache from the previous build",
              "type": "boolean"
            },
            "waitSecs": {
              "default": 30,
              "description": "Maximum seconds to wait for the build to reach a terminal state (SUCCEEDED, FAILED, ABORTED, TIMED-OUT). 0 starts the build and returns right away. Cap: 45. Default: 30.",
              "type": "integer",
              "minimum": 0,
              "maximum": 45
            }
          },
          "required": [
            "actor"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "build": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Build ID"
                },
                "actorId": {
                  "type": "string",
                  "description": "ID of the Actor the build belongs to"
                },
                "buildNumber": {
                  "type": "string",
                  "description": "Build number, e.g. 0.1.12"
                },
                "status": {
                  "type": "string",
                  "description": "Build status, e.g. RUNNING, SUCCEEDED, FAILED"
                },
                "startedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp"
                },
                "finishedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp; null while the build is running"
                },
                "apifyConsoleUrl": {
                  "type": "string",
                  "description": "Personalized Apify Console link to the build; present only for Console sessions"
                }
              },
              "required": [
                "id",
                "actorId",
                "buildNumber",
                "status",
                "startedAt",
                "finishedAt"
              ]
            }
          },
          "required": [
            "build"
          ]
        },
        "annotations": {
          "title": "Build Actor",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "call-actor",
        "title": "Call Actor",
        "description": "Start a batch run of an Actor with an input. Results go to the run's dataset.\n\nWORKFLOW:\n1. Use fetch-actor-details to get the Actor's input schema\n2. Call this tool with the actor name and proper input based on the schema\n\nIf the actor name is not in \"username/name\" format, use search-actors to resolve the correct Actor first.\n\nAn MCP server Actor with no input schema is not run here; call-actor-mcp-tool calls its MCP tools.\n\nFor Server Actors (Actors with an HTTP API):\n- This tool starts a batch run and stores the results in a dataset; use it when you need batch results\n- For one or a few results, send-server-actor-request returns them in the HTTP response, without a batch run\n- fetch-actor-details with output={ serverInterface: true } lists its HTTP operations\n\nIMPORTANT:\n- Waits up to waitSecs (default 30s) for completion; returns run status, storage IDs and any output links, and with waitSecs > 0 also reports dataset field metadata\n- Use get-dataset-items with the datasetId to fetch results; non-terminal runs include a nextStep with polling instructions\n\nThere are two ways to use an Actor:\n1. Its dedicated tool, when the session has one: a Server Actor's tool sends one HTTP request to its API, an MCP server Actor's tools call its MCP server, and any other Actor's tool starts a run.\n2. The generic call-actor tool: starts a run of any Actor and stores the results in a dataset.\n\nUSAGE:\n- Prefer the dedicated tool when the session has one for the Actor\n- call-actor runs an Actor that has no dedicated tool, and batch work whose results belong in a dataset.\n\n- Use `waitSecs` (0–45) to control how long to wait. Default 30s returns results for fast actors. Use `waitSecs: 0` to start and return immediately for long-running actors.\n\nEXAMPLES:\n- user_input: Get instagram posts using apify/instagram-scraper",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "maxLength": 256,
              "description": "The Actor to call: its ID, or its name in the \"username/name\" form (e.g., \"apify/rag-web-browser\")."
            },
            "input": {
              "type": "object",
              "properties": {},
              "additionalProperties": true,
              "description": "The input JSON to pass to the Actor. Required."
            },
            "waitSecs": {
              "description": "Seconds to wait for completion (0–45, default 30). Returns with current run status if not terminal within waitSecs.",
              "default": 30,
              "type": "integer",
              "minimum": 0,
              "maximum": 45
            },
            "callOptions": {
              "description": "Optional run config: memory (MB), timeout (s), build, maxItems (pay-per-result cap), maxTotalChargeUsd (pay-per-event cap).",
              "type": "object",
              "properties": {
                "memory": {
                  "description": "Memory per run in MB. Power of 2 from 128 to 32768.\nThe account memory limit covers all running Actor runs and builds; a run that would exceed it is rejected.",
                  "type": "number",
                  "minimum": 128,
                  "maximum": 32768
                },
                "timeout": {
                  "description": "Maximum runtime for the Actor in seconds. After this time elapses, the Actor will be automatically terminated.\nUse 0 for infinite timeout (no time limit).",
                  "type": "number",
                  "minimum": 0
                },
                "build": {
                  "description": "Tag or number of the Actor build to run (e.g., \"latest\", \"beta\", \"1.2.345\"). If omitted, the Actor's default build is used.",
                  "type": "string"
                },
                "maxItems": {
                  "description": "Pay-per-result Actors only — ignored otherwise.\nCaps billed dataset items; does NOT limit production. Prefer the Actor's own input fields (e.g. maxResults) to bound work.",
                  "type": "integer",
                  "exclusiveMinimum": 0,
                  "maximum": 9007199254740991
                },
                "maxTotalChargeUsd": {
                  "description": "Pay-per-event Actors only — ignored otherwise.\nCaps total USD billed; does NOT limit work. Prefer the Actor's own input fields to bound work.",
                  "type": "number",
                  "exclusiveMinimum": 0
                }
              },
              "additionalProperties": false
            }
          },
          "required": [
            "actor",
            "input"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "runId": {
              "type": "string",
              "description": "Actor run ID"
            },
            "apifyConsoleUrl": {
              "type": "string",
              "description": "Personalized Apify Console link to the run; present only for Console sessions"
            },
            "actorId": {
              "type": "string",
              "description": "Stable Apify Actor ID from the run record"
            },
            "actorName": {
              "type": "string",
              "description": "\"username/actor-name\""
            },
            "status": {
              "type": "string",
              "description": "Run status: READY | RUNNING | TIMING-OUT | TIMED-OUT | ABORTING | ABORTED | SUCCEEDED | FAILED"
            },
            "statusMessage": {
              "type": "string",
              "description": "Pass-through from Apify run.statusMessage"
            },
            "exitCode": {
              "type": "number",
              "description": "Actor process exit code; populated for terminal states (especially FAILED)"
            },
            "startedAt": {
              "type": "string",
              "description": "ISO timestamp when the run started"
            },
            "finishedAt": {
              "type": "string",
              "description": "ISO timestamp when the run finished (terminal states only)"
            },
            "stats": {
              "type": "object",
              "description": "Run statistics",
              "properties": {
                "runTimeSecs": {
                  "type": "number"
                },
                "computeUnits": {
                  "type": "number"
                },
                "memMaxBytes": {
                  "type": "number"
                }
              }
            },
            "storages": {
              "type": "object",
              "description": "Dataset and key-value store metadata, keyed by alias. \"default\" is always the primary entry.",
              "properties": {
                "datasets": {
                  "type": "object",
                  "description": "Map of dataset alias → metadata. Key \"default\" is always the run's primary dataset.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Dataset ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "itemCount": {
                          "type": "number"
                        },
                        "inflatedBytes": {
                          "type": "number",
                          "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                        },
                        "fields": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Dataset ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "itemCount": {
                        "type": "number"
                      },
                      "inflatedBytes": {
                        "type": "number",
                        "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                      },
                      "fields": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                },
                "keyValueStores": {
                  "type": "object",
                  "description": "Map of key-value store alias → metadata. Key \"default\" is always the run's primary store.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Key-value store ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the store; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "keyCount": {
                          "type": "number",
                          "description": "Total number of keys (omitted when truncated)"
                        },
                        "keys": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Up to 50 key names"
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Key-value store ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the store; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "keyCount": {
                        "type": "number",
                        "description": "Total number of keys (omitted when truncated)"
                      },
                      "keys": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Up to 50 key names"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                }
              }
            },
            "output": {
              "type": "object",
              "additionalProperties": {
                "type": "string"
              },
              "description": "Links to the run's results, keyed by the names the Actor gives its outputs. Links to the default dataset and key-value store open without a token. Absent when the Actor defines no outputs, and in abort responses."
            },
            "tip": {
              "type": "object",
              "description": "Advisory guidance RAG Web Browser wrote to its key-value store under the reserved \"TIP\" key",
              "properties": {
                "message": {
                  "type": "string",
                  "description": "Truncated to 300 characters, with a trailing ellipsis if the Actor's message was longer"
                },
                "level": {
                  "type": "string",
                  "enum": [
                    "info",
                    "warning"
                  ],
                  "description": "Omitted when the Actor wrote an unrecognized level"
                },
                "recommendedActorId": {
                  "type": "string",
                  "description": "Apify Actor ID the tip recommends, when it names one"
                },
                "caveat": {
                  "type": "string",
                  "description": "Present when this session cannot run the Actor the tip recommends"
                }
              },
              "required": [
                "message"
              ]
            },
            "summary": {
              "type": "string",
              "description": "Past-tense summary of the run state"
            },
            "nextStep": {
              "type": "string",
              "description": "One primary follow-up action with identifiers interpolated"
            },
            "usageNotice": {
              "type": "string",
              "description": "Present when the account is close to its monthly usage limit: what the user can do before runs get blocked. Pass it on to the user."
            }
          },
          "required": [
            "runId",
            "actorId",
            "status",
            "storages",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Call Actor",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        },
        "execution": {
          "taskSupport": "optional"
        }
      },
      {
        "name": "call-actor-mcp-tool",
        "title": "Call Actor MCP tool",
        "description": "Call one tool on an Actor's MCP server and return its result.\nfetch-actor-mcp-tool-list lists the Actor's MCP tools and their input schemas.\nIt connects with your Apify API token. Connecting can start a Server Actor run in your account, kept until its idle timeout; a multi-tenant Server Actor charges per event. What the tool itself does depends on the Actor.\n\nExample call: {\"actor\": \"username/name\", \"tool\": \"search\", \"arguments\": {\"query\": \"apify\"}}\n\nUSAGE:\n- Use when the user asks to call a tool on an Actor's MCP server.\n\nUSAGE EXAMPLES:\n- user_input: Use the search tool of username/name to look up apify",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "The MCP server Actor: its ID, or its name in the \"username/name\" form."
            },
            "tool": {
              "type": "string",
              "minLength": 1,
              "maxLength": 128,
              "description": "The name of the tool on the Actor's MCP server."
            },
            "arguments": {
              "description": "The tool's arguments, matching its input schema. Omit for a tool that takes none.",
              "type": "object",
              "properties": {},
              "additionalProperties": true
            }
          },
          "required": [
            "actor",
            "tool"
          ],
          "additionalProperties": false
        },
        "annotations": {
          "title": "Call Actor MCP tool",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "call-actor-task",
        "title": "Call Actor task",
        "description": "Run an Actor with the preset input and run options of a saved Actor task.\nFields given in `input` or `callOptions` override only those fields for this run; the task itself is not changed.\nWaits up to waitSecs (default 30s) for completion; returns run status, storage IDs and any output links, never the output rows.\nUse get-dataset-items with the datasetId to fetch results.\n\nUSAGE:\n- Use when the user wants to run a saved task.\n- Use `waitSecs: 0` to start the run and return immediately for long-running tasks.\n\nUSAGE EXAMPLES:\n- user_input: Run my task my-example-task\n- user_input: Run task E2jjCZBezvAZnX8Rb with maxResults set to 10",
        "inputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "minLength": 1,
              "description": "The task to run: its ID, its name (resolved against your own tasks), or \"username/task-name\" for a task owned by someone else."
            },
            "input": {
              "description": "Input fields to override for this run. Only the fields given are replaced; the rest keep the task's saved values. Omit to run with the saved input.",
              "type": "object",
              "properties": {},
              "additionalProperties": true
            },
            "waitSecs": {
              "description": "Seconds to wait for completion (0–45, default 30). Returns with current run status if not terminal within waitSecs.",
              "default": 30,
              "type": "integer",
              "minimum": 0,
              "maximum": 45
            },
            "callOptions": {
              "description": "Optional run config overriding the task's saved run options: memory (MB), timeout (s), build, maxItems (pay-per-result cap), maxTotalChargeUsd (pay-per-event cap).",
              "type": "object",
              "properties": {
                "memory": {
                  "description": "Memory per run in MB. Power of 2 from 128 to 32768.\nThe account memory limit covers all running Actor runs and builds; a run that would exceed it is rejected.",
                  "type": "number",
                  "minimum": 128,
                  "maximum": 32768
                },
                "timeout": {
                  "description": "Maximum runtime for the Actor in seconds. After this time elapses, the Actor will be automatically terminated.\nUse 0 for infinite timeout (no time limit).",
                  "type": "number",
                  "minimum": 0
                },
                "build": {
                  "description": "Tag or number of the Actor build to run (e.g., \"latest\", \"beta\", \"1.2.345\"). If omitted, the Actor's default build is used.",
                  "type": "string"
                },
                "maxItems": {
                  "description": "Pay-per-result Actors only — ignored otherwise.\nCaps billed dataset items; does NOT limit production. Prefer the Actor's own input fields (e.g. maxResults) to bound work.",
                  "type": "integer",
                  "exclusiveMinimum": 0,
                  "maximum": 9007199254740991
                },
                "maxTotalChargeUsd": {
                  "description": "Pay-per-event Actors only — ignored otherwise.\nCaps total USD billed; does NOT limit work. Prefer the Actor's own input fields to bound work.",
                  "type": "number",
                  "exclusiveMinimum": 0
                }
              },
              "additionalProperties": false
            }
          },
          "required": [
            "taskId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "runId": {
              "type": "string",
              "description": "Actor run ID"
            },
            "apifyConsoleUrl": {
              "type": "string",
              "description": "Personalized Apify Console link to the run; present only for Console sessions"
            },
            "actorId": {
              "type": "string",
              "description": "Stable Apify Actor ID from the run record"
            },
            "actorName": {
              "type": "string",
              "description": "\"username/actor-name\""
            },
            "status": {
              "type": "string",
              "description": "Run status: READY | RUNNING | TIMING-OUT | TIMED-OUT | ABORTING | ABORTED | SUCCEEDED | FAILED"
            },
            "statusMessage": {
              "type": "string",
              "description": "Pass-through from Apify run.statusMessage"
            },
            "exitCode": {
              "type": "number",
              "description": "Actor process exit code; populated for terminal states (especially FAILED)"
            },
            "startedAt": {
              "type": "string",
              "description": "ISO timestamp when the run started"
            },
            "finishedAt": {
              "type": "string",
              "description": "ISO timestamp when the run finished (terminal states only)"
            },
            "stats": {
              "type": "object",
              "description": "Run statistics",
              "properties": {
                "runTimeSecs": {
                  "type": "number"
                },
                "computeUnits": {
                  "type": "number"
                },
                "memMaxBytes": {
                  "type": "number"
                }
              }
            },
            "storages": {
              "type": "object",
              "description": "Dataset and key-value store metadata, keyed by alias. \"default\" is always the primary entry.",
              "properties": {
                "datasets": {
                  "type": "object",
                  "description": "Map of dataset alias → metadata. Key \"default\" is always the run's primary dataset.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Dataset ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "itemCount": {
                          "type": "number"
                        },
                        "inflatedBytes": {
                          "type": "number",
                          "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                        },
                        "fields": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Dataset ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "itemCount": {
                        "type": "number"
                      },
                      "inflatedBytes": {
                        "type": "number",
                        "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                      },
                      "fields": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                },
                "keyValueStores": {
                  "type": "object",
                  "description": "Map of key-value store alias → metadata. Key \"default\" is always the run's primary store.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Key-value store ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the store; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "keyCount": {
                          "type": "number",
                          "description": "Total number of keys (omitted when truncated)"
                        },
                        "keys": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Up to 50 key names"
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Key-value store ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the store; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "keyCount": {
                        "type": "number",
                        "description": "Total number of keys (omitted when truncated)"
                      },
                      "keys": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Up to 50 key names"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                }
              }
            },
            "output": {
              "type": "object",
              "additionalProperties": {
                "type": "string"
              },
              "description": "Links to the run's results, keyed by the names the Actor gives its outputs. Links to the default dataset and key-value store open without a token. Absent when the Actor defines no outputs, and in abort responses."
            },
            "tip": {
              "type": "object",
              "description": "Advisory guidance RAG Web Browser wrote to its key-value store under the reserved \"TIP\" key",
              "properties": {
                "message": {
                  "type": "string",
                  "description": "Truncated to 300 characters, with a trailing ellipsis if the Actor's message was longer"
                },
                "level": {
                  "type": "string",
                  "enum": [
                    "info",
                    "warning"
                  ],
                  "description": "Omitted when the Actor wrote an unrecognized level"
                },
                "recommendedActorId": {
                  "type": "string",
                  "description": "Apify Actor ID the tip recommends, when it names one"
                },
                "caveat": {
                  "type": "string",
                  "description": "Present when this session cannot run the Actor the tip recommends"
                }
              },
              "required": [
                "message"
              ]
            },
            "summary": {
              "type": "string",
              "description": "Past-tense summary of the run state"
            },
            "nextStep": {
              "type": "string",
              "description": "One primary follow-up action with identifiers interpolated"
            },
            "usageNotice": {
              "type": "string",
              "description": "Present when the account is close to its monthly usage limit: what the user can do before runs get blocked. Pass it on to the user."
            }
          },
          "required": [
            "runId",
            "actorId",
            "status",
            "storages",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Call Actor task",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        },
        "execution": {
          "taskSupport": "optional"
        }
      },
      {
        "name": "create-actor",
        "title": "Create Actor",
        "description": "Create a new private Actor in your account, with one version holding the files you give. It never changes an existing Actor: the platform refuses a name your account already uses.\n- files: every file with its path and content. Binary files take base64 content with encoding base64; files with a binary extension such as .png default to it.\nThe platform sets the name field of .actor/actor.json to the Actor name, so the result lists each file's hash and the version's revision as stored.\nautoBuild starts a build after creating the Actor and returns without waiting.\n\nUSAGE:\n- Use to upload new Actor code to the Apify platform for the first time.\n\nUSAGE EXAMPLES:\n- user_input: Create an Actor called hacker-news-scraper from these files",
        "inputSchema": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "minLength": 1,
              "description": "Name of the new Actor, without a username, for example my-scraper."
            },
            "title": {
              "description": "Display title, for example My Scraper.",
              "type": "string",
              "minLength": 1
            },
            "description": {
              "description": "A short description of what the Actor does.",
              "type": "string"
            },
            "files": {
              "minItems": 1,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string",
                    "minLength": 1,
                    "description": "Path relative to the Actor root, for example src/main.js."
                  },
                  "content": {
                    "type": "string",
                    "description": "The whole file content: text as is, or base64 when encoding is base64."
                  },
                  "encoding": {
                    "description": "utf8 for text, base64 for binary files. Defaults to base64 for binary extensions such as .png and to utf8 otherwise.",
                    "type": "string",
                    "enum": [
                      "utf8",
                      "base64"
                    ]
                  }
                },
                "required": [
                  "path",
                  "content"
                ],
                "additionalProperties": false
              },
              "description": "The Actor's files, each with its whole content."
            },
            "versionNumber": {
              "description": "Number of the version in MAJOR.MINOR form. Default: the version in .actor/actor.json, or 0.0 when it has none.",
              "type": "string"
            },
            "buildTag": {
              "description": "Tag that builds of the version get. The platform uses latest when it is omitted.",
              "type": "string",
              "minLength": 1
            },
            "autoBuild": {
              "default": false,
              "description": "Start a build of the version after creating the Actor, and return without waiting. Default: false.",
              "type": "boolean"
            }
          },
          "required": [
            "name",
            "files"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "ID of the new Actor"
            },
            "fullName": {
              "type": "string",
              "description": "Actor full name, username/name"
            },
            "versionNumber": {
              "type": "string",
              "description": "Version number, e.g. 0.0"
            },
            "revision": {
              "type": "string",
              "description": "Identifies the stored file set; the same value a later read of the version returns"
            },
            "files": {
              "type": "array",
              "description": "The files as stored, sorted by path",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string",
                    "description": "Path relative to the Actor root"
                  },
                  "sizeBytes": {
                    "type": "number",
                    "description": "Size of the decoded bytes"
                  },
                  "hash": {
                    "type": "string",
                    "description": "First 16 hex characters of the SHA-256 of the bytes"
                  }
                },
                "required": [
                  "path",
                  "sizeBytes",
                  "hash"
                ]
              }
            },
            "build": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Build ID"
                },
                "actorId": {
                  "type": "string",
                  "description": "ID of the Actor the build belongs to"
                },
                "buildNumber": {
                  "type": "string",
                  "description": "Build number, e.g. 0.1.12"
                },
                "status": {
                  "type": "string",
                  "description": "Build status, e.g. RUNNING, SUCCEEDED, FAILED"
                },
                "startedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp"
                },
                "finishedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp; null while the build is running"
                },
                "apifyConsoleUrl": {
                  "type": "string",
                  "description": "Personalized Apify Console link to the build; present only for Console sessions"
                }
              },
              "required": [
                "id",
                "actorId",
                "buildNumber",
                "status",
                "startedAt",
                "finishedAt"
              ]
            },
            "buildError": {
              "type": "string",
              "description": "Why the build did not start; set when autoBuild was true and the write succeeded without a build"
            },
            "warnings": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Things to know about the written version, such as empty files the build skips"
            }
          },
          "required": [
            "actorId",
            "fullName",
            "versionNumber",
            "revision",
            "files"
          ]
        },
        "annotations": {
          "title": "Create Actor",
          "readOnlyHint": false,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "create-actor-task",
        "title": "Create Actor task",
        "description": "Create a saved Actor task: a reusable configuration of a single Actor, adapted for a specific\nuse case. A task stores the Actor input and run options such as the build, memory, and timeout, and can be\nrun repeatedly from Apify Console, Schedules, or the API, so the user does not have to configure the Actor\nagain for every run. Use call-actor-task to run a saved task.\n\nCreating a task does not make it public. The public display configuration (`publicConfig`) can be set here or later with update-actor-task; either way the task stays private until it is published with publish-actor-task.\n\nUSAGE:\n- Use when the user wants to save an Actor configuration for repeated use.\n- When the user's intent is clear, pick sensible values for unspecified input fields from the Actor's input schema, state the choices, and proceed instead of asking.\n- When the user names the Actor loosely (e.g. \"the troubleshooter Actor from jane.doe\"), resolve it with search-actors instead of asking for the exact ID or guessing one.\n- Once you have the exact Actor ID, read its input schema with fetch-actor-details before setting `input`.\n\nUSAGE EXAMPLES:\n- user_input: Save this instagram-scraper config as a task called daily-posts",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "minLength": 1,
              "description": "The Actor to create the task for: its ID, its name (resolved against your own Actors), or \"username/actor-name\" for an Actor owned by someone else."
            },
            "name": {
              "description": "Name of the task, unique within the account: 3-63 characters, letters, digits and dashes only (e.g. \"my-task\"). Generated from the Actor name when omitted.",
              "type": "string",
              "minLength": 3,
              "maxLength": 63,
              "pattern": "^([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9])$"
            },
            "input": {
              "description": "The input JSON the task runs the Actor with.",
              "type": "object",
              "properties": {},
              "additionalProperties": true
            },
            "title": {
              "description": "Human-readable title of the task.",
              "type": "string"
            },
            "description": {
              "description": "Short description of what the task does.",
              "type": "string"
            },
            "build": {
              "description": "Actor build tag or number to run, e.g. \"latest\".",
              "type": "string"
            },
            "timeoutSecs": {
              "description": "Run timeout in seconds; 0 means no timeout.",
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991
            },
            "memoryMbytes": {
              "description": "Memory limit for the run in megabytes.",
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "publicConfig": {
              "description": "Public display configuration of the task's landing page. Setting it does not publish the task and requires write access to the Actor.",
              "type": "object",
              "properties": {
                "seoTitle": {
                  "description": "Title shown on the public landing page and in search results. At most 60 characters.",
                  "type": "string",
                  "maxLength": 60
                },
                "seoDescription": {
                  "description": "Description shown on the public landing page. Required to publish. At most 160 characters.",
                  "type": "string",
                  "maxLength": 160
                },
                "inputSchemaFields": {
                  "description": "Names of the input fields to display on the public page. At least one valid field is required to publish; the names must exist in the task input.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "datasetName": {
                  "description": "Name of the dataset whose schema provides the views.",
                  "type": "string"
                },
                "datasetView": {
                  "description": "View key from the Actor's dataset schema. Required to publish; ask the user, no tool lists dataset views.",
                  "type": "string"
                }
              },
              "additionalProperties": false
            }
          },
          "required": [
            "actorId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "description": "ID of the task"
            },
            "actorId": {
              "type": "string",
              "description": "ID of the Actor the task belongs to"
            },
            "name": {
              "type": "string",
              "description": "Name of the task"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the task"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Short description of the task"
            },
            "publishedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the task was published (ISO 8601); null when the task is not published"
            },
            "publicConfig": {
              "anyOf": [
                {
                  "type": "object",
                  "properties": {
                    "seoTitle": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "seoDescription": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "inputSchemaFields": {
                      "anyOf": [
                        {
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetName": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetView": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    }
                  }
                },
                {
                  "type": "null"
                }
              ],
              "description": "Public display configuration of the task landing page"
            },
            "input": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "description": "The stored task input, as the API returns it; fields the Actor declares as secret are encrypted placeholders, never plaintext. Its keys are what `publicConfig.inputSchemaFields` can use."
            }
          },
          "required": [
            "taskId",
            "actorId",
            "name",
            "title",
            "description",
            "publishedAt",
            "publicConfig",
            "input"
          ]
        },
        "annotations": {
          "title": "Create Actor task",
          "readOnlyHint": false,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": false
        }
      },
      {
        "name": "create-actor-version",
        "title": "Create Actor version",
        "description": "Add a new version to an existing Actor, with the files you give or as a copy of another version. It never changes an existing version: the platform refuses a versionNumber the Actor already has.\n- files: every file with its path and content. Binary files take base64 content with encoding base64; files with a binary extension such as .png default to it.\n- copyFromVersion: copies that version's files and non-secret environment variables on the server, so no file content passes through the call. Only versions stored as files can be copied.\nbuildTag has no default, and a copy does not take the tag of the version it copies: without buildTag, builds of the new version get no tag, so they never move a tag such as latest.\nautoBuild starts a build after creating the version and returns without waiting.\n\nUSAGE:\n- Use to make a working copy of a version to change and test while runs keep using the tagged build.\n\nUSAGE EXAMPLES:\n- user_input: Copy version 0.1 of my Actor john/my-scraper to a new version 0.2",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "description": "The Actor to add the version to: its ID, its name (resolved against your own Actors), or its full name as username/name or username~name."
            },
            "versionNumber": {
              "type": "string",
              "minLength": 1,
              "description": "Number of the new version in MAJOR.MINOR form, for example 0.2."
            },
            "copyFromVersion": {
              "description": "The version to copy instead of sending files, for example 0.1.",
              "type": "string",
              "minLength": 1
            },
            "files": {
              "description": "The version's files, each with its whole content.",
              "minItems": 1,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string",
                    "minLength": 1,
                    "description": "Path relative to the Actor root, for example src/main.js."
                  },
                  "content": {
                    "type": "string",
                    "description": "The whole file content: text as is, or base64 when encoding is base64."
                  },
                  "encoding": {
                    "description": "utf8 for text, base64 for binary files. Defaults to base64 for binary extensions such as .png and to utf8 otherwise.",
                    "type": "string",
                    "enum": [
                      "utf8",
                      "base64"
                    ]
                  }
                },
                "required": [
                  "path",
                  "content"
                ],
                "additionalProperties": false
              }
            },
            "buildTag": {
              "description": "Tag that builds of the new version get, for example beta. No default: without it, they get no tag.",
              "type": "string",
              "minLength": 1
            },
            "autoBuild": {
              "default": false,
              "description": "Start a build of the new version after creating it, and return without waiting. Default: false.",
              "type": "boolean"
            }
          },
          "required": [
            "actor",
            "versionNumber"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "Actor ID"
            },
            "fullName": {
              "type": "string",
              "description": "Actor full name, username/name"
            },
            "versionNumber": {
              "type": "string",
              "description": "Number of the new version, e.g. 0.2"
            },
            "revision": {
              "type": "string",
              "description": "Identifies the stored file set; the same value a later read of the version returns"
            },
            "files": {
              "type": "array",
              "description": "The files as stored, sorted by path",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string",
                    "description": "Path relative to the Actor root"
                  },
                  "sizeBytes": {
                    "type": "number",
                    "description": "Size of the decoded bytes"
                  },
                  "hash": {
                    "type": "string",
                    "description": "First 16 hex characters of the SHA-256 of the bytes"
                  }
                },
                "required": [
                  "path",
                  "sizeBytes",
                  "hash"
                ]
              }
            },
            "build": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Build ID"
                },
                "actorId": {
                  "type": "string",
                  "description": "ID of the Actor the build belongs to"
                },
                "buildNumber": {
                  "type": "string",
                  "description": "Build number, e.g. 0.1.12"
                },
                "status": {
                  "type": "string",
                  "description": "Build status, e.g. RUNNING, SUCCEEDED, FAILED"
                },
                "startedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp"
                },
                "finishedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp; null while the build is running"
                },
                "apifyConsoleUrl": {
                  "type": "string",
                  "description": "Personalized Apify Console link to the build; present only for Console sessions"
                }
              },
              "required": [
                "id",
                "actorId",
                "buildNumber",
                "status",
                "startedAt",
                "finishedAt"
              ]
            },
            "buildError": {
              "type": "string",
              "description": "Why the build did not start; set when autoBuild was true and the write succeeded without a build"
            },
            "warnings": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Things to know about the written version, such as empty files the build skips"
            }
          },
          "required": [
            "actorId",
            "fullName",
            "versionNumber",
            "revision",
            "files"
          ]
        },
        "annotations": {
          "title": "Create Actor version",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "create-schedule",
        "title": "Create schedule",
        "description": "Create a schedule that runs Actors and saved Actor tasks automatically on a cron cadence. Each action\nruns one Actor (with its own input and run options) or one task (its stored input, optionally with top-level\noverrides); Actor and task names are resolved to IDs before the schedule is saved.\nThe schedule is created enabled unless `isEnabled: false` is passed, and fires in `timezone` (default UTC).\nUp to 10 Actor actions and 10 task actions; while a previous run from an action is still running, the next one\nis skipped (`isExclusive`, default true).\nA schedule cannot be triggered manually here; to run the Actor or task right now, use call-actor.\n\nUSAGE:\n- Use when the user wants an Actor or task to run repeatedly at set times.\n- Turn the user's wording into a 5-field cron expression plus their time zone; use @daily-style shortcuts only when no time is named, because they fire at a random offset within the period.\n- When the user names the Actor loosely, resolve it with search-actors instead of guessing an ID.\n- Once you have the exact Actor, read its input schema with fetch-actor-details before setting an action's input.\n- To keep the configuration reusable outside the schedule, save it with create-actor-task first and schedule the task.\n\nUSAGE EXAMPLES:\n- user_input: Run my task insta-daily every day at 9am Prague time\n- user_input: Schedule apify/instagram-scraper every Monday morning with this input",
        "inputSchema": {
          "type": "object",
          "properties": {
            "name": {
              "description": "Name of the schedule, unique within the account: 3-63 characters, letters, digits and dashes only (e.g. \"insta-daily\"). Generated when omitted.",
              "type": "string",
              "minLength": 3,
              "maxLength": 63
            },
            "title": {
              "description": "Human-readable title, at most 40 characters. Generated from the name when omitted.",
              "type": "string",
              "maxLength": 40
            },
            "description": {
              "description": "What the schedule is for.",
              "type": "string",
              "maxLength": 5000
            },
            "cronExpression": {
              "type": "string",
              "minLength": 1,
              "maxLength": 100,
              "description": "When the schedule fires, as a standard 5-field cron expression \"minute hour day-of-month month day-of-week\" evaluated in `timezone`. Examples: \"0 9 * * *\" daily at 09:00, \"0 */6 * * *\" every 6 hours, \"0 9 * * 1\" Mondays at 09:00, \"0 0 1 * *\" on the 1st of each month. The shortcuts @hourly, @daily, @weekly, @monthly and @yearly fire at a random offset inside their period (@daily somewhere between 00:05 and 06:00), so use them only when the user names no time. An optional leading seconds field is accepted; the minimum interval between runs is 10 seconds."
            },
            "timezone": {
              "description": "IANA time zone the cron expression is evaluated in, e.g. \"Europe/Prague\", \"America/New_York\", \"Asia/Tokyo\". Default \"UTC\". Take it from the user's wording (\"9am Prague time\").",
              "type": "string",
              "minLength": 1
            },
            "isEnabled": {
              "default": true,
              "description": "Whether the schedule fires. Defaults to true, so it starts at its next cron time; pass false to create it paused.",
              "type": "boolean"
            },
            "isExclusive": {
              "description": "If true (the default), an action is skipped while its previous scheduled run is still running.",
              "type": "boolean"
            },
            "actions": {
              "minItems": 1,
              "maxItems": 20,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "actorId": {
                    "description": "Actor to run: its ID, its name (resolved against your own Actors), or \"username/actor-name\". Give either actorId or taskId, never both.",
                    "type": "string",
                    "minLength": 1
                  },
                  "taskId": {
                    "description": "Task to run: its ID, its name (resolved against your own tasks), or \"username/task-name\".",
                    "type": "string",
                    "minLength": 1
                  },
                  "input": {
                    "description": "For an Actor: the input JSON it runs with. For a task: top-level keys that override the stored task input for this run (shallow merge; a nested object replaces the stored one).",
                    "type": "object",
                    "properties": {},
                    "additionalProperties": true
                  },
                  "build": {
                    "description": "Actor actions only: build tag or number to run, e.g. \"latest\".",
                    "type": "string"
                  },
                  "timeoutSecs": {
                    "description": "Actor actions only: run timeout in seconds; 0 means no timeout.",
                    "type": "integer",
                    "minimum": 0,
                    "maximum": 9007199254740991
                  },
                  "memoryMbytes": {
                    "description": "Actor actions only: memory limit for the run in megabytes.",
                    "type": "integer",
                    "exclusiveMinimum": 0,
                    "maximum": 9007199254740991
                  },
                  "restartOnError": {
                    "description": "Actor actions only: restart the run when it fails.",
                    "type": "boolean"
                  }
                },
                "additionalProperties": false
              },
              "description": "What runs at each firing: one entry per Actor or task. At most 10 Actor entries and 10 task entries, counted separately."
            }
          },
          "required": [
            "cronExpression",
            "actions"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "scheduleId": {
              "type": "string",
              "description": "ID of the schedule"
            },
            "name": {
              "type": "string",
              "description": "Name of the schedule"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the schedule"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Description of the schedule"
            },
            "cronExpression": {
              "type": "string",
              "description": "When the schedule fires, as a cron expression"
            },
            "timezone": {
              "type": "string",
              "description": "Time zone the cron expression is evaluated in"
            },
            "isEnabled": {
              "type": "boolean",
              "description": "Whether the schedule fires"
            },
            "isExclusive": {
              "type": "boolean",
              "description": "Whether an action is skipped while its previous scheduled run is still running"
            },
            "nextRunAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Next firing time (ISO 8601); null while the schedule is disabled"
            },
            "lastRunAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Last firing time (ISO 8601); null when the schedule has not fired yet"
            },
            "createdAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the schedule was created (ISO 8601)"
            },
            "modifiedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the schedule was last changed (ISO 8601)"
            },
            "actions": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "actorId": {
                    "type": "string",
                    "description": "ID of the Actor this action runs (Actor actions only)"
                  },
                  "taskId": {
                    "type": "string",
                    "description": "ID of the task this action runs (task actions only)"
                  },
                  "input": {
                    "anyOf": [
                      {
                        "type": "object"
                      },
                      {
                        "type": "array"
                      },
                      {
                        "type": "string"
                      },
                      {
                        "type": "number"
                      },
                      {
                        "type": "boolean"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "The Actor input, or the overrides applied on top of the stored task input; secret fields are encrypted placeholders. A non-JSON Actor input body is returned as a string."
                  },
                  "build": {
                    "type": "string",
                    "description": "Actor build tag or number (Actor actions only)"
                  },
                  "timeoutSecs": {
                    "type": "number",
                    "description": "Run timeout in seconds (Actor actions only)"
                  },
                  "memoryMbytes": {
                    "type": "number",
                    "description": "Run memory limit in megabytes (Actor actions only)"
                  },
                  "restartOnError": {
                    "type": "boolean",
                    "description": "Restart the run when it fails (Actor actions only)"
                  }
                }
              },
              "description": "What the schedule runs, in the same shape the schedule tools accept as input"
            }
          },
          "required": [
            "scheduleId",
            "name",
            "title",
            "description",
            "cronExpression",
            "timezone",
            "isEnabled",
            "isExclusive",
            "nextRunAt",
            "lastRunAt",
            "createdAt",
            "modifiedAt",
            "actions"
          ]
        },
        "annotations": {
          "title": "Create schedule",
          "readOnlyHint": false,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": false
        }
      },
      {
        "name": "delete-actor-version",
        "title": "Delete Actor version",
        "description": "Delete one version of an Actor, with its source and environment variables; a deleted version cannot be restored. The platform refuses to delete an Actor's last version.\nThe version's builds stay, and so do the tags that point to them: a run with such a tag still uses that build. A build of the version that is still running keeps running, and takes its tag if it succeeds.\n\nUSAGE:\n- Use only when the user explicitly wants the version removed.\n\nUSAGE EXAMPLES:\n- user_input: Delete version 0.2 of my Actor john/my-scraper",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "description": "The Actor to delete the version from: its ID, its name (resolved against your own Actors), or its full name as username/name or username~name."
            },
            "versionNumber": {
              "type": "string",
              "minLength": 1,
              "description": "The version to delete, in MAJOR.MINOR form, for example 0.2."
            },
            "expectedRevision": {
              "description": "The revision of the version when you read it. When given, the delete is refused if any file of the version changed since. Only a version stored as files has a revision.",
              "type": "string"
            }
          },
          "required": [
            "actor",
            "versionNumber"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "Actor ID"
            },
            "fullName": {
              "type": "string",
              "description": "Actor full name, username/name"
            },
            "versionNumber": {
              "type": "string",
              "description": "Number of the deleted version"
            },
            "deleted": {
              "type": "boolean",
              "description": "Always true"
            },
            "tags": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Tags that point to a build of the deleted version, empty when none; runs with such a tag still use that build"
            }
          },
          "required": [
            "actorId",
            "fullName",
            "versionNumber",
            "deleted",
            "tags"
          ]
        },
        "annotations": {
          "title": "Delete Actor version",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "delete-schedule",
        "title": "Delete schedule",
        "description": "Delete a schedule permanently. Its future runs stop; runs that already started are not affected, and the\nActors and tasks it referenced are kept. To stop a schedule temporarily, disable it instead with update-schedule.\n\nUSAGE:\n- Use only when the user explicitly wants the schedule removed.\n\nUSAGE EXAMPLES:\n- user_input: Delete my schedule insta-daily\n- user_input: Remove schedule E2jjCZBezvAZnX8Rb",
        "inputSchema": {
          "type": "object",
          "properties": {
            "scheduleId": {
              "type": "string",
              "minLength": 1,
              "description": "The schedule to delete: its ID, its name (resolved against your own schedules), or \"username/schedule-name\" for a schedule owned by someone else."
            }
          },
          "required": [
            "scheduleId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "scheduleId": {
              "type": "string",
              "description": "ID of the deleted schedule"
            },
            "name": {
              "type": "string",
              "description": "Name of the deleted schedule"
            },
            "deleted": {
              "type": "boolean",
              "description": "Always true; the schedule no longer exists"
            }
          },
          "required": [
            "scheduleId",
            "name",
            "deleted"
          ]
        },
        "annotations": {
          "title": "Delete schedule",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "fetch-actor-details",
        "title": "Fetch Actor details",
        "description": "Get detailed information about an Actor by its ID or full name (format: \"username/name\", e.g., \"apify/rag-web-browser\").\n\nRequires the exact ID or full name — do not construct a plausible-looking name and call this tool with it. If you only have a description, a partial name, or a name you have not seen in this conversation, find it with search-actors first.\n\nUse 'output' to control returned information:\n- Default: all fields except outputSchema and serverInterface. Server Actors always get a one-line server interface summary unless serverInterface is true or a selector.\n- Selective: set only the fields you need to true, e.g. output: { inputSchema: true }\n- Common patterns: inputSchema only, description + readme, serverInterface: true (every operation in full when they fit, an index of them otherwise) or \"GET /search\" (one operation in full) for Server Actors\n\nThe 'readme' field returns the summary when available, full README otherwise.\nUse when querying Actor details, documentation, or input requirements.\nIt does not connect to an MCP server Actor; fetch-actor-mcp-tool-list lists its MCP tools.\n\nEXAMPLES:\n- What does apify/web-fetch do?\n- What is the input schema for apify/web-scraper?\n- What HTTP operations does this Server Actor expose?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "Actor ID or full name in the format \"username/name\", e.g., \"apify/rag-web-browser\"."
            },
            "output": {
              "description": "Specify which information to include in the response to save tokens.",
              "type": "object",
              "properties": {
                "description": {
                  "description": "Include Actor description text only.",
                  "type": "boolean"
                },
                "stats": {
                  "description": "Include usage statistics (users, runs, success rate).",
                  "type": "boolean"
                },
                "pricing": {
                  "description": "Include pricing model and costs.",
                  "type": "boolean"
                },
                "rating": {
                  "description": "Include user rating (out of 5 stars).",
                  "type": "boolean"
                },
                "metadata": {
                  "description": "Include developer, categories, last modified date, and deprecation status.",
                  "type": "boolean"
                },
                "inputSchema": {
                  "description": "Include required input parameters schema.",
                  "type": "boolean"
                },
                "readme": {
                  "description": "Include Actor README documentation (summary when available, full otherwise).",
                  "type": "boolean"
                },
                "outputSchema": {
                  "description": "Include the JSON Schema the Actor declares for items of its default dataset. Over 65536 bytes it is reduced to field names and types, and left out when those are over the limit too.",
                  "type": "boolean"
                },
                "serverInterface": {
                  "description": "Server Actor HTTP API. true: every operation with its parameters and request body schema when they fit; otherwise an index with one entry per operation.\n\"METHOD /path\" (e.g. \"GET /search\"): that one operation in full.\nEach is limited to 262144 UTF-8 bytes.",
                  "type": [
                    "boolean",
                    "string"
                  ]
                }
              },
              "additionalProperties": false
            }
          },
          "required": [
            "actor"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorInfo": {
              "type": "object",
              "properties": {
                "title": {
                  "type": "string",
                  "description": "Actor title"
                },
                "url": {
                  "type": "string",
                  "description": "Actor URL"
                },
                "id": {
                  "type": "string",
                  "description": "Actor ID"
                },
                "fullName": {
                  "type": "string",
                  "description": "Full Actor name (username/name)"
                },
                "pictureUrl": {
                  "type": "string",
                  "description": "Actor picture URL"
                },
                "developer": {
                  "type": "object",
                  "properties": {
                    "username": {
                      "type": "string",
                      "description": "Developer username"
                    },
                    "isOfficialApify": {
                      "type": "boolean",
                      "description": "Whether the actor is developed by Apify"
                    },
                    "url": {
                      "type": "string",
                      "description": "Developer profile URL"
                    }
                  },
                  "required": [
                    "username",
                    "isOfficialApify",
                    "url"
                  ]
                },
                "description": {
                  "type": "string",
                  "description": "Actor description"
                },
                "categories": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "description": "Actor categories"
                },
                "pricing": {
                  "type": "object",
                  "properties": {
                    "model": {
                      "type": "string",
                      "description": "Pricing model (FREE, PRICE_PER_DATASET_ITEM, FLAT_PRICE_PER_MONTH, PAY_PER_EVENT)"
                    },
                    "userTier": {
                      "type": "string",
                      "enum": [
                        "FREE",
                        "BRONZE",
                        "SILVER",
                        "GOLD",
                        "PLATINUM",
                        "DIAMOND"
                      ],
                      "description": "The user's plan tier used to resolve pricing (always the user's tier, even if a different tier was used as fallback)"
                    },
                    "pricePerUnit": {
                      "type": "number",
                      "description": "Price per unit (for non-free models)"
                    },
                    "unitName": {
                      "type": "string",
                      "description": "Unit name for pricing"
                    },
                    "trialMinutes": {
                      "type": "number",
                      "description": "Trial period in minutes"
                    },
                    "tieredPricing": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "tier": {
                            "type": "string",
                            "description": "Tier name"
                          },
                          "pricePerUnit": {
                            "type": "number",
                            "description": "Price per unit for this tier"
                          }
                        }
                      },
                      "description": "Tiered pricing information"
                    },
                    "events": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "title": {
                            "type": "string",
                            "description": "Event title"
                          },
                          "description": {
                            "type": "string",
                            "description": "Event description"
                          },
                          "priceUsd": {
                            "type": "number",
                            "description": "Price in USD"
                          },
                          "tieredPricing": {
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "tier": {
                                  "type": "string"
                                },
                                "priceUsd": {
                                  "type": "number"
                                }
                              }
                            }
                          }
                        }
                      },
                      "description": "Event-based pricing information"
                    },
                    "pricingNote": {
                      "type": "string",
                      "description": "Note naming the resolved tier; only emitted in simplified mode when the actor has multiple tiers and they resolve consistently"
                    },
                    "eventDescriptionsOmitted": {
                      "type": "boolean",
                      "description": "Whether event descriptions were omitted because the actor has many pricing events"
                    },
                    "eventDescriptionsNote": {
                      "type": "string",
                      "description": "Note explaining that event descriptions were omitted and full details are available via fetch-actor-details"
                    }
                  },
                  "required": [
                    "model"
                  ]
                },
                "defaultMemoryMbytes": {
                  "type": "number",
                  "description": "Memory in megabytes the platform gives a run started without one; absent when the Actor computes it from the input. Returned by fetch-actor-details only"
                },
                "actorStartCostAtDefaultMemoryUsd": {
                  "type": "number",
                  "description": "Cost in USD of starting one run at `defaultMemoryMbytes`, for the user's tier: the Actor start price times the started GB of memory. Returned by fetch-actor-details only"
                },
                "stats": {
                  "type": "object",
                  "properties": {
                    "totalUsers": {
                      "type": "number",
                      "description": "Total users"
                    },
                    "monthlyUsers": {
                      "type": "number",
                      "description": "Monthly active users"
                    }
                  }
                },
                "rating": {
                  "type": "object",
                  "properties": {
                    "average": {
                      "type": "number",
                      "description": "Average rating"
                    },
                    "count": {
                      "type": "number",
                      "description": "Number of ratings"
                    }
                  }
                },
                "modifiedAt": {
                  "type": "string",
                  "description": "Last modification date"
                },
                "isDeprecated": {
                  "type": "boolean",
                  "description": "Whether the Actor is deprecated"
                },
                "inputFields": {
                  "type": "object",
                  "description": "Compact JSON-Schema-shaped descriptor of the Actor input; only `type` is preserved per field.",
                  "properties": {
                    "type": {
                      "type": "string",
                      "description": "Always `\"object\"`."
                    },
                    "properties": {
                      "type": "object",
                      "description": "Map of input field name to its type descriptor.",
                      "additionalProperties": {
                        "type": "object",
                        "properties": {
                          "type": {
                            "anyOf": [
                              {
                                "type": "string"
                              },
                              {
                                "type": "array",
                                "items": {
                                  "type": "string"
                                }
                              }
                            ],
                            "description": "JSON Schema field type — string or array of strings."
                          }
                        },
                        "required": [
                          "type"
                        ]
                      }
                    },
                    "required": {
                      "type": "array",
                      "items": {
                        "type": "string"
                      },
                      "description": "Names of required input fields."
                    }
                  },
                  "required": [
                    "type",
                    "properties"
                  ]
                },
                "inputFieldsTruncated": {
                  "type": "boolean",
                  "description": "Present and `true` when `inputFields` was truncated. Some required fields may be missing."
                },
                "inputFieldsTotalCount": {
                  "type": "number",
                  "description": "Total number of input fields before truncation; present only when `inputFields` was truncated."
                }
              },
              "required": [
                "url",
                "id",
                "fullName"
              ]
            },
            "readme": {
              "type": "string",
              "description": "Actor README summary when available, otherwise the full README documentation."
            },
            "inputSchema": {
              "type": "object",
              "description": "Actor input schema."
            },
            "outputSchema": {
              "type": "object",
              "description": "JSON Schema the Actor declares for items of its default dataset: field names and types only when the declaration is over the size limit, empty when the Actor declares none or the names and types are over the limit too."
            },
            "serverInterface": {
              "type": "object",
              "properties": {
                "tenancy": {
                  "type": "string",
                  "enum": [
                    "single-tenant",
                    "multi-tenant"
                  ],
                  "description": "single-tenant: the first request starts a run in your account; multi-tenant: requests are charged per event and start no run in your account"
                },
                "idleTimeoutSecs": {
                  "type": "integer",
                  "description": "Single-tenant: how long the run the first request starts stays up without requests"
                },
                "baseUrl": {
                  "type": "string",
                  "description": "Where the Actor's server answers; only when no tool sends to it"
                },
                "operationCount": {
                  "type": "integer",
                  "description": "All documented operations, whatever `operations` holds"
                },
                "operations": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "method": {
                        "type": "string",
                        "description": "HTTP method"
                      },
                      "path": {
                        "type": "string",
                        "description": "Path template; each {name} is a path parameter"
                      },
                      "summary": {
                        "type": "string",
                        "description": "What the operation does"
                      },
                      "description": {
                        "type": "string",
                        "description": "Full description from the API reference"
                      },
                      "parameters": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "name": {
                              "type": "string",
                              "description": "Parameter name"
                            },
                            "in": {
                              "type": "string",
                              "enum": [
                                "path",
                                "query"
                              ],
                              "description": "Where the parameter goes"
                            },
                            "isRequired": {
                              "type": "boolean",
                              "description": "Whether the parameter is required"
                            },
                            "description": {
                              "type": "string",
                              "description": "What the parameter does"
                            },
                            "schema": {
                              "type": "object",
                              "description": "JSON schema of the value"
                            },
                            "example": {
                              "anyOf": [
                                {
                                  "type": "object"
                                },
                                {
                                  "type": "array"
                                },
                                {
                                  "type": "string"
                                },
                                {
                                  "type": "number"
                                },
                                {
                                  "type": "boolean"
                                },
                                {
                                  "type": "null"
                                }
                              ],
                              "description": "An example value"
                            },
                            "examples": {
                              "type": "object",
                              "description": "Named example values, as the API schema gives them"
                            }
                          },
                          "required": [
                            "name",
                            "in",
                            "isRequired"
                          ]
                        },
                        "description": "Path and query parameters"
                      },
                      "requestBody": {
                        "type": "object",
                        "properties": {
                          "isRequired": {
                            "type": "boolean",
                            "description": "Whether the body is required"
                          },
                          "schema": {
                            "type": "object",
                            "description": "JSON schema of the body, sent as JSON; absent for a body that is not JSON"
                          },
                          "example": {
                            "anyOf": [
                              {
                                "type": "object"
                              },
                              {
                                "type": "array"
                              },
                              {
                                "type": "string"
                              },
                              {
                                "type": "number"
                              },
                              {
                                "type": "boolean"
                              },
                              {
                                "type": "null"
                              }
                            ],
                            "description": "An example value"
                          },
                          "examples": {
                            "type": "object",
                            "description": "Named example values, as the API schema gives them"
                          },
                          "contentTypes": {
                            "type": "array",
                            "items": {
                              "type": "string"
                            },
                            "description": "Media types of a body that is not JSON, which cannot be sent as JSON"
                          }
                        },
                        "required": [
                          "isRequired"
                        ],
                        "description": "Only when the operation takes a body"
                      }
                    },
                    "required": [
                      "method",
                      "path",
                      "parameters"
                    ]
                  },
                  "description": "With `output.serverInterface: true`, every operation in full when they fit the inline limit; with \"METHOD /path\", that one operation. Absent in the default summary"
                },
                "operationIndex": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "method": {
                        "type": "string",
                        "description": "HTTP method"
                      },
                      "path": {
                        "type": "string",
                        "description": "Path template; each {name} is a path parameter"
                      },
                      "summary": {
                        "type": "string",
                        "description": "What the operation does"
                      },
                      "requiredInputs": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Required parameter names, and \"request body\" when the body is required"
                      }
                    },
                    "required": [
                      "method",
                      "path",
                      "requiredInputs"
                    ]
                  },
                  "description": "One entry per operation when the operations in full exceed the inline limit; \"METHOD /path\" then returns one in full"
                },
                "omittedOperationCount": {
                  "type": "integer",
                  "description": "Operations left out of `operationIndex` when it exceeds the inline limit itself"
                }
              },
              "required": [
                "tenancy",
                "operationCount"
              ]
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          }
        },
        "annotations": {
          "title": "Fetch Actor details",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "fetch-actor-mcp-tool-list",
        "title": "Fetch Actor MCP tool list",
        "description": "List an Actor's MCP tools with each tool's name, description, input schema, annotations, and metadata, as the server reports them. call-actor-mcp-tool calls one of them by name.\nEach call asks the server again; nothing is cached. It connects with your Apify API token. Connecting can start a Server Actor run in your account, kept until its idle timeout; a multi-tenant Server Actor charges per event.\n\nUSAGE:\n- Use when the user asks which MCP tools an Actor provides, or before calling one of them.\n\nUSAGE EXAMPLES:\n- user_input: What tools does username/name provide?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "The MCP server Actor: its ID, or its name in the \"username/name\" form."
            }
          },
          "required": [
            "actor"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "tools": {
              "type": "array",
              "items": {
                "type": "object"
              },
              "description": "The tools on the Actor's MCP server, with their schemas, annotations and metadata."
            }
          },
          "required": [
            "tools"
          ]
        },
        "annotations": {
          "title": "Fetch Actor MCP tool list",
          "readOnlyHint": false,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": false
        }
      },
      {
        "name": "fetch-apify-docs",
        "title": "Fetch Apify docs",
        "description": "Fetch the full content of an Apify or Crawlee documentation page by its URL.\nUse this after finding a relevant page with the search-apify-docs tool.\n\nUSAGE:\n- Use when you need the complete content of a specific docs page for detailed answers.\n\nUSAGE EXAMPLES:\n- user_input: Fetch https://docs.apify.com/platform/actors/running#builds\n- user_input: Fetch https://docs.apify.com/academy\n- user_input: Fetch https://crawlee.dev/docs/guides/basic-concepts",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "minLength": 1,
              "description": "URL of the Apify documentation page to fetch. This should be the full URL, including the protocol (e.g., https://docs.apify.com/)."
            }
          },
          "required": [
            "url"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "description": "The documentation URL that was fetched"
            },
            "content": {
              "type": "string",
              "description": "The full markdown content of the documentation page"
            }
          },
          "required": [
            "url",
            "content"
          ]
        },
        "annotations": {
          "title": "Fetch Apify docs",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-build",
        "title": "Get Actor build",
        "description": "Get the status of an Actor build.\nRead-only. Returns the build (id, actorId, buildNumber, status, startedAt, finishedAt)\nand a summary with one next step.\n- waitSecs (0–45, default 30) waits up to that many seconds for terminal status before returning.\n\nUSAGE:\n- Use to check whether a build has finished and whether it succeeded.\n- Pass waitSecs > 0 to block until terminal (or until the cap elapses).\n\nUSAGE EXAMPLES:\n- user_input: Did build 7aB3xYz9Kq finish?\n- user_input: Wait for build 7aB3xYz9Kq to finish",
        "inputSchema": {
          "type": "object",
          "properties": {
            "buildId": {
              "type": "string",
              "minLength": 1,
              "description": "Build ID, as returned when a build is started"
            },
            "waitSecs": {
              "default": 30,
              "description": "Maximum seconds to wait for the build to reach a terminal state (SUCCEEDED, FAILED, ABORTED, TIMED-OUT). 0 returns immediately with the current status. Cap: 45. Default: 30.",
              "type": "integer",
              "minimum": 0,
              "maximum": 45
            }
          },
          "required": [
            "buildId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "build": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Build ID"
                },
                "actorId": {
                  "type": "string",
                  "description": "ID of the Actor the build belongs to"
                },
                "buildNumber": {
                  "type": "string",
                  "description": "Build number, e.g. 0.1.12"
                },
                "status": {
                  "type": "string",
                  "description": "Build status, e.g. RUNNING, SUCCEEDED, FAILED"
                },
                "startedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp"
                },
                "finishedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp; null while the build is running"
                },
                "apifyConsoleUrl": {
                  "type": "string",
                  "description": "Personalized Apify Console link to the build; present only for Console sessions"
                }
              },
              "required": [
                "id",
                "actorId",
                "buildNumber",
                "status",
                "startedAt",
                "finishedAt"
              ]
            }
          },
          "required": [
            "build"
          ]
        },
        "annotations": {
          "title": "Get Actor build",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-build-list",
        "title": "Get Actor build list",
        "description": "List the Actor builds of the account, newest first by default. Pass actorId to list only the builds of one Actor, for example to find why its latest build failed. Lists builds in every status; there is no status filter.\nRead-only. Returns total, count, offset, limit, desc and items (id, actorId, buildNumber, status, startedAt, finishedAt)\nand a summary with at most one next step. Check a build with get-actor-build by passing its id as buildId. Read why a build failed with get-actor-build-log by passing its id as buildId.\n\nUSAGE:\n- Use to find the ID of a build that failed or that no run references.\n- Use to see recent builds and their statuses, of one Actor or across the account.\n\nUSAGE EXAMPLES:\n- user_input: Why did the last build of my-actor fail?\n- user_input: List the builds of john/my-actor",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "description": "Only list builds of this Actor: its ID, its name (resolved against your own Actors), or its full name as username/name or username~name.",
              "type": "string",
              "minLength": 1
            },
            "offset": {
              "default": 0,
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991,
              "description": "Number of builds to skip at the start. Default: 0."
            },
            "limit": {
              "default": 10,
              "type": "integer",
              "minimum": 1,
              "maximum": 20,
              "description": "Maximum number of builds to return. Default is 10. Maximum is 20."
            },
            "desc": {
              "default": true,
              "type": "boolean",
              "description": "If true, the builds are sorted by startedAt, newest first; false sorts oldest first. Default: true."
            }
          },
          "required": [],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "description": "Total number of items across all pages."
            },
            "count": {
              "type": "number",
              "description": "Number of items returned in this page."
            },
            "offset": {
              "type": "number",
              "description": "Number of items skipped from the start."
            },
            "limit": {
              "type": "number",
              "description": "Maximum number of items requested."
            },
            "desc": {
              "type": "boolean",
              "description": "Whether items are sorted in descending order."
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Build ID"
                  },
                  "actorId": {
                    "type": "string",
                    "description": "ID of the Actor the build belongs to"
                  },
                  "buildNumber": {
                    "type": "string",
                    "description": "Build number, e.g. 0.1.12"
                  },
                  "status": {
                    "type": "string",
                    "description": "Build status, e.g. RUNNING, SUCCEEDED, FAILED"
                  },
                  "startedAt": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "ISO timestamp"
                  },
                  "finishedAt": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "ISO timestamp; null while the build is running"
                  }
                },
                "required": [
                  "id",
                  "actorId",
                  "buildNumber",
                  "status",
                  "startedAt",
                  "finishedAt"
                ]
              },
              "description": "Builds, newest first by default."
            }
          },
          "required": [
            "total",
            "offset",
            "limit",
            "count",
            "items"
          ]
        },
        "annotations": {
          "title": "Get Actor build list",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-build-log",
        "title": "Get Actor build log",
        "description": "Retrieve recent log lines for a specific Actor build.\nThe results will include the last N lines of the build log output as plain text in the `log` field.\n\nUSAGE:\n- Use when a build failed and you need the build log to find the error.\n- Use when you need to inspect the build output while a build is running.\n\nUSAGE EXAMPLES:\n- user_input: Show last 20 lines of the log for build 7aB3xYz9Kq\n- user_input: Why did build 7aB3xYz9Kq fail?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "buildId": {
              "type": "string",
              "minLength": 1,
              "description": "Build ID, as returned when a build is started"
            },
            "lines": {
              "default": 10,
              "type": "integer",
              "minimum": 0,
              "maximum": 50,
              "description": "Output the last NUM lines, instead of the last 10. Pass 0 to return the entire log, up to its last 262144 bytes."
            }
          },
          "required": [
            "buildId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "log": {
              "type": "string",
              "description": "The last N lines of the build log, as plain text"
            }
          },
          "required": [
            "log"
          ]
        },
        "annotations": {
          "title": "Get Actor build log",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-list",
        "title": "Get user Actors list",
        "description": "List the Actors of the authenticated account: the ones it owns and the ones shared with it, private ones included.\nReturns summaries only (id, fullName, title, dates) — use fetch-actor-details with a fullName from the list for the input schema and README. search-actors searches Apify Store instead and never returns private Actors.\nSorted by createdAt (newest first by default); use limit (max 20), offset, and desc to paginate and sort.\n\nUSAGE:\n- Use when you need to know which Actors the account has, for example to find the name of one to run or inspect.\n\nUSAGE EXAMPLES:\n- user_input: List my Actors\n- user_input: Which Actors did I create most recently?\n- user_input: Show my oldest Actors",
        "inputSchema": {
          "type": "object",
          "properties": {
            "offset": {
              "default": 0,
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991,
              "description": "Number of Actors to skip at the start of the list. Default is 0."
            },
            "limit": {
              "default": 10,
              "type": "integer",
              "minimum": 1,
              "maximum": 20,
              "description": "Maximum number of Actors to return. Default is 10. Maximum is 20."
            },
            "desc": {
              "default": true,
              "type": "boolean",
              "description": "If true, the Actors are sorted by createdAt, newest first. Default is true; false lists oldest first."
            }
          },
          "required": [],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "description": "Total number of items across all pages."
            },
            "count": {
              "type": "number",
              "description": "Number of items returned in this page."
            },
            "offset": {
              "type": "number",
              "description": "Number of items skipped from the start."
            },
            "limit": {
              "type": "number",
              "description": "Maximum number of items requested."
            },
            "desc": {
              "type": "boolean",
              "description": "Whether items are sorted in descending order."
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Actor ID."
                  },
                  "name": {
                    "type": "string",
                    "description": "Actor name, unique within the owner account."
                  },
                  "fullName": {
                    "type": "string",
                    "description": "Full Actor name, username/name; the username is the owner."
                  },
                  "title": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "Display title; null when the Actor has none."
                  },
                  "createdAt": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "ISO timestamp when the Actor was created."
                  },
                  "modifiedAt": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "ISO timestamp when the Actor was last modified."
                  },
                  "lastRunStartedAt": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "ISO timestamp when the last run of the Actor started; null when it has never run."
                  }
                },
                "required": [
                  "id",
                  "name",
                  "fullName",
                  "title",
                  "createdAt",
                  "modifiedAt",
                  "lastRunStartedAt"
                ]
              },
              "description": "Actors."
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "total",
            "offset",
            "limit",
            "count",
            "items",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get user Actors list",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-run",
        "title": "Get Actor run",
        "description": "Get detailed information about a specific Actor run.\n\nReturns run result: status, storages (datasets/keyValueStores alias map), output (links to results, when the Actor defines outputs), stats, summary, nextStep.\n- summary describes the past (e.g. \"SUCCEEDED in 22s. 47 items; 3 fields available.\").\n- nextStep prescribes one primary follow-up action with identifiers interpolated (e.g. \"Use get-dataset-items with datasetId=...\").\n- waitSecs (0–45, default 30) waits up to that many seconds for terminal status before returning.\n\nUSAGE:\n- Use to check the status of a run started by any Actor-running tool.\n- Pass waitSecs > 0 to block until terminal (or until the cap elapses).\n\nUSAGE EXAMPLES:\n- user_input: Show details of run y2h7sK3Wc\n- user_input: Wait for run y2h7sK3Wc to finish",
        "inputSchema": {
          "type": "object",
          "properties": {
            "runId": {
              "type": "string",
              "minLength": 1,
              "maxLength": 17,
              "description": "The ID of the Actor run."
            },
            "waitSecs": {
              "default": 30,
              "description": "Maximum seconds to wait for the run to reach a terminal state (SUCCEEDED, FAILED, ABORTED, TIMED-OUT).\n0 returns immediately with the current status. Cap: 45. Default: 30.",
              "type": "integer",
              "minimum": 0,
              "maximum": 45
            }
          },
          "required": [
            "runId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "runId": {
              "type": "string",
              "description": "Actor run ID"
            },
            "apifyConsoleUrl": {
              "type": "string",
              "description": "Personalized Apify Console link to the run; present only for Console sessions"
            },
            "actorId": {
              "type": "string",
              "description": "Stable Apify Actor ID from the run record"
            },
            "actorName": {
              "type": "string",
              "description": "\"username/actor-name\""
            },
            "status": {
              "type": "string",
              "description": "Run status: READY | RUNNING | TIMING-OUT | TIMED-OUT | ABORTING | ABORTED | SUCCEEDED | FAILED"
            },
            "statusMessage": {
              "type": "string",
              "description": "Pass-through from Apify run.statusMessage"
            },
            "exitCode": {
              "type": "number",
              "description": "Actor process exit code; populated for terminal states (especially FAILED)"
            },
            "startedAt": {
              "type": "string",
              "description": "ISO timestamp when the run started"
            },
            "finishedAt": {
              "type": "string",
              "description": "ISO timestamp when the run finished (terminal states only)"
            },
            "stats": {
              "type": "object",
              "description": "Run statistics",
              "properties": {
                "runTimeSecs": {
                  "type": "number"
                },
                "computeUnits": {
                  "type": "number"
                },
                "memMaxBytes": {
                  "type": "number"
                }
              }
            },
            "storages": {
              "type": "object",
              "description": "Dataset and key-value store metadata, keyed by alias. \"default\" is always the primary entry.",
              "properties": {
                "datasets": {
                  "type": "object",
                  "description": "Map of dataset alias → metadata. Key \"default\" is always the run's primary dataset.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Dataset ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "itemCount": {
                          "type": "number"
                        },
                        "inflatedBytes": {
                          "type": "number",
                          "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                        },
                        "fields": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Dataset ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "itemCount": {
                        "type": "number"
                      },
                      "inflatedBytes": {
                        "type": "number",
                        "description": "Approximate uncompressed byte size of the dataset. Use with itemCount to pick limit/fields before fetching."
                      },
                      "fields": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                },
                "keyValueStores": {
                  "type": "object",
                  "description": "Map of key-value store alias → metadata. Key \"default\" is always the run's primary store.",
                  "properties": {
                    "default": {
                      "type": "object",
                      "properties": {
                        "id": {
                          "type": "string",
                          "description": "Key-value store ID"
                        },
                        "apifyConsoleUrl": {
                          "type": "string",
                          "description": "Personalized Apify Console link to the store; present only for Console sessions"
                        },
                        "name": {
                          "type": "string"
                        },
                        "title": {
                          "type": "string"
                        },
                        "keyCount": {
                          "type": "number",
                          "description": "Total number of keys (omitted when truncated)"
                        },
                        "keys": {
                          "type": "array",
                          "items": {
                            "type": "string"
                          },
                          "description": "Up to 50 key names"
                        }
                      },
                      "required": [
                        "id"
                      ]
                    }
                  },
                  "required": [
                    "default"
                  ],
                  "additionalProperties": {
                    "type": "object",
                    "properties": {
                      "id": {
                        "type": "string",
                        "description": "Key-value store ID"
                      },
                      "apifyConsoleUrl": {
                        "type": "string",
                        "description": "Personalized Apify Console link to the store; present only for Console sessions"
                      },
                      "name": {
                        "type": "string"
                      },
                      "title": {
                        "type": "string"
                      },
                      "keyCount": {
                        "type": "number",
                        "description": "Total number of keys (omitted when truncated)"
                      },
                      "keys": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Up to 50 key names"
                      }
                    },
                    "required": [
                      "id"
                    ]
                  }
                }
              }
            },
            "output": {
              "type": "object",
              "additionalProperties": {
                "type": "string"
              },
              "description": "Links to the run's results, keyed by the names the Actor gives its outputs. Links to the default dataset and key-value store open without a token. Absent when the Actor defines no outputs, and in abort responses."
            },
            "tip": {
              "type": "object",
              "description": "Advisory guidance RAG Web Browser wrote to its key-value store under the reserved \"TIP\" key",
              "properties": {
                "message": {
                  "type": "string",
                  "description": "Truncated to 300 characters, with a trailing ellipsis if the Actor's message was longer"
                },
                "level": {
                  "type": "string",
                  "enum": [
                    "info",
                    "warning"
                  ],
                  "description": "Omitted when the Actor wrote an unrecognized level"
                },
                "recommendedActorId": {
                  "type": "string",
                  "description": "Apify Actor ID the tip recommends, when it names one"
                },
                "caveat": {
                  "type": "string",
                  "description": "Present when this session cannot run the Actor the tip recommends"
                }
              },
              "required": [
                "message"
              ]
            },
            "summary": {
              "type": "string",
              "description": "Past-tense summary of the run state"
            },
            "nextStep": {
              "type": "string",
              "description": "One primary follow-up action with identifiers interpolated"
            }
          },
          "required": [
            "runId",
            "actorId",
            "status",
            "storages",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get Actor run",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-run-list",
        "title": "Get user runs list",
        "description": "List Actor runs for the authenticated user with optional filtering and sorting.\nThe results will include run details (including defaultDatasetId and defaultKeyValueStoreId) and can be filtered by Actor and by status.\nPass actorId to list only the runs of one Actor, for example to find its latest run.\nValid statuses: READY (not allocated), RUNNING (executing), SUCCEEDED (finished), FAILED (failed), TIMING-OUT, TIMED-OUT, ABORTING, ABORTED.\n\nUSAGE:\n- Use when you need to browse or filter recent Actor runs.\n\nUSAGE EXAMPLES:\n- user_input: List my last 10 runs (newest first)\n- user_input: Show only SUCCEEDED runs\n- user_input: Show the latest run of apify/web-scraper",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "description": "Only list runs of this Actor: its ID, its name (resolved against your own Actors), or its full name as username/name or username~name.",
              "type": "string",
              "minLength": 1
            },
            "offset": {
              "default": 0,
              "type": "number",
              "description": "Number of array elements that should be skipped at the start. The default value is 0."
            },
            "limit": {
              "default": 10,
              "type": "integer",
              "minimum": 1,
              "maximum": 10,
              "description": "Maximum number of array elements to return. The default value (as well as the maximum) is 10."
            },
            "desc": {
              "default": false,
              "type": "boolean",
              "description": "If true or 1 then the runs are sorted by the startedAt field in descending order. Default: sorted in ascending order."
            },
            "status": {
              "description": "Return only runs with the provided status.",
              "type": "string",
              "enum": [
                "READY",
                "RUNNING",
                "SUCCEEDED",
                "FAILED",
                "TIMING-OUT",
                "TIMED-OUT",
                "ABORTING",
                "ABORTED"
              ]
            }
          },
          "required": [],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "description": "Total number of items across all pages."
            },
            "count": {
              "type": "number",
              "description": "Number of items returned in this page."
            },
            "offset": {
              "type": "number",
              "description": "Number of items skipped from the start."
            },
            "limit": {
              "type": "number",
              "description": "Maximum number of items requested."
            },
            "desc": {
              "type": "boolean",
              "description": "Whether items are sorted in descending order."
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "Run ID."
                  },
                  "actId": {
                    "type": "string",
                    "description": "ID of the Actor that produced the run."
                  },
                  "actorTaskId": {
                    "type": "string",
                    "description": "ID of the Actor task, when the run was started from one."
                  },
                  "status": {
                    "type": "string",
                    "description": "Run status: READY | RUNNING | SUCCEEDED | FAILED | TIMING-OUT | TIMED-OUT | ABORTING | ABORTED."
                  },
                  "startedAt": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "ISO timestamp when the run started."
                  },
                  "finishedAt": {
                    "anyOf": [
                      {
                        "type": "string"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "ISO timestamp when the run finished; null while still running."
                  },
                  "buildId": {
                    "type": "string",
                    "description": "ID of the Actor build used for the run."
                  },
                  "buildNumber": {
                    "type": "string",
                    "description": "Build number used for the run."
                  },
                  "defaultDatasetId": {
                    "type": "string",
                    "description": "ID of the run's default dataset."
                  },
                  "defaultKeyValueStoreId": {
                    "type": "string",
                    "description": "ID of the run's default key-value store."
                  },
                  "defaultRequestQueueId": {
                    "type": "string",
                    "description": "ID of the run's default request queue."
                  },
                  "usageTotalUsd": {
                    "type": "number",
                    "description": "Total run cost in USD."
                  }
                },
                "required": [
                  "id",
                  "actId",
                  "status",
                  "defaultDatasetId",
                  "defaultKeyValueStoreId"
                ]
              },
              "description": "Actor runs."
            }
          },
          "required": [
            "total",
            "offset",
            "limit",
            "count",
            "items"
          ]
        },
        "annotations": {
          "title": "Get user runs list",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-run-log",
        "title": "Get Actor run log",
        "description": "Retrieve recent log lines for a specific Actor run.\nThe results will include the last N lines of the run's log output as plain text in the `log` field.\n\nUSAGE:\n- Use when you need to inspect recent logs to debug or monitor a run.\n\nUSAGE EXAMPLES:\n- user_input: Show last 20 lines of logs for run y2h7sK3Wc\n- user_input: Get logs for run y2h7sK3Wc",
        "inputSchema": {
          "type": "object",
          "properties": {
            "runId": {
              "type": "string",
              "maxLength": 17,
              "description": "The ID of the Actor run."
            },
            "lines": {
              "default": 10,
              "type": "integer",
              "minimum": 0,
              "maximum": 50,
              "description": "Output the last NUM lines, instead of the last 10. Pass 0 to return the entire log, up to its last 262144 bytes."
            }
          },
          "required": [
            "runId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "log": {
              "type": "string",
              "description": "The last N lines of the run log, as plain text"
            }
          },
          "required": [
            "log"
          ]
        },
        "annotations": {
          "title": "Get Actor run log",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-task",
        "title": "Get Actor task",
        "description": "Get a saved Actor task: the Actor it runs, its name, title, description, stored input, and run options.\nInput fields the Actor declares as secret are returned as encrypted placeholders, never in plaintext.\nAlso reports whether the task is published on a public landing page, and its display configuration if so.\nUse update-actor-task to change the task.\nUse call-actor-task to run the task.\n\nUSAGE:\n- Use when you need a task's current settings.\n- Use to check whether a task is published.\n\nUSAGE EXAMPLES:\n- user_input: Show me my task my-example-task\n- user_input: What Actor does task E2jjCZBezvAZnX8Rb run?\n- user_input: Is task E2jjCZBezvAZnX8Rb published?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "minLength": 1,
              "description": "The task to fetch: its ID, its name (resolved against your own tasks), or \"username/task-name\" for a task owned by someone else."
            }
          },
          "required": [
            "taskId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "description": "ID of the task"
            },
            "actorId": {
              "type": "string",
              "description": "ID of the Actor the task belongs to"
            },
            "name": {
              "type": "string",
              "description": "Name of the task"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the task"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Short description of the task"
            },
            "publishedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the task was published (ISO 8601); null when the task is not published"
            },
            "publicConfig": {
              "anyOf": [
                {
                  "type": "object",
                  "properties": {
                    "seoTitle": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "seoDescription": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "inputSchemaFields": {
                      "anyOf": [
                        {
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetName": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetView": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    }
                  }
                },
                {
                  "type": "null"
                }
              ],
              "description": "Public display configuration of the task landing page"
            },
            "input": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "description": "The stored task input, as the API returns it; fields the Actor declares as secret are encrypted placeholders, never plaintext. Its keys are what `publicConfig.inputSchemaFields` can use."
            }
          },
          "required": [
            "taskId",
            "actorId",
            "name",
            "title",
            "description",
            "publishedAt",
            "publicConfig",
            "input"
          ]
        },
        "annotations": {
          "title": "Get Actor task",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-actor-version",
        "title": "Get Actor version",
        "description": "Read an Actor version's files: a listing with each file's size and hash, a revision for the whole set, and the content of the files you name.\nRead-only. The API hides the source of most Actors you cannot modify, and the call then fails with a message saying so.\n- Without paths: the listing only.\n- With paths: those files, in that order, up to 256 KiB of content; files that do not fit are named in omittedPaths, and paths with no file in notFoundPaths.\n- For part of a large text file, pass its path alone with startLine and lineCount.\n- Content is raw, with no line numbers: text as utf8, binary files as base64.\n- hash is the first 16 hex characters of the SHA-256 of the file's bytes, the same as sha256sum <file> | cut -c1-16 (shasum -a 256 on macOS). revision identifies the whole file set and changes when any file changes.\nOnly versions stored as files can be read; a version built from a Git repository, a gist, or a zip is refused.\nOmit versionNumber to read the only version; an Actor with several versions needs it.\n\nUSAGE:\n- Use to read an Actor's code before changing it, or to check which files changed since an earlier read.\n\nUSAGE EXAMPLES:\n- user_input: Show me the source code of john/my-scraper\n- user_input: What does src/main.js of my Actor E2jjCZBezvAZnX8Rb do?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "description": "The Actor to read: its ID, its name (resolved against your own Actors), or its full name as username/name or username~name."
            },
            "versionNumber": {
              "description": "Version to read in MAJOR.MINOR form, for example 0.1. Defaults to the only version when the Actor has exactly one.",
              "type": "string"
            },
            "paths": {
              "description": "Files to return, relative to the Actor root, for example src/main.js; they fill the 256 KiB limit in this order. Omit for the listing only.",
              "type": "array",
              "items": {
                "type": "string",
                "minLength": 1
              }
            },
            "startLine": {
              "description": "First line to return, counting from 1. Only with exactly one path in paths.",
              "type": "integer",
              "minimum": 1,
              "maximum": 9007199254740991
            },
            "lineCount": {
              "description": "Number of lines to return from startLine; defaults to the rest of the file. Only with exactly one path in paths.",
              "type": "integer",
              "minimum": 1,
              "maximum": 9007199254740991
            }
          },
          "required": [
            "actor"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "Actor ID"
            },
            "fullName": {
              "type": "string",
              "description": "Actor full name, username/name"
            },
            "versionNumber": {
              "type": "string",
              "description": "Version number, e.g. 0.1"
            },
            "buildTag": {
              "type": "string",
              "description": "Tag that new builds of this version get, e.g. latest; absent when the version has none"
            },
            "revision": {
              "type": "string",
              "description": "Identifies the whole file set; changes when any file changes"
            },
            "files": {
              "type": "array",
              "description": "Regular files sorted by path, folders excluded",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string",
                    "description": "Path relative to the Actor root"
                  },
                  "sizeBytes": {
                    "type": "number",
                    "description": "Size of the decoded bytes"
                  },
                  "hash": {
                    "type": "string",
                    "description": "First 16 hex characters of the SHA-256 of the bytes"
                  }
                },
                "required": [
                  "path",
                  "sizeBytes",
                  "hash"
                ]
              }
            },
            "contents": {
              "type": "array",
              "description": "Content of the returned files, raw with no line numbers",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string"
                  },
                  "content": {
                    "type": "string"
                  },
                  "encoding": {
                    "type": "string",
                    "enum": [
                      "utf8",
                      "base64"
                    ]
                  },
                  "startLine": {
                    "type": "integer",
                    "description": "First returned line, counting from 1; set for a line range"
                  },
                  "endLine": {
                    "type": "integer",
                    "description": "Last returned line; set for a line range"
                  },
                  "totalLines": {
                    "type": "integer",
                    "description": "Lines in the whole file; set for a line range"
                  }
                },
                "required": [
                  "path",
                  "content",
                  "encoding"
                ]
              }
            },
            "omittedPaths": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Requested files left out to stay within the content limit"
            },
            "notFoundPaths": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Requested paths the version has no file at"
            }
          },
          "required": [
            "actorId",
            "fullName",
            "versionNumber",
            "revision",
            "files",
            "contents"
          ]
        },
        "annotations": {
          "title": "Get Actor version",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-dataset",
        "title": "Get dataset",
        "description": "Get metadata for a dataset — a collection of structured data produced by an Actor run.\nReturns the field list and item counts, not the row data — use get-dataset-items for the data, use get-dataset-schema for inferred field types.\nDo not use when the user asks to retrieve, show, or get results/data/rows — use get-dataset-items.\nstats.inflatedBytes (when present) is the approximate uncompressed byte size — use it with itemCount to pick a safe limit and fields before fetching.\nNote: itemCount updates may be delayed by up to ~5 seconds.\n\nUSAGE:\n- Use when you need dataset metadata: item count, stats, or the field list.\n- Call this tool alone — do not also call get-dataset-schema.\n\nUSAGE EXAMPLES:\n- user_input: Show info for dataset xyz123\n- user_input: How many items does dataset xyz123 have?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "datasetId": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "Dataset ID, name (resolved against your own datasets), or full name as username~name."
            }
          },
          "required": [
            "datasetId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "description": "Dataset ID"
            },
            "name": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Dataset name (null for unnamed datasets)"
            },
            "itemCount": {
              "type": "number",
              "description": "Number of items in the dataset"
            },
            "fields": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Paths that work as a fields selection (e.g. [\"results\", \"metadata.url\"]); an array field appears by its top-level name."
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "id",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get dataset",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-dataset-items",
        "title": "Get dataset items",
        "description": "Get items (rows) from a dataset — the output/results produced by an Actor run.\nReturns the rows themselves, not dataset metadata, counts, or a schema.\nWhen the user provides a datasetId and asks to retrieve results, output, data, or rows, call this tool directly.\nTakes a dataset ID or name, or a runId to read that run's default dataset.\nDefault limit is 20. Use clean=true to skip empty items and hidden fields.\nA page over 262144 bytes is returned as an error with a link to download it, not as its items.\n\nUSAGE:\n- Use when you need to read data from a dataset (all items or only selected fields).\n\nUSAGE EXAMPLES:\n- user_input: Retrieve results from dataset abc123\n- user_input: Get only metadata.url and title from dataset username~my-dataset",
        "inputSchema": {
          "type": "object",
          "properties": {
            "datasetId": {
              "description": "Dataset ID, name (resolved against your own datasets), or full name as username~name. Provide exactly one of datasetId or runId.",
              "type": "string",
              "minLength": 1,
              "maxLength": 256
            },
            "runId": {
              "description": "Actor run ID; reads the run's default dataset. Provide exactly one of runId or datasetId.",
              "type": "string",
              "minLength": 1,
              "maxLength": 17
            },
            "clean": {
              "description": "If true, returns only non-empty items and skips hidden fields (starting with #). Shortcut for skipHidden=true and skipEmpty=true.",
              "type": "boolean"
            },
            "offset": {
              "description": "Number of items to skip at the start. Default is 0.",
              "type": "number",
              "minimum": 0
            },
            "limit": {
              "description": "Maximum number of items to return. Default is 20.",
              "type": "integer",
              "minimum": 1,
              "maximum": 9007199254740991
            },
            "fields": {
              "description": "Comma-separated list of fields to include in results.\nFields in output are sorted as specified.\nUse dot notation for nested objects (e.g. \"metadata.url\"); the server auto-flattens parent prefixes and returns flat keys, unless the parent itself is listed (e.g. \"metadata,metadata.url\" returns metadata whole).\nA dotted path to or through an array (e.g. \"results.url\") returns nothing: select its top-level field (e.g. \"results\") for every element.\nItems that have none of the requested fields come back as {}, or are dropped when clean=true.",
              "type": "string"
            },
            "omit": {
              "description": "Comma-separated list of fields to exclude from results.",
              "type": "string"
            },
            "desc": {
              "description": "If true, results are returned in reverse order (newest to oldest).",
              "type": "boolean"
            },
            "flatten": {
              "description": "Comma-separated list of fields to flatten (e.g. flatten=\"metadata\" turns {\"metadata\":{\"url\":\"x\"}} into {\"metadata.url\":\"x\"}).\nNormally derived automatically from dot-notation in `fields`; specify only as a diagnostic override.",
              "type": "string"
            }
          },
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "datasetId": {
              "type": "string",
              "description": "Dataset ID"
            },
            "apifyConsoleUrl": {
              "type": "string",
              "description": "Personalized Apify Console link to the dataset; present only for Console sessions"
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object"
              },
              "description": "Dataset items"
            },
            "itemCount": {
              "type": "number",
              "description": "Number of items returned"
            },
            "totalItemCount": {
              "type": "number",
              "description": "Total items in dataset"
            },
            "offset": {
              "type": "number",
              "description": "Offset used for pagination"
            },
            "limit": {
              "type": "number",
              "description": "Limit used for pagination"
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "datasetId",
            "items",
            "itemCount",
            "totalItemCount",
            "offset",
            "limit",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get dataset items",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-dataset-list",
        "title": "Get user datasets list",
        "description": "List the datasets owned by the authenticated user — collections of structured data produced by Actor runs.\nReturns summaries only, not their contents — use get-dataset to inspect one from the list.\nActor runs automatically produce unnamed datasets (set unnamed=true to include them); users can also create named datasets.\nEach dataset's stats.inflatedBytes is its approximate uncompressed byte size — use it with itemCount to gauge size before fetching.\nSorted by createdAt (ascending by default); use limit (max 20), offset, and desc to paginate and sort.\n\nUSAGE:\n- Use when you need to browse available datasets (named or unnamed) to locate data.\n\nUSAGE EXAMPLES:\n- user_input: List my last 10 datasets (newest first)\n- user_input: List unnamed datasets",
        "inputSchema": {
          "type": "object",
          "properties": {
            "offset": {
              "default": 0,
              "type": "number",
              "description": "Number of array elements that should be skipped at the start. Default is 0."
            },
            "limit": {
              "default": 10,
              "type": "integer",
              "minimum": 1,
              "maximum": 20,
              "description": "Maximum number of array elements to return. Default is 10. Maximum is 20."
            },
            "desc": {
              "default": false,
              "type": "boolean",
              "description": "If true or 1 then the datasets are sorted by the createdAt field in descending order. Default is false (ascending order)."
            },
            "unnamed": {
              "default": false,
              "type": "boolean",
              "description": "If true or 1 then all the datasets are returned. Default is false (named datasets only)."
            }
          },
          "required": [],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "description": "Total number of items available for the user"
            },
            "count": {
              "type": "number",
              "description": "Number of items returned in this page"
            },
            "offset": {
              "type": "number",
              "description": "Offset used for pagination"
            },
            "limit": {
              "type": "number",
              "description": "Limit used for pagination"
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object"
              },
              "description": "Storage metadata objects"
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "items",
            "total",
            "count",
            "offset",
            "limit",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get user datasets list",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-dataset-schema",
        "title": "Get dataset schema",
        "description": "Generate a JSON schema inferred from a sample of dataset items — field names and types.\nNot the full field list, item counts, or stats — use get-dataset for those.\nThe schema can be used for validation, documentation, or processing.\n\nDo not use for metadata, stats, or fetching rows — use get-dataset or get-dataset-items.\n\nUSAGE:\n- Use when the user asks for a JSON schema or to infer structure/shape from a sample.\n\nUSAGE EXAMPLES:\n- user_input: Generate schema for dataset 34das2 using 10 items\n- user_input: Show schema of username~my-dataset (clean items only)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "datasetId": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "Dataset ID, name (resolved against your own datasets), or full name as username~name."
            },
            "limit": {
              "default": 5,
              "type": "number",
              "description": "Maximum number of items to use for schema generation. Default is 5."
            },
            "clean": {
              "default": true,
              "type": "boolean",
              "description": "If true, uses only non-empty items and skips hidden fields (starting with #). Default is true."
            }
          },
          "required": [
            "datasetId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "datasetId": {
              "type": "string",
              "description": "Dataset ID"
            },
            "schema": {
              "type": "object",
              "description": "Inferred JSON schema describing dataset item structure"
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "datasetId",
            "schema",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get dataset schema",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-key-value-store",
        "title": "Get key-value store",
        "description": "Get metadata for a key-value store — a flexible store for unstructured data or files.\nReturns store details and usage stats, not its records — use get-key-value-store-keys to list what it holds.\n\nUSAGE:\n- Use when you need to inspect a store to locate records or understand its properties.\n\nUSAGE EXAMPLES:\n- user_input: Show info for key-value store username~my-store\n- user_input: Get details for store adb123",
        "inputSchema": {
          "type": "object",
          "properties": {
            "keyValueStoreId": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "Key-value store ID, name (resolved against your own key-value stores), or full name as username~name."
            }
          },
          "required": [
            "keyValueStoreId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "description": "Key-value store ID"
            },
            "name": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Store name (null for unnamed stores)"
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "id",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get key-value store",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-key-value-store-keys",
        "title": "Get key-value store keys",
        "description": "List the keys in a key-value store — key names and basic info (e.g., size), not their values.\nUse get-key-value-store-record to read one.\nUse exclusiveStartKey and limit to paginate.\n\nUSAGE:\n- Use when you need to discover what records exist in a store.\n\nUSAGE EXAMPLES:\n- user_input: List first 10 keys in store username~my-store\n- user_input: Continue listing keys in store a123 from key data.json",
        "inputSchema": {
          "type": "object",
          "properties": {
            "keyValueStoreId": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "Key-value store ID, name (resolved against your own key-value stores), or full name as username~name."
            },
            "exclusiveStartKey": {
              "description": "All keys up to this one (including) are skipped from the result.",
              "type": "string",
              "maxLength": 256
            },
            "limit": {
              "description": "Number of keys to be returned. Maximum is 10.",
              "type": "number",
              "maximum": 10
            }
          },
          "required": [
            "keyValueStoreId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "keyValueStoreId": {
              "type": "string",
              "description": "Key-value store ID"
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "key": {
                    "type": "string",
                    "description": "Record key"
                  },
                  "size": {
                    "type": "number",
                    "description": "Value size in bytes"
                  }
                },
                "required": [
                  "key",
                  "size"
                ]
              },
              "description": "Keys with value sizes"
            },
            "count": {
              "type": "number",
              "description": "Number of keys returned"
            },
            "isTruncated": {
              "type": "boolean",
              "description": "Whether more keys are available"
            },
            "nextExclusiveStartKey": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Pass as exclusiveStartKey to fetch the next page of keys; null when not truncated"
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "keyValueStoreId",
            "items",
            "count",
            "isTruncated",
            "nextExclusiveStartKey",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get key-value store keys",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-key-value-store-list",
        "title": "Get user key-value stores list",
        "description": "List the key-value stores owned by the authenticated user — flexible storage for unstructured data or files.\nReturns summaries only, not their contents — use get-key-value-store to inspect one from the list.\nActor runs automatically produce unnamed stores (set unnamed=true to include them); users can also create named stores.\nSorted by createdAt (ascending by default); use limit, offset, and desc to paginate and sort.\n\nUSAGE:\n- Use when you need to browse available key-value stores (named or unnamed).\n\nUSAGE EXAMPLES:\n- user_input: List my last 10 key-value stores (newest first)\n- user_input: List unnamed key-value stores",
        "inputSchema": {
          "type": "object",
          "properties": {
            "offset": {
              "default": 0,
              "type": "number",
              "description": "Number of array elements that should be skipped at the start. Default is 0."
            },
            "limit": {
              "default": 10,
              "type": "integer",
              "minimum": 1,
              "maximum": 10,
              "description": "Maximum number of array elements to return. Default is 10. Maximum is 10."
            },
            "desc": {
              "default": false,
              "type": "boolean",
              "description": "If true or 1 then the stores are sorted by the createdAt field in descending order. Default is false (ascending order)."
            },
            "unnamed": {
              "default": false,
              "type": "boolean",
              "description": "If true or 1 then all the stores are returned. Default is false (named key-value stores only)."
            }
          },
          "required": [],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "description": "Total number of items available for the user"
            },
            "count": {
              "type": "number",
              "description": "Number of items returned in this page"
            },
            "offset": {
              "type": "number",
              "description": "Offset used for pagination"
            },
            "limit": {
              "type": "number",
              "description": "Limit used for pagination"
            },
            "items": {
              "type": "array",
              "items": {
                "type": "object"
              },
              "description": "Storage metadata objects"
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            },
            "nextStep": {
              "type": "string",
              "description": "One follow-up action with tool name"
            }
          },
          "required": [
            "items",
            "total",
            "count",
            "offset",
            "limit",
            "summary",
            "nextStep"
          ]
        },
        "annotations": {
          "title": "Get user key-value stores list",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-key-value-store-record",
        "title": "Get key-value store record",
        "description": "Get the value stored under a specific key in a key-value store — a single record, not a listing of all keys.\nRequires the exact key name.\nTakes a store ID or name, or a runId to read from that run's default store.\nThe response preserves the original Content-Encoding; most clients handle decompression automatically.\nA record over 262144 bytes is returned as a link to download it, not as its value.\n\nUSAGE:\n- Use when you need to retrieve a specific record (JSON, text, or binary) from a store.\n\nUSAGE EXAMPLES:\n- user_input: Get record INPUT from store abc123\n- user_input: Get record data.json from store username~my-store",
        "inputSchema": {
          "type": "object",
          "properties": {
            "keyValueStoreId": {
              "description": "Key-value store ID, name (resolved against your own key-value stores), or full name as username~name. Provide exactly one of keyValueStoreId or runId.",
              "type": "string",
              "minLength": 1,
              "maxLength": 256
            },
            "runId": {
              "description": "Actor run ID; reads the record from the run's default key-value store. Provide exactly one of runId or keyValueStoreId.",
              "type": "string",
              "minLength": 1,
              "maxLength": 17
            },
            "recordKey": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "Key of the record to retrieve."
            }
          },
          "required": [
            "recordKey"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "keyValueStoreId": {
              "type": "string",
              "description": "Key-value store ID"
            },
            "key": {
              "type": "string",
              "description": "Record key"
            },
            "value": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                },
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ],
              "description": "The stored value (JSON, text, or binary). Null when the key is missing."
            },
            "contentType": {
              "type": "string",
              "description": "MIME type of the stored value"
            },
            "summary": {
              "type": "string",
              "description": "Summary of the result"
            }
          },
          "required": [
            "keyValueStoreId",
            "key",
            "summary"
          ]
        },
        "annotations": {
          "title": "Get key-value store record",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "get-schedule",
        "title": "Get schedule",
        "description": "Get a schedule: when it fires (cron expression and time zone), whether it is enabled, its next and last\nrun times, and the Actors and tasks it runs with their inputs and run options. Input fields the Actor declares\nas secret are returned as encrypted placeholders, never in plaintext.\nRequires the schedule's name or ID from the user; no tool lists schedules.\nUse update-schedule to change it; its `actions` field accepts this result's `actions` as they are (a non-JSON Actor input comes back as a string and has to be re-entered as JSON).\n\nUSAGE:\n- Use when you need a schedule's current settings or want to know when it runs next.\n- Use before changing a schedule's actions, since an update replaces all of them.\n\nUSAGE EXAMPLES:\n- user_input: Show me my schedule insta-daily\n- user_input: When does schedule E2jjCZBezvAZnX8Rb run next?",
        "inputSchema": {
          "type": "object",
          "properties": {
            "scheduleId": {
              "type": "string",
              "minLength": 1,
              "description": "The schedule to fetch: its ID, its name (resolved against your own schedules), or \"username/schedule-name\" for a schedule owned by someone else."
            }
          },
          "required": [
            "scheduleId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "scheduleId": {
              "type": "string",
              "description": "ID of the schedule"
            },
            "name": {
              "type": "string",
              "description": "Name of the schedule"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the schedule"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Description of the schedule"
            },
            "cronExpression": {
              "type": "string",
              "description": "When the schedule fires, as a cron expression"
            },
            "timezone": {
              "type": "string",
              "description": "Time zone the cron expression is evaluated in"
            },
            "isEnabled": {
              "type": "boolean",
              "description": "Whether the schedule fires"
            },
            "isExclusive": {
              "type": "boolean",
              "description": "Whether an action is skipped while its previous scheduled run is still running"
            },
            "nextRunAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Next firing time (ISO 8601); null while the schedule is disabled"
            },
            "lastRunAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Last firing time (ISO 8601); null when the schedule has not fired yet"
            },
            "createdAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the schedule was created (ISO 8601)"
            },
            "modifiedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the schedule was last changed (ISO 8601)"
            },
            "actions": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "actorId": {
                    "type": "string",
                    "description": "ID of the Actor this action runs (Actor actions only)"
                  },
                  "taskId": {
                    "type": "string",
                    "description": "ID of the task this action runs (task actions only)"
                  },
                  "input": {
                    "anyOf": [
                      {
                        "type": "object"
                      },
                      {
                        "type": "array"
                      },
                      {
                        "type": "string"
                      },
                      {
                        "type": "number"
                      },
                      {
                        "type": "boolean"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "The Actor input, or the overrides applied on top of the stored task input; secret fields are encrypted placeholders. A non-JSON Actor input body is returned as a string."
                  },
                  "build": {
                    "type": "string",
                    "description": "Actor build tag or number (Actor actions only)"
                  },
                  "timeoutSecs": {
                    "type": "number",
                    "description": "Run timeout in seconds (Actor actions only)"
                  },
                  "memoryMbytes": {
                    "type": "number",
                    "description": "Run memory limit in megabytes (Actor actions only)"
                  },
                  "restartOnError": {
                    "type": "boolean",
                    "description": "Restart the run when it fails (Actor actions only)"
                  }
                }
              },
              "description": "What the schedule runs, in the same shape the schedule tools accept as input"
            }
          },
          "required": [
            "scheduleId",
            "name",
            "title",
            "description",
            "cronExpression",
            "timezone",
            "isEnabled",
            "isExclusive",
            "nextRunAt",
            "lastRunAt",
            "createdAt",
            "modifiedAt",
            "actions"
          ]
        },
        "annotations": {
          "title": "Get schedule",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "publish-actor-task",
        "title": "Publish Actor task",
        "description": "Publish a saved task as a public landing page for a specific Actor use case.\nThe page shows what the task does, selected input values, and the expected output. Published tasks appear\nin the Actor's Examples tab and can be discovered by users, search engines, and AI agents. This can help\nusers understand and try the Actor and can increase its runs. Publish only tasks that represent a useful,\nreliable, and specific use case. Not every saved task needs to be public.\n\nThe task's Actor must be public and the task must have its public display configuration set up:\nat least `publicConfig.inputSchemaFields`, `publicConfig.datasetView`, and `publicConfig.seoDescription`. If publishing fails, follow the API reason; update these fields with update-actor-task only when the reason identifies them.\nAt most 10 tasks can be published per Actor, and at most 100 per account.\nPublishing an already published task has no effect.\nRequires write access to both the task and its Actor.\nUse unpublish-actor-task to take the page down again.\n\nUSAGE:\n- Use when the user wants to publish a saved task on its public landing page.\n\nUSAGE EXAMPLES:\n- user_input: Publish my task my-task\n- user_input: Publish task E2jjCZBezvAZnX8Rb",
        "inputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "minLength": 1,
              "description": "The task to publish: its ID, its name (resolved against your own tasks), or \"username/task-name\" for a task owned by someone else."
            }
          },
          "required": [
            "taskId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "description": "ID of the task"
            },
            "actorId": {
              "type": "string",
              "description": "ID of the Actor the task belongs to"
            },
            "name": {
              "type": "string",
              "description": "Name of the task"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the task"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Short description of the task"
            },
            "publishedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the task was published (ISO 8601); null when the task is not published"
            },
            "publicConfig": {
              "anyOf": [
                {
                  "type": "object",
                  "properties": {
                    "seoTitle": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "seoDescription": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "inputSchemaFields": {
                      "anyOf": [
                        {
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetName": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetView": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    }
                  }
                },
                {
                  "type": "null"
                }
              ],
              "description": "Public display configuration of the task landing page"
            },
            "input": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "description": "The stored task input, as the API returns it; fields the Actor declares as secret are encrypted placeholders, never plaintext. Its keys are what `publicConfig.inputSchemaFields` can use."
            }
          },
          "required": [
            "taskId",
            "actorId",
            "name",
            "title",
            "description",
            "publishedAt",
            "publicConfig",
            "input"
          ]
        },
        "annotations": {
          "title": "Publish Actor task",
          "readOnlyHint": false,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "search-actors",
        "title": "Search Actors",
        "description": "Search the Apify Store to FIND and DISCOVER what scraping tools/Actors exist for specific platforms or use cases.\nThis tool provides INFORMATION about available Actors - it does NOT retrieve actual data or run any scraping tasks.\n\nApify Store contains thousands of pre-built Actors (crawlers, scrapers, AI agents, and model context protocol (MCP) servers)\nfor all platforms and services including social media, search engines, maps, e-commerce, news, real estate, travel, finance, jobs and more.\nApify Store lists Actors published by Apify and by independent developers.\n\nUse this tool when user wants to:\n- Find what scraping tools exist for a platform (e.g., \"What tools can scrape Instagram?\")\n- Discover available Actors for a use case (e.g., \"Find an Actor for Amazon products\")\n- Browse existing solutions (e.g., \"Show me scrapers for news sites\")\n- Learn about MCP servers or AI agents available in the Store\n\nThis tool discovers Actors; it does not retrieve their output.\nIMPORTANT: When the user wants detailed data from a specific platform or is looking for scraping tools, prefer searching the Store first — a relevant Actor often already exists. When the user names a specific Actor, look up that Actor directly instead of searching.\nDo NOT use this tool to find the user's own Actors (e.g., \"find my weather scraper\", \"run my Actor\"): the Store never returns private Actors. Use get-actor-list for those.\n\nUsage:\n- Use 1-3 simple terms from the platform and/or data type the user named (e.g. \"Instagram posts\", \"Twitter\", \"Amazon products\"). With neither named, empty keywords return the Store's default ordering. A platform-only query is an option if more specific results do not fit.\n\nImportant limitations: This tool does not return full Actor documentation or detailed usage instructions - only summary information.\nA truncated input list may omit required fields. When the list is complete, it shows the Actor's input types (e.g. `url: string, maxResults?: number`) so you can construct an Actor call directly without another tool call.\nFor complete Actor details (per-field descriptions, defaults, README), use the fetch-actor-details tool.\nThe search is limited to publicly available Actors and excludes rental and restricted Actors.\n\nReturns list of Actor cards with the following info:\n- **Title:** Markdown header linked to the Store page, followed by the full Actor name in code format\n- **URL:** Direct Store link\n- **Description:** Actor description or fallback\n- **Pricing:** Details with pricing link\n- **Stats:** Total and monthly users\n- **Rating:** Out of 5 (if available)\n- **Developed by:** Username linked to profile, marked (Apify) or (community)\n- **Categories:** Formatted or \"Uncategorized\"\n- **Last modified:** Date (if available)\n- **Input fields:** Inline list of input field names and types (e.g. `url: string, maxResults?: number`); `?` marks optional fields, `... (+N more)` marks a truncated list",
        "inputSchema": {
          "type": "object",
          "properties": {
            "keywords": {
              "default": "",
              "description": "Space-separated keywords used to search pre-built solutions (Actors) in the Apify Store.\nThe search engine searches across the Actor's name, description, username, and README content.\n\nPass empty string (\"\") whenever the user has NOT named a specific platform\n(Instagram, Amazon, Google Maps) or a specific data type (posts, products,\nweather, news). Empty keywords return Actors in the Apify Store's default\nsort order, which is popularity in practice (most-used Actors first). Do NOT\nuse ranking words (\"top\", \"best\", \"popular\") or bare task words (\"scraper\",\n\"crawler\", \"extractor\") as keyword values — they are not Actor names and\nproduce noisy matches against README content.\n\nOtherwise, follow these rules:\n- Use 1-3 simple keyword terms maximum (e.g., \"Instagram posts\", \"Twitter\", \"Amazon products\")\n- Actors are named using platform or service name together with the type of data or task they perform\n- The most effective keywords are specific platform names (Instagram, Twitter, TikTok) and specific data types (posts, products, profiles, weather, news, reviews, comments)\n- If a user asks about \"fetching Instagram posts\", use \"Instagram posts\" as keywords\n- The goal is to find Actors that specifically handle the platform and data type the user mentioned\n\nExamples:\n✅ \"Instagram posts\", \"Twitter\", \"Amazon products\", \"TikTok comments\"\n✅ \"\" (empty) — returns the most popular Actors store-wide\n❌ \"Instagram posts profiles comments hashtags reels stories followers...\" (too long)\n❌ \"top popular actors\", \"best scrapers\", \"trending\" — ranking words aren't Actor keywords; pass \"\" instead\n❌ \"scraper\", \"extractor\", \"web crawler\" — bare task words aren't Actor keywords; pass \"\" instead",
              "type": "string"
            },
            "limit": {
              "default": 5,
              "description": "The maximum number of Actors to return (max = 10, default = 5).",
              "type": "integer",
              "minimum": 1,
              "maximum": 10
            },
            "offset": {
              "default": 0,
              "description": "The number of elements to skip from the start (default = 0). Has no effect when keywords are set: every offset returns the first results.",
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991
            }
          },
          "required": [],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actors": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "title": {
                    "type": "string",
                    "description": "Actor title"
                  },
                  "url": {
                    "type": "string",
                    "description": "Actor URL"
                  },
                  "id": {
                    "type": "string",
                    "description": "Actor ID"
                  },
                  "fullName": {
                    "type": "string",
                    "description": "Full Actor name (username/name)"
                  },
                  "pictureUrl": {
                    "type": "string",
                    "description": "Actor picture URL"
                  },
                  "developer": {
                    "type": "object",
                    "properties": {
                      "username": {
                        "type": "string",
                        "description": "Developer username"
                      },
                      "isOfficialApify": {
                        "type": "boolean",
                        "description": "Whether the actor is developed by Apify"
                      },
                      "url": {
                        "type": "string",
                        "description": "Developer profile URL"
                      }
                    },
                    "required": [
                      "username",
                      "isOfficialApify",
                      "url"
                    ]
                  },
                  "description": {
                    "type": "string",
                    "description": "Actor description"
                  },
                  "categories": {
                    "type": "array",
                    "items": {
                      "type": "string"
                    },
                    "description": "Actor categories"
                  },
                  "pricing": {
                    "type": "object",
                    "properties": {
                      "model": {
                        "type": "string",
                        "description": "Pricing model (FREE, PRICE_PER_DATASET_ITEM, FLAT_PRICE_PER_MONTH, PAY_PER_EVENT)"
                      },
                      "userTier": {
                        "type": "string",
                        "enum": [
                          "FREE",
                          "BRONZE",
                          "SILVER",
                          "GOLD",
                          "PLATINUM",
                          "DIAMOND"
                        ],
                        "description": "The user's plan tier used to resolve pricing (always the user's tier, even if a different tier was used as fallback)"
                      },
                      "pricePerUnit": {
                        "type": "number",
                        "description": "Price per unit (for non-free models)"
                      },
                      "unitName": {
                        "type": "string",
                        "description": "Unit name for pricing"
                      },
                      "trialMinutes": {
                        "type": "number",
                        "description": "Trial period in minutes"
                      },
                      "tieredPricing": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "tier": {
                              "type": "string",
                              "description": "Tier name"
                            },
                            "pricePerUnit": {
                              "type": "number",
                              "description": "Price per unit for this tier"
                            }
                          }
                        },
                        "description": "Tiered pricing information"
                      },
                      "events": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "title": {
                              "type": "string",
                              "description": "Event title"
                            },
                            "description": {
                              "type": "string",
                              "description": "Event description"
                            },
                            "priceUsd": {
                              "type": "number",
                              "description": "Price in USD"
                            },
                            "tieredPricing": {
                              "type": "array",
                              "items": {
                                "type": "object",
                                "properties": {
                                  "tier": {
                                    "type": "string"
                                  },
                                  "priceUsd": {
                                    "type": "number"
                                  }
                                }
                              }
                            }
                          }
                        },
                        "description": "Event-based pricing information"
                      },
                      "pricingNote": {
                        "type": "string",
                        "description": "Note naming the resolved tier; only emitted in simplified mode when the actor has multiple tiers and they resolve consistently"
                      },
                      "eventDescriptionsOmitted": {
                        "type": "boolean",
                        "description": "Whether event descriptions were omitted because the actor has many pricing events"
                      },
                      "eventDescriptionsNote": {
                        "type": "string",
                        "description": "Note explaining that event descriptions were omitted and full details are available via fetch-actor-details"
                      }
                    },
                    "required": [
                      "model"
                    ]
                  },
                  "defaultMemoryMbytes": {
                    "type": "number",
                    "description": "Memory in megabytes the platform gives a run started without one; absent when the Actor computes it from the input. Returned by fetch-actor-details only"
                  },
                  "actorStartCostAtDefaultMemoryUsd": {
                    "type": "number",
                    "description": "Cost in USD of starting one run at `defaultMemoryMbytes`, for the user's tier: the Actor start price times the started GB of memory. Returned by fetch-actor-details only"
                  },
                  "stats": {
                    "type": "object",
                    "properties": {
                      "totalUsers": {
                        "type": "number",
                        "description": "Total users"
                      },
                      "monthlyUsers": {
                        "type": "number",
                        "description": "Monthly active users"
                      }
                    }
                  },
                  "rating": {
                    "type": "object",
                    "properties": {
                      "average": {
                        "type": "number",
                        "description": "Average rating"
                      },
                      "count": {
                        "type": "number",
                        "description": "Number of ratings"
                      }
                    }
                  },
                  "modifiedAt": {
                    "type": "string",
                    "description": "Last modification date"
                  },
                  "isDeprecated": {
                    "type": "boolean",
                    "description": "Whether the Actor is deprecated"
                  },
                  "inputFields": {
                    "type": "object",
                    "description": "Compact JSON-Schema-shaped descriptor of the Actor input; only `type` is preserved per field.",
                    "properties": {
                      "type": {
                        "type": "string",
                        "description": "Always `\"object\"`."
                      },
                      "properties": {
                        "type": "object",
                        "description": "Map of input field name to its type descriptor.",
                        "additionalProperties": {
                          "type": "object",
                          "properties": {
                            "type": {
                              "anyOf": [
                                {
                                  "type": "string"
                                },
                                {
                                  "type": "array",
                                  "items": {
                                    "type": "string"
                                  }
                                }
                              ],
                              "description": "JSON Schema field type — string or array of strings."
                            }
                          },
                          "required": [
                            "type"
                          ]
                        }
                      },
                      "required": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        },
                        "description": "Names of required input fields."
                      }
                    },
                    "required": [
                      "type",
                      "properties"
                    ]
                  },
                  "inputFieldsTruncated": {
                    "type": "boolean",
                    "description": "Present and `true` when `inputFields` was truncated. Some required fields may be missing."
                  },
                  "inputFieldsTotalCount": {
                    "type": "number",
                    "description": "Total number of input fields before truncation; present only when `inputFields` was truncated."
                  }
                },
                "required": [
                  "url",
                  "id",
                  "fullName",
                  "developer",
                  "description",
                  "categories"
                ]
              },
              "description": "List of Actor cards matching the search query"
            },
            "query": {
              "type": "string",
              "description": "The search query used"
            },
            "count": {
              "type": "number",
              "description": "Number of Actors returned"
            },
            "userTier": {
              "type": "string",
              "enum": [
                "FREE",
                "BRONZE",
                "SILVER",
                "GOLD",
                "PLATINUM",
                "DIAMOND"
              ],
              "description": "The user's plan tier used to resolve the per-Actor pricing shown in the results"
            },
            "storePriceBaseline": {
              "type": "object",
              "description": "Typical pay-per-event prices across Apify Store for the user's plan tier, in USD",
              "properties": {
                "description": {
                  "type": "string"
                },
                "actorStartUsd": {
                  "type": "object",
                  "properties": {
                    "median": {
                      "type": "number"
                    },
                    "p90": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "median",
                    "p90"
                  ]
                },
                "mainResultEventUsd": {
                  "type": "object",
                  "properties": {
                    "median": {
                      "type": "number"
                    },
                    "p90": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "median",
                    "p90"
                  ]
                }
              },
              "required": [
                "description",
                "actorStartUsd",
                "mainResultEventUsd"
              ]
            },
            "instructions": {
              "type": "string",
              "description": "Additional instructions for the LLM to follow when processing the search results."
            }
          },
          "required": [
            "actors",
            "query",
            "count"
          ]
        },
        "annotations": {
          "title": "Search Actors",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "search-apify-docs",
        "title": "Search Apify docs",
        "description": "Search Apify and Crawlee documentation using full-text search.\nDo not also search the Apify Store unless the user asks to find Actors.\n\nYou must explicitly select which documentation source to search using the docSource parameter:\n\n• docSource=\"apify\" - Apify:\n  Apify Platform documentation including: Platform features, SDKs (JS, Python), CLI, REST API, Academy (web scraping fundamentals), Actor development and deployment\n\n• docSource=\"crawlee-js\" - Crawlee (JavaScript):\n  Crawlee is a web scraping library for JavaScript. It handles blocking, crawling, proxies, and browsers for you.\n\n• docSource=\"crawlee-py\" - Crawlee (Python):\n  Crawlee is a web scraping library for Python. It handles blocking, crawling, proxies, and browsers for you.\n\nThe results will include the URL of the documentation page (which may include an anchor),\nand a limited piece of content that matches the search query.\n\nFetch the full content of the document using the fetch-apify-docs tool by providing the URL.\n\nWhen results contain both platform documentation (`docs.apify.com/platform`) and Academy content (`docs.apify.com/academy`) on the same topic, prefer the platform documentation.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "docSource": {
              "default": "apify",
              "description": "Documentation source to search. Defaults to \"apify\".\n• \"apify\" - Apify\n• \"crawlee-js\" - Crawlee (JavaScript)\n• \"crawlee-py\" - Crawlee (Python)",
              "type": "string",
              "enum": [
                "apify",
                "crawlee-js",
                "crawlee-py"
              ]
            },
            "query": {
              "type": "string",
              "minLength": 1,
              "maxLength": 150,
              "description": "Algolia full-text search query to find relevant documentation pages.\nUse only keywords, do not use full sentences or questions.\nFor example, \"standby actor\" will return documentation pages that contain the words \"standby\" and \"actor\"."
            },
            "limit": {
              "default": 5,
              "description": "Maximum number of search results to return. Defaults to 5. Maximum is 20.\nYou can increase this limit if you need more results, but keep in mind that the search results are limited to the most relevant pages.",
              "type": "number",
              "minimum": 1,
              "maximum": 20
            },
            "offset": {
              "default": 0,
              "description": "Offset for the search results. Defaults to 0.\nUse this to paginate through the search results. For example, if you want to get the next 5 results, set the offset to 5 and limit to 5.",
              "type": "number"
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "results": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "url": {
                    "type": "string",
                    "description": "URL of the documentation page, may include anchor (e.g., #section-name)."
                  },
                  "content": {
                    "type": "string",
                    "description": "A limited piece of content that matches the search query."
                  }
                },
                "required": [
                  "url"
                ]
              }
            },
            "instructions": {
              "type": "string",
              "description": "Additional instructions for the LLM to follow when processing the search results."
            }
          },
          "required": [
            "results"
          ]
        },
        "annotations": {
          "title": "Search Apify docs",
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "send-server-actor-request",
        "title": "Send Server Actor request",
        "description": "Send one HTTP request to an Actor Server, the live HTTP API of a Server Actor.\nThe Actor's API schema (OpenAPI) and README describe its endpoints. fetch-actor-details with output.serverInterface returns the documented operations with their parameters.\nGive the method, the path, and optionally query parameters and a JSON body; the Actor Server's host and your Apify API token are added for you.\nOnly an Actor with an Actor Server and an API schema takes requests here; the Actor accepts or rejects the method and path.\nA request to a single-tenant Actor Server can start a run of the Actor in your account, kept until its idle timeout; a multi-tenant Actor Server charges per event.\nThe request is sent once, with no retries and without following redirects. A JSON, text, or XML response body is returned as text, cut at 262144 bytes; other content types are not returned.\n\nExample call: {\"actor\": \"username/name\", \"method\": \"GET\", \"path\": \"/search\", \"query\": {\"query\": \"AI news\"}}\n\nUSAGE:\n- Use when the Actor that fits the user's request has an Actor Server, and its API schema or README names the endpoint for the task.\n- Fits requests for one or a few results returned in the HTTP response. Larger batches depend on the endpoint and the response size and time limits.\n\nUSAGE EXAMPLES:\n- user_input: Call the /search endpoint of username/name for AI news",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "maxLength": 256,
              "description": "The Actor: its ID, or its name in the \"username/name\" form, such as \"apify/web-fetch\"."
            },
            "method": {
              "type": "string",
              "enum": [
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE"
              ],
              "description": "HTTP method: GET, POST, PUT, PATCH, or DELETE. The Actor accepts or rejects it."
            },
            "path": {
              "type": "string",
              "minLength": 1,
              "description": "The path of an operation in the Actor API schema, starting with /. Take it from the schema; do not guess it.\nA query string written into the path is sent too."
            },
            "query": {
              "description": "Query parameters of the operation, by name. A boolean is sent as true or false, and an array as a repeated parameter (name=a&name=b), or comma-joined (name=a,b) where the operation documents the parameter so. Added to a query string in the path.",
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {
                "anyOf": [
                  {
                    "type": "string"
                  },
                  {
                    "type": "number"
                  },
                  {
                    "type": "boolean"
                  },
                  {
                    "type": "array",
                    "items": {
                      "type": [
                        "string",
                        "number",
                        "boolean"
                      ]
                    }
                  }
                ]
              }
            },
            "body": {
              "description": "The JSON request body, sent as application/json. Not allowed with GET.",
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array",
                  "items": {
                    "$ref": "#/properties/body"
                  }
                },
                {
                  "type": "string"
                },
                {
                  "type": "number"
                },
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ]
            }
          },
          "required": [
            "actor",
            "method",
            "path"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "actorId": {
              "type": "string",
              "description": "Actor ID"
            },
            "actorName": {
              "type": "string",
              "description": "Actor full name (username/name)"
            },
            "interface": {
              "type": "string",
              "enum": [
                "server"
              ],
              "description": "The Actor interface used: its Actor Server"
            },
            "tenancy": {
              "type": "string",
              "enum": [
                "single-tenant",
                "multi-tenant"
              ],
              "description": "single-tenant: a run of the Actor in your account served the request; multi-tenant: a run of the Actor's owner did, charged per event"
            },
            "method": {
              "type": "string",
              "description": "HTTP method sent"
            },
            "path": {
              "type": "string",
              "description": "Path sent, with its query"
            },
            "status": {
              "type": "integer",
              "description": "HTTP status received"
            },
            "contentType": {
              "type": "string",
              "description": "Content-Type of the response; absent when it had none"
            },
            "body": {
              "type": "string",
              "description": "Response body as text; empty when the response had none; its start when truncated; absent when omitted"
            },
            "bytes": {
              "type": "integer",
              "description": "Size of the body received in bytes, after decompression"
            },
            "bodyTruncated": {
              "type": "boolean",
              "const": true,
              "description": "The response body is longer than the limit; body holds its start"
            },
            "bodyOmitted": {
              "type": "boolean",
              "const": true,
              "description": "The response arrived, but its body was not returned"
            },
            "reason": {
              "type": "string",
              "description": "Why the response body was omitted"
            },
            "location": {
              "type": "string",
              "description": "Location header of a redirect, which is not followed"
            },
            "summary": {
              "type": "string",
              "description": "Readable summary of the HTTP response"
            },
            "errorMessage": {
              "type": "string",
              "description": "The error string of a JSON {\"error\": ...} error body; other error bodies are only in body"
            },
            "nextStep": {
              "type": "string",
              "description": "What to do next: where to correct the request, why the Actor Server refused it, or what to tell the user"
            },
            "usageNotice": {
              "type": "string",
              "description": "Present when the account is close to its monthly usage limit: what the user can do before runs get blocked. Pass it on to the user."
            }
          },
          "required": [
            "actorId",
            "actorName",
            "interface",
            "tenancy",
            "method",
            "path",
            "status",
            "summary"
          ],
          "oneOf": [
            {
              "type": "object",
              "required": [
                "body",
                "bytes"
              ]
            },
            {
              "type": "object",
              "required": [
                "bodyOmitted",
                "reason"
              ]
            }
          ]
        },
        "annotations": {
          "title": "Send Server Actor request",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "unpublish-actor-task",
        "title": "Unpublish Actor task",
        "description": "Unpublish a task from its public landing page.\nThe public display configuration is preserved, so the task can be published again later with publish-actor-task. Unpublishing a task\nthat is not published does nothing.\nRequires write access to both the task and its Actor.\n\nUSAGE:\n- Use when the user wants to take down a task's public landing page.\n\nUSAGE EXAMPLES:\n- user_input: Unpublish my task my-task\n- user_input: Unpublish task E2jjCZBezvAZnX8Rb",
        "inputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "minLength": 1,
              "description": "The task to unpublish: its ID, its name (resolved against your own tasks), or \"username/task-name\" for a task owned by someone else."
            }
          },
          "required": [
            "taskId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "description": "ID of the task"
            },
            "actorId": {
              "type": "string",
              "description": "ID of the Actor the task belongs to"
            },
            "name": {
              "type": "string",
              "description": "Name of the task"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the task"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Short description of the task"
            },
            "publishedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the task was published (ISO 8601); null when the task is not published"
            },
            "publicConfig": {
              "anyOf": [
                {
                  "type": "object",
                  "properties": {
                    "seoTitle": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "seoDescription": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "inputSchemaFields": {
                      "anyOf": [
                        {
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetName": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetView": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    }
                  }
                },
                {
                  "type": "null"
                }
              ],
              "description": "Public display configuration of the task landing page"
            },
            "input": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "description": "The stored task input, as the API returns it; fields the Actor declares as secret are encrypted placeholders, never plaintext. Its keys are what `publicConfig.inputSchemaFields` can use."
            }
          },
          "required": [
            "taskId",
            "actorId",
            "name",
            "title",
            "description",
            "publishedAt",
            "publicConfig",
            "input"
          ]
        },
        "annotations": {
          "title": "Unpublish Actor task",
          "readOnlyHint": false,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "update-actor-task",
        "title": "Update Actor task",
        "description": "Update a saved Actor task: its input, run options, or the public display configuration (`publicConfig`) of its landing page.\nThis does not publish or unpublish the task; use publish-actor-task and unpublish-actor-task for that.\nTo publish a task, `publicConfig.inputSchemaFields` (at least one field name from the task input),\n`publicConfig.datasetView`, and `publicConfig.seoDescription` must be set here first. Updating `publicConfig`\nrequires write access to the task's Actor.\n\nUSAGE:\n- Use to change a task's input or run options.\n- Use to fill in the public display configuration before publishing a task.\n\nUSAGE EXAMPLES:\n- user_input: Change my task my-task to use the beta build\n- user_input: Set up my-task for publishing with the overview dataset view",
        "inputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "minLength": 1,
              "description": "The task to update: its ID, its name (resolved against your own tasks), or \"username/task-name\" for a task owned by someone else."
            },
            "name": {
              "description": "New name of the task: 3-63 characters, letters, digits and dashes only.",
              "type": "string",
              "minLength": 3,
              "maxLength": 63,
              "pattern": "^([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9])$"
            },
            "title": {
              "description": "New human-readable title of the task.",
              "type": "string"
            },
            "description": {
              "description": "New short description of the task.",
              "type": "string"
            },
            "input": {
              "description": "Replacement input JSON for the task. Replaces the stored input, it is not merged into it.",
              "type": "object",
              "properties": {},
              "additionalProperties": true
            },
            "build": {
              "description": "Actor build tag or number to run, e.g. \"latest\".",
              "type": "string"
            },
            "timeoutSecs": {
              "description": "Run timeout in seconds; 0 means no timeout.",
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991
            },
            "memoryMbytes": {
              "description": "Memory limit for the run in megabytes.",
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "publicConfig": {
              "description": "Public display configuration of the task landing page. Provided fields are merged into the stored configuration; the publication state itself is not changed here.",
              "type": "object",
              "properties": {
                "seoTitle": {
                  "description": "Title shown on the public landing page and in search results. At most 60 characters.",
                  "type": "string",
                  "maxLength": 60
                },
                "seoDescription": {
                  "description": "Description shown on the public landing page. Required to publish. At most 160 characters.",
                  "type": "string",
                  "maxLength": 160
                },
                "inputSchemaFields": {
                  "description": "Names of the input fields to display on the public page. At least one valid field is required to publish; the names must exist in the task input.",
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "datasetName": {
                  "description": "Name of the dataset whose schema provides the views.",
                  "type": "string"
                },
                "datasetView": {
                  "description": "View key from the Actor's dataset schema. Required to publish; ask the user, no tool lists dataset views.",
                  "type": "string"
                }
              },
              "additionalProperties": false
            }
          },
          "required": [
            "taskId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "taskId": {
              "type": "string",
              "description": "ID of the task"
            },
            "actorId": {
              "type": "string",
              "description": "ID of the Actor the task belongs to"
            },
            "name": {
              "type": "string",
              "description": "Name of the task"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the task"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Short description of the task"
            },
            "publishedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the task was published (ISO 8601); null when the task is not published"
            },
            "publicConfig": {
              "anyOf": [
                {
                  "type": "object",
                  "properties": {
                    "seoTitle": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "seoDescription": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "inputSchemaFields": {
                      "anyOf": [
                        {
                          "type": "array",
                          "items": {
                            "type": "string"
                          }
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetName": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    },
                    "datasetView": {
                      "anyOf": [
                        {
                          "type": "string"
                        },
                        {
                          "type": "null"
                        }
                      ]
                    }
                  }
                },
                {
                  "type": "null"
                }
              ],
              "description": "Public display configuration of the task landing page"
            },
            "input": {
              "anyOf": [
                {
                  "type": "object"
                },
                {
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "description": "The stored task input, as the API returns it; fields the Actor declares as secret are encrypted placeholders, never plaintext. Its keys are what `publicConfig.inputSchemaFields` can use."
            }
          },
          "required": [
            "taskId",
            "actorId",
            "name",
            "title",
            "description",
            "publishedAt",
            "publicConfig",
            "input"
          ]
        },
        "annotations": {
          "title": "Update Actor task",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "update-actor-version",
        "title": "Update Actor version",
        "description": "Change files of an Actor version in one call: write, edit, or delete them. Files the call does not mention stay as they are.\nThe operations apply in order to a fresh read of the version and are saved together; when any of them fails, nothing is saved.\n- write {path, content, encoding?}: creates a file, or replaces one given its expectedHash.\n- edit {path, edits: [{oldText, newText}], expectedHash?}: replaces text in a UTF-8 file. Each oldText must match exactly once, byte for byte.\n- delete {path, expectedHash}: removes a file. To rename a file, delete it and write it at the new path.\nA call takes at most 100 operations and at most 20 edits in total across its edit operations.\nexpectedHash and expectedRevision take the hash and revision from the version listing. A failed check names the operation, the file, and one of FILE_EXISTS, FILE_NOT_FOUND, HASH_MISMATCH, NO_MATCH, MULTIPLE_MATCHES, NOT_TEXT, or REVISION_MISMATCH.\nBinary files take base64 content with encoding base64; files with a binary extension such as .png default to it.\nOnly versions stored as files can be changed. Env vars and the build tag are never changed.\nautoBuild starts a build after the write and returns without waiting. Without it, runs keep using the previous build.\n\nUSAGE:\n- Use to fix a bug or add a feature in an Actor's code, a few files at a time.\n\nUSAGE EXAMPLES:\n- user_input: Fix the typo in src/main.js of my Actor john/my-scraper\n- user_input: Add a README to my Actor and rebuild it",
        "inputSchema": {
          "type": "object",
          "properties": {
            "actor": {
              "type": "string",
              "minLength": 1,
              "description": "The Actor to change: its ID, its name (resolved against your own Actors), or its full name as username/name or username~name."
            },
            "versionNumber": {
              "description": "Version to change in MAJOR.MINOR form, for example 0.1. Defaults to the only version when the Actor has exactly one.",
              "type": "string"
            },
            "operations": {
              "maxItems": 100,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "type": {
                    "type": "string",
                    "enum": [
                      "write",
                      "edit",
                      "delete"
                    ],
                    "description": "write creates or replaces a file, edit replaces text in one, delete removes one."
                  },
                  "path": {
                    "type": "string",
                    "minLength": 1,
                    "description": "The file, relative to the Actor root, for example src/main.js."
                  },
                  "content": {
                    "description": "write: the whole new content.",
                    "type": "string"
                  },
                  "encoding": {
                    "description": "write: utf8 for text, base64 for binary files. Defaults to base64 for binary extensions such as .png and to utf8 otherwise.",
                    "type": "string",
                    "enum": [
                      "utf8",
                      "base64"
                    ]
                  },
                  "expectedHash": {
                    "description": "write over an existing file, and delete: the file's hash from the version listing. Leave it out to create a new file. An edit checks it when given.",
                    "type": "string"
                  },
                  "edits": {
                    "description": "edit: replacements applied in order, each to the text the previous ones left.",
                    "minItems": 1,
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "oldText": {
                          "type": "string",
                          "minLength": 1,
                          "description": "The exact current text to replace, copied from the file content."
                        },
                        "newText": {
                          "type": "string",
                          "description": "The text to put in its place; empty to remove oldText."
                        }
                      },
                      "required": [
                        "oldText",
                        "newText"
                      ],
                      "additionalProperties": false
                    }
                  }
                },
                "required": [
                  "type",
                  "path"
                ],
                "additionalProperties": false
              },
              "description": "File changes, applied in order to the current files. They are saved together, or none is saved when any fails."
            },
            "expectedRevision": {
              "description": "The revision of the version when you read it; the call fails if any file changed since. Pass it so that a retried call fails instead of applying its edits twice.",
              "type": "string"
            },
            "autoBuild": {
              "default": false,
              "description": "Start a build of the version after the write, and return without waiting for it. Default: false.",
              "type": "boolean"
            }
          },
          "required": [
            "actor",
            "operations"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "revision": {
              "type": "string",
              "description": "Revision after the update, the value expectedRevision takes in a later update"
            },
            "changed": {
              "type": "boolean",
              "description": "False when the operations changed nothing, so nothing was written"
            },
            "changes": {
              "type": "array",
              "description": "One entry per file the operations created, updated, or deleted, sorted by path",
              "items": {
                "type": "object",
                "properties": {
                  "path": {
                    "type": "string",
                    "description": "Path relative to the Actor root"
                  },
                  "action": {
                    "type": "string",
                    "enum": [
                      "created",
                      "updated",
                      "deleted"
                    ]
                  },
                  "hash": {
                    "type": "string",
                    "description": "Hash of the file after the update; absent for deleted"
                  }
                },
                "required": [
                  "path",
                  "action"
                ]
              }
            },
            "build": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string",
                  "description": "Build ID"
                },
                "actorId": {
                  "type": "string",
                  "description": "ID of the Actor the build belongs to"
                },
                "buildNumber": {
                  "type": "string",
                  "description": "Build number, e.g. 0.1.12"
                },
                "status": {
                  "type": "string",
                  "description": "Build status, e.g. RUNNING, SUCCEEDED, FAILED"
                },
                "startedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp"
                },
                "finishedAt": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "ISO timestamp; null while the build is running"
                },
                "apifyConsoleUrl": {
                  "type": "string",
                  "description": "Personalized Apify Console link to the build; present only for Console sessions"
                }
              },
              "required": [
                "id",
                "actorId",
                "buildNumber",
                "status",
                "startedAt",
                "finishedAt"
              ]
            },
            "buildError": {
              "type": "string",
              "description": "Why the build did not start; set when autoBuild was true and the write succeeded without a build"
            },
            "warnings": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Things to know about the written version, such as empty files the build skips"
            }
          },
          "required": [
            "revision",
            "changed",
            "changes"
          ]
        },
        "annotations": {
          "title": "Update Actor version",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "update-schedule",
        "title": "Update schedule",
        "description": "Update a schedule: its cron expression or time zone, enable or disable it, rename it, or replace its actions.\nFields you omit keep their stored value. \"Pause\", \"stop\" or \"turn off\" mean `isEnabled: false`; \"resume\" or\n\"turn on\" mean `isEnabled: true` — never delete a schedule to pause it.\n`actions` replaces all stored actions, Actor and task actions alike: to add or remove one, read the schedule with get-schedule, copy its `actions`, edit the copy, and send the whole array. Replacing actions restarts exclusivity tracking,\nso a run already in progress is not counted.\n\nUSAGE:\n- Use to change when a schedule fires, to pause or resume it, or to change what it runs.\n\nUSAGE EXAMPLES:\n- user_input: Pause my schedule insta-daily\n- user_input: Change schedule insta-daily to run every 6 hours\n- user_input: Add my task weekly-report to schedule insta-daily",
        "inputSchema": {
          "type": "object",
          "properties": {
            "scheduleId": {
              "type": "string",
              "minLength": 1,
              "description": "The schedule to update: its ID, its name (resolved against your own schedules), or \"username/schedule-name\" for a schedule owned by someone else."
            },
            "name": {
              "description": "Name of the schedule, unique within the account: 3-63 characters, letters, digits and dashes only (e.g. \"insta-daily\"). Generated when omitted.",
              "type": "string",
              "minLength": 3,
              "maxLength": 63
            },
            "title": {
              "description": "Human-readable title, at most 40 characters. Generated from the name when omitted.",
              "type": "string",
              "maxLength": 40
            },
            "description": {
              "description": "What the schedule is for.",
              "type": "string",
              "maxLength": 5000
            },
            "cronExpression": {
              "description": "When the schedule fires, as a standard 5-field cron expression \"minute hour day-of-month month day-of-week\" evaluated in `timezone`. Examples: \"0 9 * * *\" daily at 09:00, \"0 */6 * * *\" every 6 hours, \"0 9 * * 1\" Mondays at 09:00, \"0 0 1 * *\" on the 1st of each month. The shortcuts @hourly, @daily, @weekly, @monthly and @yearly fire at a random offset inside their period (@daily somewhere between 00:05 and 06:00), so use them only when the user names no time. An optional leading seconds field is accepted; the minimum interval between runs is 10 seconds.",
              "type": "string",
              "minLength": 1,
              "maxLength": 100
            },
            "timezone": {
              "description": "IANA time zone the cron expression is evaluated in, e.g. \"Europe/Prague\", \"America/New_York\", \"Asia/Tokyo\". Default \"UTC\". Take it from the user's wording (\"9am Prague time\").",
              "type": "string",
              "minLength": 1
            },
            "isEnabled": {
              "description": "Whether the schedule fires. false pauses it without losing its configuration.",
              "type": "boolean"
            },
            "isExclusive": {
              "description": "If true (the default), an action is skipped while its previous scheduled run is still running.",
              "type": "boolean"
            },
            "actions": {
              "description": "Replaces ALL stored actions, Actor and task actions alike: send every action to keep, the ones left out are deleted. Omit to leave the actions unchanged. At most 10 Actor entries and 10 task entries, counted separately.",
              "minItems": 1,
              "maxItems": 20,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "actorId": {
                    "description": "Actor to run: its ID, its name (resolved against your own Actors), or \"username/actor-name\". Give either actorId or taskId, never both.",
                    "type": "string",
                    "minLength": 1
                  },
                  "taskId": {
                    "description": "Task to run: its ID, its name (resolved against your own tasks), or \"username/task-name\".",
                    "type": "string",
                    "minLength": 1
                  },
                  "input": {
                    "description": "For an Actor: the input JSON it runs with. For a task: top-level keys that override the stored task input for this run (shallow merge; a nested object replaces the stored one).",
                    "type": "object",
                    "properties": {},
                    "additionalProperties": true
                  },
                  "build": {
                    "description": "Actor actions only: build tag or number to run, e.g. \"latest\".",
                    "type": "string"
                  },
                  "timeoutSecs": {
                    "description": "Actor actions only: run timeout in seconds; 0 means no timeout.",
                    "type": "integer",
                    "minimum": 0,
                    "maximum": 9007199254740991
                  },
                  "memoryMbytes": {
                    "description": "Actor actions only: memory limit for the run in megabytes.",
                    "type": "integer",
                    "exclusiveMinimum": 0,
                    "maximum": 9007199254740991
                  },
                  "restartOnError": {
                    "description": "Actor actions only: restart the run when it fails.",
                    "type": "boolean"
                  }
                },
                "additionalProperties": false
              }
            }
          },
          "required": [
            "scheduleId"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "scheduleId": {
              "type": "string",
              "description": "ID of the schedule"
            },
            "name": {
              "type": "string",
              "description": "Name of the schedule"
            },
            "title": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Human-readable title of the schedule"
            },
            "description": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Description of the schedule"
            },
            "cronExpression": {
              "type": "string",
              "description": "When the schedule fires, as a cron expression"
            },
            "timezone": {
              "type": "string",
              "description": "Time zone the cron expression is evaluated in"
            },
            "isEnabled": {
              "type": "boolean",
              "description": "Whether the schedule fires"
            },
            "isExclusive": {
              "type": "boolean",
              "description": "Whether an action is skipped while its previous scheduled run is still running"
            },
            "nextRunAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Next firing time (ISO 8601); null while the schedule is disabled"
            },
            "lastRunAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "Last firing time (ISO 8601); null when the schedule has not fired yet"
            },
            "createdAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the schedule was created (ISO 8601)"
            },
            "modifiedAt": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "description": "When the schedule was last changed (ISO 8601)"
            },
            "actions": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "actorId": {
                    "type": "string",
                    "description": "ID of the Actor this action runs (Actor actions only)"
                  },
                  "taskId": {
                    "type": "string",
                    "description": "ID of the task this action runs (task actions only)"
                  },
                  "input": {
                    "anyOf": [
                      {
                        "type": "object"
                      },
                      {
                        "type": "array"
                      },
                      {
                        "type": "string"
                      },
                      {
                        "type": "number"
                      },
                      {
                        "type": "boolean"
                      },
                      {
                        "type": "null"
                      }
                    ],
                    "description": "The Actor input, or the overrides applied on top of the stored task input; secret fields are encrypted placeholders. A non-JSON Actor input body is returned as a string."
                  },
                  "build": {
                    "type": "string",
                    "description": "Actor build tag or number (Actor actions only)"
                  },
                  "timeoutSecs": {
                    "type": "number",
                    "description": "Run timeout in seconds (Actor actions only)"
                  },
                  "memoryMbytes": {
                    "type": "number",
                    "description": "Run memory limit in megabytes (Actor actions only)"
                  },
                  "restartOnError": {
                    "type": "boolean",
                    "description": "Restart the run when it fails (Actor actions only)"
                  }
                }
              },
              "description": "What the schedule runs, in the same shape the schedule tools accept as input"
            }
          },
          "required": [
            "scheduleId",
            "name",
            "title",
            "description",
            "cronExpression",
            "timezone",
            "isEnabled",
            "isExclusive",
            "nextRunAt",
            "lastRunAt",
            "createdAt",
            "modifiedAt",
            "actions"
          ]
        },
        "annotations": {
          "title": "Update schedule",
          "readOnlyHint": false,
          "destructiveHint": true,
          "idempotentHint": true,
          "openWorldHint": false
        }
      }
    ]
  },
  "brightdata": {
    "provider": "brightdata",
    "url": "https://mcp.brightdata.com/mcp",
    "generatedAt": "2026-06-05T08:00:19.675Z",
    "toolCount": 5,
    "fingerprint": "e21ce8de679845d7fbc4048360da1b1c2ce9691978bc8e0e44b0ba21aaf377e7",
    "tools": [
      {
        "name": "ask_brightdata_assistant",
        "description": "Ask Bright Data's support assistant (Sophie) a question about Bright Data products, APIs, MCP usage, zones, scraping, or account setup. Use when the user asks \"how do I...\" about Bright Data, when you hit a Bright Data error you don't recognize, or when deciding between products (Web Unlocker vs. Scraping Browser vs. dataset tools). Supports threaded follow-ups via dialog_id.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "question": {
              "type": "string",
              "minLength": 1,
              "maxLength": 20480,
              "description": "The question to ask. Max 20480 chars."
            },
            "dialog_id": {
              "type": "string",
              "minLength": 24,
              "maxLength": 24,
              "description": "Optional 24-char dialog_id from a previous call to continue the same thread."
            }
          },
          "required": [
            "question"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "Ask Bright Data Assistant",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "scrape_as_markdown",
        "description": "Scrape a single webpage URL with advanced options for content extraction and get back the results in MarkDown language. This tool can unlock any webpage even if it uses bot detection or CAPTCHA.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri"
            }
          },
          "required": [
            "url"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "Scrape as Markdown",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "scrape_batch",
        "description": "Scrape multiple webpages URLs with advanced options for content extraction and get back the results in MarkDown language. This tool can unlock any webpage even if it uses bot detection or CAPTCHA.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "urls": {
              "type": "array",
              "items": {
                "type": "string",
                "format": "uri"
              },
              "minItems": 1,
              "maxItems": 10,
              "description": "Array of URLs to scrape (max 10)"
            }
          },
          "required": [
            "urls"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "Scrape Batch",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "search_engine",
        "description": "Scrape search results from Google, Bing or Yandex. Returns SERP results in JSON or Markdown (URL, title, description), Ideal for gathering current information, news, and detailed search results.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string"
            },
            "engine": {
              "type": "string",
              "enum": [
                "google",
                "bing",
                "yandex"
              ],
              "default": "google"
            },
            "cursor": {
              "type": "string",
              "description": "Pagination cursor for next page"
            },
            "geo_location": {
              "type": "string",
              "minLength": 2,
              "maxLength": 2,
              "description": "2-letter country code for geo-targeted results (e.g., \"us\", \"uk\")"
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "Search Engine",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "search_engine_batch",
        "description": "Run multiple search queries simultaneously. Returns JSON for Google, Markdown for Bing/Yandex.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "queries": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "query": {
                    "type": "string"
                  },
                  "engine": {
                    "type": "string",
                    "enum": [
                      "google",
                      "bing",
                      "yandex"
                    ],
                    "default": "google"
                  },
                  "cursor": {
                    "type": "string"
                  },
                  "geo_location": {
                    "type": "string",
                    "minLength": 2,
                    "maxLength": 2,
                    "description": "2-letter country code for geo-targeted results (e.g., \"us\", \"uk\")"
                  }
                },
                "required": [
                  "query"
                ],
                "additionalProperties": false
              },
              "minItems": 1,
              "maxItems": 10
            }
          },
          "required": [
            "queries"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "Search Engine Batch",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      }
    ]
  },
  "citerocket": {
    "provider": "citerocket",
    "url": "stdio: npx -y @citerocket/reddit-mcp@0.1.0",
    "generatedAt": "2026-12-16T11:47:19.662Z",
    "toolCount": 14,
    "fingerprint": "d3fff3664a7a18dfab4038b737a2aef2c2d5af58eaa3d9093599bc0a48d816e4",
    "tools": [
      {
        "name": "get_cite_rocket_overview",
        "description": "Return member identity, plan access, spendable credits, lifetime usage and billing history in one free request",
        "inputSchema": {
          "type": "object",
          "properties": {}
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_comments",
        "description": "A post's full comment tree",
        "inputSchema": {
          "type": "object",
          "properties": {
            "permalink": {
              "type": "string",
              "description": "Post permalink, e.g. /r/X/comments/abc/title/"
            }
          },
          "required": [
            "permalink"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_post_by_id",
        "description": "Fetch one post by id",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "description": "Reddit post id, e.g. 1sgjld3"
            }
          },
          "required": [
            "id"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_posts",
        "description": "Fetch posts from a subreddit",
        "inputSchema": {
          "type": "object",
          "properties": {
            "subreddit": {
              "type": "string",
              "description": "Subreddit name (no r/ prefix)"
            },
            "sort": {
              "type": "string",
              "enum": [
                "new",
                "hot",
                "top",
                "rising",
                "controversial",
                "best"
              ],
              "default": "new",
              "description": "Sort tab"
            },
            "t": {
              "type": "string",
              "enum": [
                "hour",
                "day",
                "week",
                "month",
                "year",
                "all"
              ],
              "description": "Timeframe for sort=top/controversial"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "subreddit"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_search",
        "description": "Search posts across Reddit",
        "inputSchema": {
          "type": "object",
          "properties": {
            "q": {
              "type": "string",
              "description": "Search query"
            },
            "subreddit": {
              "type": "string",
              "description": "Restrict to a subreddit"
            },
            "sort": {
              "type": "string",
              "enum": [
                "relevance",
                "new",
                "hot",
                "top",
                "comments"
              ],
              "description": "Sort order"
            },
            "t": {
              "type": "string",
              "enum": [
                "hour",
                "day",
                "week",
                "month",
                "year",
                "all"
              ],
              "description": "Timeframe"
            },
            "nsfw": {
              "type": "boolean",
              "description": "true to include NSFW results"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "q"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_search_comments",
        "description": "Search comments",
        "inputSchema": {
          "type": "object",
          "properties": {
            "q": {
              "type": "string",
              "description": "Search query"
            },
            "sort": {
              "type": "string",
              "enum": [
                "relevance",
                "new",
                "top"
              ],
              "default": "relevance",
              "description": "Sort order"
            },
            "t": {
              "type": "string",
              "enum": [
                "hour",
                "day",
                "week",
                "month",
                "year",
                "all"
              ],
              "description": "Timeframe"
            },
            "nsfw": {
              "type": "boolean",
              "description": "true to include NSFW results"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "q"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_search_communities",
        "description": "Search communities",
        "inputSchema": {
          "type": "object",
          "properties": {
            "q": {
              "type": "string",
              "description": "Search query"
            },
            "nsfw": {
              "type": "boolean",
              "description": "true to include NSFW results"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "q"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_search_media",
        "description": "Search media",
        "inputSchema": {
          "type": "object",
          "properties": {
            "q": {
              "type": "string",
              "description": "Search query"
            },
            "kind": {
              "type": "string",
              "enum": [
                "image",
                "video",
                "gallery",
                "all"
              ],
              "default": "all",
              "description": "Media kind"
            },
            "sort": {
              "type": "string",
              "enum": [
                "relevance",
                "new",
                "hot",
                "top",
                "comments"
              ],
              "default": "relevance",
              "description": "Sort order"
            },
            "t": {
              "type": "string",
              "enum": [
                "hour",
                "day",
                "week",
                "month",
                "year",
                "all"
              ],
              "description": "Timeframe"
            },
            "nsfw": {
              "type": "boolean",
              "description": "true to include NSFW results"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "q"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_search_users",
        "description": "Search users",
        "inputSchema": {
          "type": "object",
          "properties": {
            "q": {
              "type": "string",
              "description": "Search query"
            },
            "nsfw": {
              "type": "boolean",
              "description": "true to include NSFW results"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "q"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_sub_by_name_info",
        "description": "Subreddit metadata, rules, moderators",
        "inputSchema": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "description": "Subreddit name (no r/ prefix)"
            }
          },
          "required": [
            "name"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_sub_by_name_top",
        "description": "A subreddit's top posts",
        "inputSchema": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "description": "Subreddit name (no r/ prefix)"
            },
            "t": {
              "type": "string",
              "enum": [
                "day",
                "week",
                "month",
                "year",
                "all"
              ],
              "default": "week",
              "description": "Timeframe"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "name"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_user_by_name",
        "description": "User profile and karma",
        "inputSchema": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "description": "Reddit username (no u/ prefix)"
            }
          },
          "required": [
            "name"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_user_by_name_comments",
        "description": "A user's recent comments",
        "inputSchema": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "description": "Reddit username"
            },
            "sort": {
              "type": "string",
              "enum": [
                "new",
                "top",
                "controversial"
              ],
              "default": "new",
              "description": "Sort order"
            },
            "limit": {
              "type": "integer",
              "default": 25,
              "description": "Items to return, 1-100"
            },
            "after": {
              "type": "string",
              "description": "Pagination cursor from a previous response"
            }
          },
          "required": [
            "name"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      },
      {
        "name": "get_user_by_name_status",
        "description": "Account status check (active, suspended, banned)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "description": "Reddit username (no u/ prefix)"
            }
          },
          "required": [
            "name"
          ]
        },
        "annotations": {
          "readOnlyHint": true
        }
      }
    ]
  },
  "dappier": {
    "provider": "dappier",
    "url": "https://mcp.dappier.com/mcp",
    "generatedAt": "2026-09-30T09:28:56.464Z",
    "toolCount": 8,
    "fingerprint": "ac79a3d8d330771c28bbc6bbf68096e742b3374925f7b9393259b53ed0cd767e",
    "tools": [
      {
        "name": "9-and-10-news",
        "description": "Fetch up-to-date local news, weather forecasts, sports coverage, and community stories for Northern Michigan, including the Cadillac and Traverse City areas from 9 and 10 News. ($0.01 / query)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            },
            "similarity_top_k": {
              "type": "number",
              "default": 9,
              "description": "Number of top similar articles to retrieve."
            },
            "ref": {
              "type": "string",
              "description": "Optional site domain to prioritize recommendations."
            },
            "num_articles_ref": {
              "type": "number",
              "default": 0,
              "description": "Minimum number of articles to return from the reference domain."
            },
            "search_algorithm": {
              "type": "string",
              "enum": [
                "most_recent",
                "semantic",
                "most_recent_semantic",
                "trending"
              ],
              "default": "most_recent",
              "description": "The search algorithm to use. ex: 'most_recent', 'semantic', 'most_recent_semantic' \n\t\t\tor 'trending'."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "9 and 10 News"
        }
      },
      {
        "name": "benzinga",
        "description": "Access real-time financial news from Benzinga.com. ($0.02 / query)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            },
            "similarity_top_k": {
              "type": "number",
              "default": 9,
              "description": "Number of top similar articles to retrieve."
            },
            "ref": {
              "type": "string",
              "description": "Optional site domain to prioritize recommendations."
            },
            "num_articles_ref": {
              "type": "number",
              "default": 0,
              "description": "Minimum number of articles to return from the reference domain."
            },
            "search_algorithm": {
              "type": "string",
              "enum": [
                "most_recent",
                "semantic",
                "most_recent_semantic",
                "trending"
              ],
              "default": "most_recent",
              "description": "The search algorithm to use. ex: 'most_recent', 'semantic', 'most_recent_semantic' \n\t\t\tor 'trending'."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "Benzinga"
        }
      },
      {
        "name": "cafemom-parenting",
        "description": "Access expert-backed parenting advice, family tips, self-care strategies, and everyday life hacks from CafeMom, Mom.com, LittleThings, and MamasLatinas. Trusted by a community of 85 million moms. ($0.01 / query)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            },
            "similarity_top_k": {
              "type": "number",
              "default": 9,
              "description": "Number of top similar articles to retrieve."
            },
            "ref": {
              "type": "string",
              "description": "Optional site domain to prioritize recommendations."
            },
            "num_articles_ref": {
              "type": "number",
              "default": 0,
              "description": "Minimum number of articles to return from the reference domain."
            },
            "search_algorithm": {
              "type": "string",
              "enum": [
                "most_recent",
                "semantic",
                "most_recent_semantic",
                "trending"
              ],
              "default": "most_recent",
              "description": "The search algorithm to use. ex: 'most_recent', 'semantic', 'most_recent_semantic' \n\t\t\tor 'trending'."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "CafeMom Parenting"
        }
      },
      {
        "name": "iheartcats-ai",
        "description": "Fetch AI-powered iHeartCats content recommendations. Utilize a cat care specialist that provides comprehensive content on cat health, behavior, and lifestyle from iHeartCats.com. ($0.01 / query)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            },
            "similarity_top_k": {
              "type": "number",
              "default": 9,
              "description": "Number of top similar articles to retrieve."
            },
            "ref": {
              "type": "string",
              "description": "Optional site domain to prioritize recommendations."
            },
            "num_articles_ref": {
              "type": "number",
              "default": 0,
              "description": "Minimum number of articles to return from the reference domain."
            },
            "search_algorithm": {
              "type": "string",
              "enum": [
                "most_recent",
                "semantic",
                "most_recent_semantic",
                "trending"
              ],
              "default": "most_recent",
              "description": "The search algorithm to use. ex: 'most_recent', 'semantic', 'most_recent_semantic' \n\t\t\tor 'trending'."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "iHeartCats AI"
        }
      },
      {
        "name": "iheartdogs-ai",
        "description": "Fetch AI-powered iHeartDogs content recommendations. Tap into a dog care expert with access to thousands of articles covering pet health, behavior, grooming, and ownership from iHeartDogs.com. ($0.01 / query)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            },
            "similarity_top_k": {
              "type": "number",
              "default": 9,
              "description": "Number of top similar articles to retrieve."
            },
            "ref": {
              "type": "string",
              "description": "Optional site domain to prioritize recommendations."
            },
            "num_articles_ref": {
              "type": "number",
              "default": 0,
              "description": "Minimum number of articles to return from the reference domain."
            },
            "search_algorithm": {
              "type": "string",
              "enum": [
                "most_recent",
                "semantic",
                "most_recent_semantic",
                "trending"
              ],
              "default": "most_recent",
              "description": "The search algorithm to use. ex: 'most_recent', 'semantic', 'most_recent_semantic' \n\t\t\tor 'trending'."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "iHeartDogs AI"
        }
      },
      {
        "name": "methodshop",
        "description": "Access tech guides, how-tos, and digital lifestyle articles from MethodShop.com. Perfect for delivering gadget tips, answering tech questions, and recommending productivity content. ($0.003 / query)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            },
            "similarity_top_k": {
              "type": "number",
              "default": 9,
              "description": "Number of top similar articles to retrieve."
            },
            "ref": {
              "type": "string",
              "description": "Optional site domain to prioritize recommendations."
            },
            "num_articles_ref": {
              "type": "number",
              "default": 0,
              "description": "Minimum number of articles to return from the reference domain."
            },
            "search_algorithm": {
              "type": "string",
              "enum": [
                "most_recent",
                "semantic",
                "most_recent_semantic",
                "trending"
              ],
              "default": "most_recent",
              "description": "The search algorithm to use. ex: 'most_recent', 'semantic', 'most_recent_semantic' \n\t\t\tor 'trending'."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "MethodShop"
        }
      },
      {
        "name": "real-time-search",
        "description": "Real-time web search to access the latest news, stocks, gold stocks, uk stock market, global market performance, financial news, weather, travel information, deals, and more.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "Real Time Search"
        }
      },
      {
        "name": "wish-tv-ai",
        "description": "The WISH-TV AI datamodel provides real-time news, sports scores, and local event information for Indiana. It can answer questions about breaking news and broadcasts, while offering personalized news directing users to video clips and shows. ($0.004 / query)",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Query"
            },
            "similarity_top_k": {
              "type": "number",
              "default": 9,
              "description": "Number of top similar articles to retrieve."
            },
            "ref": {
              "type": "string",
              "description": "Optional site domain to prioritize recommendations."
            },
            "num_articles_ref": {
              "type": "number",
              "default": 0,
              "description": "Minimum number of articles to return from the reference domain."
            },
            "search_algorithm": {
              "type": "string",
              "enum": [
                "most_recent",
                "semantic",
                "most_recent_semantic",
                "trending"
              ],
              "default": "most_recent",
              "description": "The search algorithm to use. ex: 'most_recent', 'semantic', 'most_recent_semantic' \n\t\t\tor 'trending'."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "title": "WISH-TV AI"
        }
      }
    ]
  },
  "exa": {
    "provider": "exa",
    "url": "https://mcp.exa.ai/mcp",
    "generatedAt": "2026-06-05T08:00:19.675Z",
    "toolCount": 2,
    "fingerprint": "7d961e9e17040aa636ddea7404322db4d0aa6ef4927589d37153eba87d242f95",
    "tools": [
      {
        "name": "web_fetch_exa",
        "description": "Read a webpage's full content as clean markdown. Use after web_search_exa when highlights are insufficient or to read any URL.\n\nBest for: Extracting full content from known URLs. Batch multiple URLs in one call.\nReturns: Clean text content and metadata from the page(s).",
        "inputSchema": {
          "type": "object",
          "properties": {
            "urls": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "URLs to read. Batch multiple URLs in one call."
            },
            "maxCharacters": {
              "type": "number",
              "minimum": 1,
              "description": "Maximum characters to extract per page (default: 3000)"
            }
          },
          "required": [
            "urls"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "web_search_exa",
        "description": "Search the web for any topic and get clean, ready-to-use content.\n\n      Best for: Finding current information, news, facts, people, companies, or answering questions about any topic.\n      Returns: Clean text content from top search results.\n\n      Query tips:\n      describe the ideal page, not keywords. \"blog post comparing React and Vue performance\" not \"React vs Vue\".\n      Use category:people / category:company to search through Linkedin profiles / companies respectively.\n      If highlights are insufficient, follow up with web_fetch_exa on the best URLs.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "minLength": 1,
              "description": "Natural language search query. Should be a semantically rich description of the ideal page, not just keywords. Optionally include category:<type> (company, people) to focus results — e.g. 'category:people John Doe software engineer'."
            },
            "numResults": {
              "type": "number",
              "description": "Number of search results to return (default: 10)."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "annotations": {
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": true,
          "openWorldHint": false
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      }
    ]
  },
  "firecrawl": {
    "provider": "firecrawl",
    "url": "https://mcp.firecrawl.dev/mcp",
    "generatedAt": "2026-06-05T08:00:19.675Z",
    "toolCount": 19,
    "fingerprint": "fd423e1ec635d5ed7490c9397939bbbacdb270a2873162f281d0b956202480bc",
    "tools": [
      {
        "name": "firecrawl_agent",
        "description": "\nAutonomous web research agent. This is a separate AI agent layer that independently browses the internet, searches for information, navigates through pages, and extracts structured data based on your query. You describe what you need, and the agent figures out where to find it.\n\n**How it works:** The agent performs web searches, follows links, reads pages, and gathers data autonomously. This runs **asynchronously** - it returns a job ID immediately, and you poll `firecrawl_agent_status` to check when complete and retrieve results.\n\n**IMPORTANT - Async workflow with patient polling:**\n1. Call `firecrawl_agent` with your prompt/schema → returns job ID immediately\n2. Poll `firecrawl_agent_status` with the job ID to check progress\n3. **Keep polling for at least 2-3 minutes** - agent research typically takes 1-5 minutes for complex queries\n4. Poll every 15-30 seconds until status is \"completed\" or \"failed\"\n5. Do NOT give up after just a few polling attempts - the agent needs time to research\n\n**Expected wait times:**\n- Simple queries with provided URLs: 30 seconds - 1 minute\n- Complex research across multiple sites: 2-5 minutes\n- Deep research tasks: 5+ minutes\n\n**Best for:** Complex research tasks where you don't know the exact URLs; multi-source data gathering; finding information scattered across the web; extracting data from JavaScript-heavy SPAs that fail with regular scrape.\n**Not recommended for:**\n- Single-page extraction when you have a URL (use firecrawl_scrape, faster and cheaper)\n- Web search (use firecrawl_search first)\n- Interactive page tasks like clicking, filling forms, login, or navigating JS-heavy SPAs (use firecrawl_scrape + firecrawl_interact)\n- Extracting specific data from a known page (use firecrawl_scrape with JSON format)\n\n**Arguments:**\n- prompt: Natural language description of the data you want (required, max 10,000 characters)\n- urls: Optional array of URLs to focus the agent on specific pages\n- schema: Optional JSON schema for structured output\n\n**Prompt Example:** \"Find the founders of Firecrawl and their backgrounds\"\n**Usage Example (start agent, then poll patiently for results):**\n```json\n{\n  \"name\": \"firecrawl_agent\",\n  \"arguments\": {\n    \"prompt\": \"Find the top 5 AI startups founded in 2024 and their funding amounts\",\n    \"schema\": {\n      \"type\": \"object\",\n      \"properties\": {\n        \"startups\": {\n          \"type\": \"array\",\n          \"items\": {\n            \"type\": \"object\",\n            \"properties\": {\n              \"name\": { \"type\": \"string\" },\n              \"funding\": { \"type\": \"string\" },\n              \"founded\": { \"type\": \"string\" }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n```\nThen poll with `firecrawl_agent_status` every 15-30 seconds for at least 2-3 minutes.\n\n**Usage Example (with URLs - agent focuses on specific pages):**\n```json\n{\n  \"name\": \"firecrawl_agent\",\n  \"arguments\": {\n    \"urls\": [\"https://docs.firecrawl.dev\", \"https://firecrawl.dev/pricing\"],\n    \"prompt\": \"Compare the features and pricing information from these pages\"\n  }\n}\n```\n**Returns:** Job ID for status checking. Use `firecrawl_agent_status` to poll for results.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "prompt": {
              "type": "string",
              "minLength": 1,
              "maxLength": 10000
            },
            "urls": {
              "type": "array",
              "items": {
                "type": "string",
                "format": "uri"
              }
            },
            "schema": {
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {}
            }
          },
          "required": [
            "prompt"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Start a research agent",
          "readOnlyHint": false,
          "destructiveHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_agent_status",
        "description": "\nCheck the status of an agent job and retrieve results when complete. Use this to poll for results after starting an agent with `firecrawl_agent`.\n\n**IMPORTANT - Be patient with polling:**\n- Poll every 15-30 seconds\n- **Keep polling for at least 2-3 minutes** before considering the request failed\n- Complex research can take 5+ minutes - do not give up early\n- Only stop polling when status is \"completed\" or \"failed\"\n\n**Usage Example:**\n```json\n{\n  \"name\": \"firecrawl_agent_status\",\n  \"arguments\": {\n    \"id\": \"550e8400-e29b-41d4-a716-446655440000\"\n  }\n}\n```\n**Possible statuses:**\n- processing: Agent is still researching - keep polling, do not give up\n- completed: Research finished - response includes the extracted data\n- failed: An error occurred (only stop polling on this status)\n\n**Returns:** Status, progress, and results (if completed) of the agent job.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            }
          },
          "required": [
            "id"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Get agent job status",
          "readOnlyHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "firecrawl_check_crawl_status",
        "description": "\nCheck the status of a crawl job.\n\n**Usage Example:**\n```json\n{\n  \"name\": \"firecrawl_check_crawl_status\",\n  \"arguments\": {\n    \"id\": \"550e8400-e29b-41d4-a716-446655440000\"\n  }\n}\n```\n**Returns:** Status and progress of the crawl job, including results if available.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            }
          },
          "required": [
            "id"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Get crawl status",
          "readOnlyHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "firecrawl_crawl",
        "description": "\n Starts a crawl job on a website and extracts content from all pages.\n \n **Best for:** Extracting content from multiple related pages, when you need comprehensive coverage.\n **Not recommended for:** Extracting content from a single page (use scrape); when token limits are a concern (use map + batch_scrape); when you need fast results (crawling can be slow).\n **Warning:** Crawl responses can be very large and may exceed token limits. Limit the crawl depth and number of pages, or use map + batch_scrape for better control.\n **Common mistakes:** Setting limit or maxDiscoveryDepth too high (causes token overflow) or too low (causes missing pages); using crawl for a single page (use scrape instead). Using a /* wildcard is not recommended.\n **Prompt Example:** \"Get all blog posts from the first two levels of example.com/blog.\"\n **Usage Example:**\n ```json\n {\n   \"name\": \"firecrawl_crawl\",\n   \"arguments\": {\n     \"url\": \"https://example.com/blog/*\",\n     \"maxDiscoveryDepth\": 5,\n     \"limit\": 20,\n     \"allowExternalLinks\": false,\n     \"deduplicateSimilarURLs\": true,\n     \"sitemap\": \"include\"\n   }\n }\n ```\n **Returns:** Operation ID for status checking; use firecrawl_check_crawl_status to check progress.\n **Safe Mode:** Read-only crawling. Webhooks and interactive actions are disabled for security.\n ",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string"
            },
            "prompt": {
              "type": "string"
            },
            "excludePaths": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "includePaths": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "maxDiscoveryDepth": {
              "type": "number"
            },
            "sitemap": {
              "type": "string",
              "enum": [
                "skip",
                "include",
                "only"
              ]
            },
            "limit": {
              "type": "number"
            },
            "allowExternalLinks": {
              "type": "boolean"
            },
            "allowSubdomains": {
              "type": "boolean"
            },
            "crawlEntireDomain": {
              "type": "boolean"
            },
            "delay": {
              "type": "number"
            },
            "maxConcurrency": {
              "type": "number"
            },
            "deduplicateSimilarURLs": {
              "type": "boolean"
            },
            "ignoreQueryParameters": {
              "type": "boolean"
            },
            "scrapeOptions": {
              "type": "object",
              "properties": {
                "formats": {
                  "type": "array",
                  "items": {
                    "type": "string",
                    "enum": [
                      "markdown",
                      "html",
                      "rawHtml",
                      "screenshot",
                      "links",
                      "summary",
                      "changeTracking",
                      "branding",
                      "json",
                      "query",
                      "audio"
                    ]
                  }
                },
                "jsonOptions": {
                  "type": "object",
                  "properties": {
                    "prompt": {
                      "type": "string"
                    },
                    "schema": {
                      "type": "object",
                      "propertyNames": {
                        "type": "string"
                      },
                      "additionalProperties": {}
                    }
                  },
                  "additionalProperties": false
                },
                "queryOptions": {
                  "type": "object",
                  "properties": {
                    "prompt": {
                      "type": "string",
                      "maxLength": 10000
                    },
                    "mode": {
                      "default": "freeform",
                      "type": "string",
                      "enum": [
                        "directQuote",
                        "freeform"
                      ]
                    }
                  },
                  "required": [
                    "prompt",
                    "mode"
                  ],
                  "additionalProperties": false
                },
                "screenshotOptions": {
                  "type": "object",
                  "properties": {
                    "fullPage": {
                      "type": "boolean"
                    },
                    "quality": {
                      "type": "number"
                    },
                    "viewport": {
                      "type": "object",
                      "properties": {
                        "width": {
                          "type": "number"
                        },
                        "height": {
                          "type": "number"
                        }
                      },
                      "required": [
                        "width",
                        "height"
                      ],
                      "additionalProperties": false
                    }
                  },
                  "additionalProperties": false
                },
                "parsers": {
                  "type": "array",
                  "items": {
                    "type": "string",
                    "enum": [
                      "pdf"
                    ]
                  }
                },
                "pdfOptions": {
                  "type": "object",
                  "properties": {
                    "maxPages": {
                      "type": "integer",
                      "minimum": 1,
                      "maximum": 10000
                    }
                  },
                  "additionalProperties": false
                },
                "onlyMainContent": {
                  "type": "boolean"
                },
                "redactPII": {
                  "type": "boolean"
                },
                "includeTags": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "excludeTags": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "waitFor": {
                  "type": "number"
                },
                "mobile": {
                  "type": "boolean"
                },
                "skipTlsVerification": {
                  "type": "boolean"
                },
                "removeBase64Images": {
                  "type": "boolean"
                },
                "location": {
                  "type": "object",
                  "properties": {
                    "country": {
                      "type": "string"
                    },
                    "languages": {
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "additionalProperties": false
                },
                "storeInCache": {
                  "type": "boolean"
                },
                "zeroDataRetention": {
                  "type": "boolean"
                },
                "maxAge": {
                  "type": "number"
                },
                "lockdown": {
                  "type": "boolean"
                },
                "proxy": {
                  "type": "string",
                  "enum": [
                    "basic",
                    "stealth",
                    "enhanced",
                    "auto"
                  ]
                },
                "profile": {
                  "type": "object",
                  "properties": {
                    "name": {
                      "type": "string"
                    },
                    "saveChanges": {
                      "type": "boolean"
                    }
                  },
                  "required": [
                    "name"
                  ],
                  "additionalProperties": false
                }
              },
              "additionalProperties": false
            }
          },
          "required": [
            "url"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Start a site crawl",
          "readOnlyHint": false,
          "destructiveHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_extract",
        "description": "\nExtract structured information from web pages using LLM capabilities. Supports both cloud AI and self-hosted LLM extraction.\n\n**Best for:** Extracting specific structured data like prices, names, details from web pages.\n**Not recommended for:** When you need the full content of a page (use scrape); when you're not looking for specific structured data.\n**Arguments:**\n- urls: Array of URLs to extract information from\n- prompt: Custom prompt for the LLM extraction\n- schema: JSON schema for structured data extraction\n- allowExternalLinks: Allow extraction from external links\n- enableWebSearch: Enable web search for additional context\n- includeSubdomains: Include subdomains in extraction\n**Prompt Example:** \"Extract the product name, price, and description from these product pages.\"\n**Usage Example:**\n```json\n{\n  \"name\": \"firecrawl_extract\",\n  \"arguments\": {\n    \"urls\": [\"https://example.com/page1\", \"https://example.com/page2\"],\n    \"prompt\": \"Extract product information including name, price, and description\",\n    \"schema\": {\n      \"type\": \"object\",\n      \"properties\": {\n        \"name\": { \"type\": \"string\" },\n        \"price\": { \"type\": \"number\" },\n        \"description\": { \"type\": \"string\" }\n      },\n      \"required\": [\"name\", \"price\"]\n    },\n    \"allowExternalLinks\": false,\n    \"enableWebSearch\": false,\n    \"includeSubdomains\": false\n  }\n}\n```\n**Returns:** Extracted structured data as defined by your schema.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "urls": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "prompt": {
              "type": "string"
            },
            "schema": {
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {}
            },
            "allowExternalLinks": {
              "type": "boolean"
            },
            "enableWebSearch": {
              "type": "boolean"
            },
            "includeSubdomains": {
              "type": "boolean"
            }
          },
          "required": [
            "urls"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Extract structured data",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_interact",
        "description": "\nInteract with a previously scraped page in a live browser session. Scrape a page first with firecrawl_scrape, then use the returned scrapeId to click buttons, fill forms, extract dynamic content, or navigate deeper.\n\n**Best for:** Multi-step workflows on a single page — searching a site, clicking through results, filling forms, extracting data that requires interaction.\n**Requires:** A scrapeId from a previous firecrawl_scrape call (found in the metadata of the scrape response).\n\n**Arguments:**\n- scrapeId: The scrape job ID from a previous scrape (required)\n- prompt: Natural language instruction describing the action to take (use this OR code)\n- code: Code to execute in the browser session (use this OR prompt)\n- language: \"bash\", \"python\", or \"node\" (optional, defaults to \"node\", only used with code)\n- timeout: Execution timeout in seconds, 1-300 (optional, defaults to 30)\n\n**Usage Example (prompt):**\n```json\n{\n  \"name\": \"firecrawl_interact\",\n  \"arguments\": {\n    \"scrapeId\": \"scrape-id-from-previous-scrape\",\n    \"prompt\": \"Click on the first product and tell me its price\"\n  }\n}\n```\n\n**Usage Example (code):**\n```json\n{\n  \"name\": \"firecrawl_interact\",\n  \"arguments\": {\n    \"scrapeId\": \"scrape-id-from-previous-scrape\",\n    \"code\": \"agent-browser click @e5\",\n    \"language\": \"bash\"\n  }\n}\n```\n**Returns:** Execution result including output, stdout, stderr, exit code, and live view URLs.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "scrapeId": {
              "type": "string"
            },
            "prompt": {
              "type": "string"
            },
            "code": {
              "type": "string"
            },
            "language": {
              "type": "string",
              "enum": [
                "bash",
                "python",
                "node"
              ]
            },
            "timeout": {
              "type": "number",
              "minimum": 1,
              "maximum": 300
            }
          },
          "required": [
            "scrapeId"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Interact with a scraped page",
          "readOnlyHint": false,
          "destructiveHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_interact_stop",
        "description": "\nStop an interact session for a scraped page. Call this when you are done interacting to free resources.\n\n**Usage Example:**\n```json\n{\n  \"name\": \"firecrawl_interact_stop\",\n  \"arguments\": {\n    \"scrapeId\": \"scrape-id-here\"\n  }\n}\n```\n**Returns:** Success confirmation.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "scrapeId": {
              "type": "string"
            }
          },
          "required": [
            "scrapeId"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Stop interact session",
          "readOnlyHint": false,
          "destructiveHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "firecrawl_map",
        "description": "\nMap a website to discover all indexed URLs on the site.\n\n**Best for:** Discovering URLs on a website before deciding what to scrape; finding specific sections or pages within a large site; locating the correct page when scrape returns empty or incomplete results.\n**Not recommended for:** When you already know which specific URL you need (use scrape); when you need the content of the pages (use scrape after mapping).\n**Common mistakes:** Using crawl to discover URLs instead of map; jumping straight to firecrawl_agent when scrape fails instead of using map first to find the right page.\n\n**IMPORTANT - Use map before agent:** If `firecrawl_scrape` returns empty, minimal, or irrelevant content, use `firecrawl_map` with the `search` parameter to find the specific page URL containing your target content. This is faster and cheaper than using `firecrawl_agent`. Only use the agent as a last resort after map+scrape fails.\n\n**Prompt Example:** \"Find the webhook documentation page on this API docs site.\"\n**Usage Example (discover all URLs):**\n```json\n{\n  \"name\": \"firecrawl_map\",\n  \"arguments\": {\n    \"url\": \"https://example.com\"\n  }\n}\n```\n**Usage Example (search for specific content - RECOMMENDED when scrape fails):**\n```json\n{\n  \"name\": \"firecrawl_map\",\n  \"arguments\": {\n    \"url\": \"https://docs.example.com/api\",\n    \"search\": \"webhook events\"\n  }\n}\n```\n**Returns:** Array of URLs found on the site, filtered by search query if provided.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri"
            },
            "search": {
              "type": "string"
            },
            "sitemap": {
              "type": "string",
              "enum": [
                "include",
                "skip",
                "only"
              ]
            },
            "includeSubdomains": {
              "type": "boolean"
            },
            "limit": {
              "type": "number"
            },
            "ignoreQueryParameters": {
              "type": "boolean"
            }
          },
          "required": [
            "url"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Map a website",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_monitor_check",
        "description": "\nGet a single check with page-level diff results. Filter `pageStatus` to surface only the pages that changed (or were new, removed, etc.).\n\nEach entry in `data.pages[]` has `url`, `status` (`same` | `new` | `changed` | `removed` | `error`), optional `judgment` when goal-based judging ran, and — when changed — a `diff` and possibly a `snapshot`. The shape of `diff` depends on the monitor's `formats` configuration:\n\n- **Markdown mode (default).** `diff.text` is the unified markdown diff; `diff.json` is a parse-diff AST (`{ files: [...] }`). No `snapshot`.\n- **JSON mode** (`changeTracking` with `modes: [\"json\"]`). `diff.json` is a per-field map keyed by JSON path into the extraction, e.g. `plans[0].price`, with each value being `{ previous, current }`. `snapshot.json` is the full current extraction. No `diff.text`.\n- **Mixed mode** (`modes: [\"json\", \"git-diff\"]`). Both `diff.text` (markdown sidecar) AND `diff.json` (per-field map) are present, plus `snapshot.json`.\n\n**Example JSON-mode response `pages[]` entry:**\n\n```json\n{\n  \"url\": \"https://example.com/pricing\",\n  \"status\": \"changed\",\n  \"diff\": {\n    \"json\": {\n      \"plans[0].price\":       { \"previous\": \"$19/mo\",        \"current\": \"$24/mo\" },\n      \"plans[1].features[2]\": { \"previous\": \"10 GB storage\", \"current\": \"25 GB storage\" }\n    }\n  },\n  \"snapshot\": { \"json\": { \"plans\": [/* current full extraction matching the monitor's schema */] } },\n  \"judgment\": {\n    \"meaningful\": true,\n    \"confidence\": \"high\",\n    \"reason\": \"The pricing changed, which matches the monitor goal.\",\n    \"meaningfulChanges\": [\n      {\n        \"type\": \"changed\",\n        \"before\": \"$19/mo\",\n        \"after\": \"$24/mo\",\n        \"reason\": \"The tracked plan price changed.\"\n      }\n    ]\n  }\n}\n```\n\nWhen summarizing a check for the user, prefer `diff.json` paths (e.g. \"plans[0].price changed from $19/mo to $24/mo\") over re-printing the markdown diff — it's more concise and grounded in the schema fields they asked for.\n\nWhen `judgment` is present, use it to decide what to surface. `judgment.meaningful: false` means the change was classified as noise for the monitor's goal. When `judgment.meaningfulChanges` is present, prefer those goal-relevant changes over raw diff hunks; each item includes `type`, `before`, `after`, and `reason`.\n\nThe endpoint paginates via a top-level `next` URL; this tool returns one page at a time. Increase `limit` (max 100) to fetch fewer pages.\n\n**Usage Example:**\n```json\n{\n  \"name\": \"firecrawl_monitor_check\",\n  \"arguments\": {\n    \"id\": \"mon_abc123\",\n    \"checkId\": \"chk_xyz\",\n    \"pageStatus\": \"changed\"\n  }\n}\n```\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "checkId": {
              "type": "string"
            },
            "limit": {
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "skip": {
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991
            },
            "pageStatus": {
              "type": "string",
              "enum": [
                "same",
                "new",
                "changed",
                "removed",
                "error"
              ]
            }
          },
          "required": [
            "id",
            "checkId"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Get monitor check",
          "readOnlyHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "firecrawl_monitor_checks",
        "description": "\nList historical checks for a monitor.\n\n**Usage Example:**\n```json\n{ \"name\": \"firecrawl_monitor_checks\", \"arguments\": { \"id\": \"mon_abc123\", \"limit\": 10, \"status\": \"completed\" } }\n```\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "limit": {
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "offset": {
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991
            },
            "status": {
              "type": "string",
              "enum": [
                "queued",
                "running",
                "completed",
                "failed",
                "partial",
                "skipped_overlap"
              ]
            }
          },
          "required": [
            "id"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "List monitor checks",
          "readOnlyHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "firecrawl_monitor_create",
        "description": "\nCreate a Firecrawl monitor — a recurring scrape or crawl that diffs each result against the last retained snapshot.\n\nPrefer the simple path: pass `page` or `pages` plus `goal`. The tool will create a scrape monitor with a 30-minute schedule and meaningful-change judging enabled by the API. Use `body` only for advanced requests such as crawl targets, JSON change tracking, custom retention, or manual `judgeEnabled` control.\n\nMeaningful-change judge: set `goal` to a plain-language description of what the user actually cares about. `judgeEnabled` defaults to true when `goal` is set, so providing `goal` is enough. Page webhooks expose `isMeaningful` and `judgment` on `monitor.page` events.\n\nSimple fields:\n- `page`: one page URL to monitor.\n- `pages`: multiple page URLs to monitor.\n- `goal`: plain-English instruction for what changes matter. Required for the simple path.\n- `scheduleText`: optional natural-language schedule, default `every 30 minutes`.\n- `email`: optional email recipient for summaries.\n- `webhookUrl`: optional webhook URL. Configures `monitor.page` and `monitor.check.completed`.\n\nGoal guidance:\n- Expand the user's one-line monitoring intent into a concise 2-3 sentence monitor goal.\n- State what should trigger an alert, restate any scope the user gave, and include intent-specific exclusions only when obvious from the user's request.\n- Generic noise such as whitespace, formatting-only changes, request IDs, tracking params, generic metadata, and unrelated page chrome is already handled by the judge; do not repeat it in every goal.\n- If the user is vague, keep the goal broad rather than guessing exclusions. If the user asks for broad monitoring or \"any change\", preserve that and do not add exclusions that hide changes.\n- If the user says they do not care about something, include that explicitly. It is okay to ask whether they want to ignore specific noise when it is likely to matter.\n- Do not invent page-specific sections, thresholds, entities, or business rules unless the user mentioned them.\n\nFull `body` requests require: `name`, `schedule` (with `cron` or `text`), and `targets` (one or more `{ type: 'scrape', urls: [...] }` or `{ type: 'crawl', url: '...' }`). Optional: `goal`, `judgeEnabled`, `webhook`, `notification`, `retentionDays`.\n\n**Markdown-mode (default):** Each check produces a unified text diff of the page's markdown. No extra configuration needed.\n\n```json\n{\n  \"name\": \"firecrawl_monitor_create\",\n  \"arguments\": {\n    \"page\": \"https://example.com/blog\",\n    \"goal\": \"Alert when a new blog post is published or an existing headline changes.\",\n    \"email\": \"alerts@example.com\"\n  }\n}\n```\n\n**Multiple pages:**\n\n```json\n{\n  \"name\": \"firecrawl_monitor_create\",\n  \"arguments\": {\n    \"pages\": [\"https://example.com/pricing\", \"https://example.com/changelog\"],\n    \"goal\": \"Alert when pricing, packaging, or launch messaging changes.\",\n    \"webhookUrl\": \"https://example.com/webhooks/firecrawl\"\n  }\n}\n```\n\n**JSON-mode change tracking:** To detect changes in **specific structured fields** (price, headline, in-stock flag, list items) instead of the whole page, add a `changeTracking` format with `modes: [\"json\"]` and a JSON schema to the target's `scrapeOptions.formats`. The check response will then carry a per-field diff (keyed by JSON path, e.g. `plans[0].price`) and a `snapshot.json` with the full current extraction. See `firecrawl_monitor_check` for the response shape.\n\n```json\n{\n  \"name\": \"firecrawl_monitor_create\",\n  \"arguments\": {\n    \"body\": {\n      \"name\": \"Pricing watch\",\n      \"schedule\": { \"text\": \"hourly\", \"timezone\": \"UTC\" },\n      \"goal\": \"Alert when a pricing tier, price, billing period, limit, or headline feature changes. Ignore unrelated marketing copy unless it changes the pricing offer.\",\n      \"targets\": [{\n        \"type\": \"scrape\",\n        \"urls\": [\"https://example.com/pricing\"],\n        \"scrapeOptions\": {\n          \"formats\": [{\n            \"type\": \"changeTracking\",\n            \"modes\": [\"json\"],\n            \"prompt\": \"Extract pricing tiers and headline features for each plan.\",\n            \"schema\": {\n              \"type\": \"object\",\n              \"properties\": {\n                \"plans\": {\n                  \"type\": \"array\",\n                  \"items\": {\n                    \"type\": \"object\",\n                    \"properties\": {\n                      \"name\":     { \"type\": \"string\" },\n                      \"price\":    { \"type\": \"string\" },\n                      \"features\": { \"type\": \"array\", \"items\": { \"type\": \"string\" } }\n                    }\n                  }\n                }\n              }\n            }\n          }]\n        }\n      }]\n    }\n  }\n}\n```\n\n**Mixed mode (JSON + git-diff):** Use `modes: [\"json\", \"git-diff\"]` to get both per-field diffs and a markdown sidecar. The page is marked `changed` whenever either surface changed.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "body": {
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {}
            },
            "page": {
              "type": "string"
            },
            "pages": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "goal": {
              "type": "string"
            },
            "name": {
              "type": "string"
            },
            "scheduleText": {
              "type": "string"
            },
            "timezone": {
              "type": "string"
            },
            "email": {
              "type": "string"
            },
            "includeDiffs": {
              "type": "boolean"
            },
            "webhookUrl": {
              "type": "string"
            }
          },
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Create monitor",
          "readOnlyHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_monitor_delete",
        "description": "\nPermanently delete a monitor and stop its schedule. This cannot be undone.\n\n**Usage Example:**\n```json\n{ \"name\": \"firecrawl_monitor_delete\", \"arguments\": { \"id\": \"mon_abc123\" } }\n```\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            }
          },
          "required": [
            "id"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Delete monitor",
          "readOnlyHint": false,
          "destructiveHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_monitor_get",
        "description": "\nGet a single monitor by ID.\n\n**Usage Example:**\n```json\n{ \"name\": \"firecrawl_monitor_get\", \"arguments\": { \"id\": \"mon_abc123\" } }\n```\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            }
          },
          "required": [
            "id"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Get monitor",
          "readOnlyHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "firecrawl_monitor_list",
        "description": "\nList all Firecrawl monitors for the authenticated account.\n\n**Usage Example:**\n```json\n{ \"name\": \"firecrawl_monitor_list\", \"arguments\": { \"limit\": 20 } }\n```\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "limit": {
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "offset": {
              "type": "integer",
              "minimum": 0,
              "maximum": 9007199254740991
            }
          },
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "List monitors",
          "readOnlyHint": true,
          "openWorldHint": false
        }
      },
      {
        "name": "firecrawl_monitor_run",
        "description": "\nTrigger a monitor check immediately, outside its normal schedule. Returns the queued check.\n\n**Usage Example:**\n```json\n{ \"name\": \"firecrawl_monitor_run\", \"arguments\": { \"id\": \"mon_abc123\" } }\n```\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            }
          },
          "required": [
            "id"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Run monitor now",
          "readOnlyHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_monitor_update",
        "description": "\nUpdate a monitor. Pass any subset of fields to patch: `name`, `status` (\"active\" | \"paused\"), `schedule`, `targets`, `goal`, `judgeEnabled`, `webhook`, `notification`, `retentionDays`.\n\n**Usage Example:**\n```json\n{\n  \"name\": \"firecrawl_monitor_update\",\n  \"arguments\": {\n    \"id\": \"mon_abc123\",\n    \"body\": { \"status\": \"paused\" }\n  }\n}\n```\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string"
            },
            "body": {
              "type": "object",
              "propertyNames": {
                "type": "string"
              },
              "additionalProperties": {}
            }
          },
          "required": [
            "id",
            "body"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Update monitor",
          "readOnlyHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_scrape",
        "description": "\nScrape content from a single URL with advanced options.\nThis is the most powerful, fastest and most reliable scraper tool, if available you should always default to using this tool for any web scraping needs.\n\n**Best for:** Single page content extraction, when you know exactly which page contains the information.\n**Not recommended for:** Multiple pages (call scrape multiple times or use crawl), unknown page location (use search).\n**Common mistakes:** Using markdown format when extracting specific data points (use JSON instead).\n**Other Features:** Use 'branding' format to extract brand identity (colors, fonts, typography, spacing, UI components) for design analysis or style replication.\n\n**CRITICAL - Format Selection (you MUST follow this):**\nWhen the user asks for SPECIFIC data points, you MUST use JSON format with a schema. Only use markdown when the user needs the ENTIRE page content.\n\n**Use JSON format when user asks for:**\n- Parameters, fields, or specifications (e.g., \"get the header parameters\", \"what are the required fields\")\n- Prices, numbers, or structured data (e.g., \"extract the pricing\", \"get the product details\")\n- API details, endpoints, or technical specs (e.g., \"find the authentication endpoint\")\n- Lists of items or properties (e.g., \"list the features\", \"get all the options\")\n- Any specific piece of information from a page\n\n**Use markdown format ONLY when:**\n- User wants to read/summarize an entire article or blog post\n- User needs to see all content on a page without specific extraction\n- User explicitly asks for the full page content\n\n**Handling JavaScript-rendered pages (SPAs):**\nIf JSON extraction returns empty, minimal, or just navigation content, the page is likely JavaScript-rendered or the content is on a different URL. Try these steps IN ORDER:\n1. **Add waitFor parameter:** Set `waitFor: 5000` to `waitFor: 10000` to allow JavaScript to render before extraction\n2. **Try a different URL:** If the URL has a hash fragment (#section), try the base URL or look for a direct page URL\n3. **Use firecrawl_map to find the correct page:** Large documentation sites or SPAs often spread content across multiple URLs. Use `firecrawl_map` with a `search` parameter to discover the specific page containing your target content, then scrape that URL directly.\n   Example: If scraping \"https://docs.example.com/reference\" fails to find webhook parameters, use `firecrawl_map` with `{\"url\": \"https://docs.example.com/reference\", \"search\": \"webhook\"}` to find URLs like \"/reference/webhook-events\", then scrape that specific page.\n4. **Use firecrawl_agent:** As a last resort for heavily dynamic pages where map+scrape still fails, use the agent which can autonomously navigate and research\n\n**Usage Example (JSON format - REQUIRED for specific data extraction):**\n```json\n{\n  \"name\": \"firecrawl_scrape\",\n  \"arguments\": {\n    \"url\": \"https://example.com/api-docs\",\n    \"formats\": [\"json\"],\n    \"jsonOptions\": {\n      \"prompt\": \"Extract the header parameters for the authentication endpoint\",\n      \"schema\": {\n        \"type\": \"object\",\n        \"properties\": {\n          \"parameters\": {\n            \"type\": \"array\",\n            \"items\": {\n              \"type\": \"object\",\n              \"properties\": {\n                \"name\": { \"type\": \"string\" },\n                \"type\": { \"type\": \"string\" },\n                \"required\": { \"type\": \"boolean\" },\n                \"description\": { \"type\": \"string\" }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n```\n\n**Prefer markdown format by default.** You can read and reason over the full page content directly — no need for an intermediate query step. Use markdown for questions about page content, factual lookups, and any task where you need to understand the page.\n\n**Use JSON format when user needs:**\n- Structured data with specific fields (extract all products with name, price, description)\n- Data in a specific schema for downstream processing\n\n**Use query format only when:**\n- The page is extremely long and you need a single targeted answer without processing the full content\n- You want a quick factual answer and don't need to retain the page content\n- Set `queryOptions.mode` to `\"directQuote\"` when you need verbatim page text; otherwise it defaults to `\"freeform\"`\n\n**Usage Example (markdown format - default for most tasks):**\n```json\n{\n  \"name\": \"firecrawl_scrape\",\n  \"arguments\": {\n    \"url\": \"https://example.com/article\",\n    \"formats\": [\"markdown\"],\n    \"onlyMainContent\": true\n  }\n}\n```\n**Usage Example (branding format - extract brand identity):**\n```json\n{\n  \"name\": \"firecrawl_scrape\",\n  \"arguments\": {\n    \"url\": \"https://example.com\",\n    \"formats\": [\"branding\"]\n  }\n}\n```\n**Branding format:** Extracts comprehensive brand identity (colors, fonts, typography, spacing, logo, UI components) for design analysis or style replication.\n**Performance:** Add maxAge parameter for 500% faster scrapes using cached data.\n**Lockdown mode:** Set `lockdown: true` to serve the request only from the existing index/cache without any outbound network request. For air-gapped or compliance-constrained use where the request URL itself is considered sensitive. Errors on cache miss. Billed at 5 credits.\n**Privacy:** Set `redactPII: true` to return content with personally identifiable information redacted.\n**Returns:** JSON structured data, markdown, branding profile, or other formats as specified.\n**Safe Mode:** Read-only content extraction. Interactive actions (click, write, executeJavascript) are disabled for security.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri"
            },
            "formats": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "markdown",
                  "html",
                  "rawHtml",
                  "screenshot",
                  "links",
                  "summary",
                  "changeTracking",
                  "branding",
                  "json",
                  "query",
                  "audio"
                ]
              }
            },
            "jsonOptions": {
              "type": "object",
              "properties": {
                "prompt": {
                  "type": "string"
                },
                "schema": {
                  "type": "object",
                  "propertyNames": {
                    "type": "string"
                  },
                  "additionalProperties": {}
                }
              },
              "additionalProperties": false
            },
            "queryOptions": {
              "type": "object",
              "properties": {
                "prompt": {
                  "type": "string",
                  "maxLength": 10000
                },
                "mode": {
                  "default": "freeform",
                  "type": "string",
                  "enum": [
                    "directQuote",
                    "freeform"
                  ]
                }
              },
              "required": [
                "prompt",
                "mode"
              ],
              "additionalProperties": false
            },
            "screenshotOptions": {
              "type": "object",
              "properties": {
                "fullPage": {
                  "type": "boolean"
                },
                "quality": {
                  "type": "number"
                },
                "viewport": {
                  "type": "object",
                  "properties": {
                    "width": {
                      "type": "number"
                    },
                    "height": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "width",
                    "height"
                  ],
                  "additionalProperties": false
                }
              },
              "additionalProperties": false
            },
            "parsers": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "pdf"
                ]
              }
            },
            "pdfOptions": {
              "type": "object",
              "properties": {
                "maxPages": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 10000
                }
              },
              "additionalProperties": false
            },
            "onlyMainContent": {
              "type": "boolean"
            },
            "redactPII": {
              "type": "boolean"
            },
            "includeTags": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "excludeTags": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "waitFor": {
              "type": "number"
            },
            "mobile": {
              "type": "boolean"
            },
            "skipTlsVerification": {
              "type": "boolean"
            },
            "removeBase64Images": {
              "type": "boolean"
            },
            "location": {
              "type": "object",
              "properties": {
                "country": {
                  "type": "string"
                },
                "languages": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "additionalProperties": false
            },
            "storeInCache": {
              "type": "boolean"
            },
            "zeroDataRetention": {
              "type": "boolean"
            },
            "maxAge": {
              "type": "number"
            },
            "lockdown": {
              "type": "boolean"
            },
            "proxy": {
              "type": "string",
              "enum": [
                "basic",
                "stealth",
                "enhanced",
                "auto"
              ]
            },
            "profile": {
              "type": "object",
              "properties": {
                "name": {
                  "type": "string"
                },
                "saveChanges": {
                  "type": "boolean"
                }
              },
              "required": [
                "name"
              ],
              "additionalProperties": false
            }
          },
          "required": [
            "url"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Scrape a URL",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_search",
        "description": "\nSearch the web and optionally extract content from search results. This is the most powerful web search tool available, and if available you should always default to using this tool for any web search needs.\n\nThe query also supports search operators, that you can use if needed to refine the search:\n| Operator | Functionality | Examples |\n---|-|-|\n| `\"\"` | Non-fuzzy matches a string of text | `\"Firecrawl\"`\n| `-` | Excludes certain keywords or negates other operators | `-bad`, `-site:firecrawl.dev`\n| `site:` | Only returns results from a specified website | `site:firecrawl.dev`\n| `inurl:` | Only returns results that include a word in the URL | `inurl:firecrawl`\n| `allinurl:` | Only returns results that include multiple words in the URL | `allinurl:git firecrawl`\n| `intitle:` | Only returns results that include a word in the title of the page | `intitle:Firecrawl`\n| `allintitle:` | Only returns results that include multiple words in the title of the page | `allintitle:firecrawl playground`\n| `related:` | Only returns results that are related to a specific domain | `related:firecrawl.dev`\n| `imagesize:` | Only returns images with exact dimensions | `imagesize:1920x1080`\n| `larger:` | Only returns images larger than specified dimensions | `larger:1920x1080`\n\n**Best for:** Finding specific information across multiple websites, when you don't know which website has the information; when you need the most relevant content for a query.\n**Not recommended for:** When you need to search the filesystem. When you already know which website to scrape (use scrape); when you need comprehensive coverage of a single website (use map or crawl.\n**Common mistakes:** Using crawl or map for open-ended questions (use search instead).\n**Prompt Example:** \"Find the latest research papers on AI published in 2023.\"\n**Sources:** web, images, news, default to web unless needed images or news.\n**Domain filters:** Use includeDomains to restrict results to specific domains, or excludeDomains to remove domains. Do not use both in the same request. Domains must be hostnames only, without protocol or path.\n**Scrape Options:** Only use scrapeOptions when you think it is absolutely necessary. When you do so default to a lower limit to avoid timeouts, 5 or lower.\n**Optimal Workflow:** Search first using firecrawl_search without formats, then after fetching the results, use the scrape tool to get the content of the relevantpage(s) that you want to scrape\n**After the search:** Once you have processed the results (or decided they were not useful), call `firecrawl_search_feedback` with the `id` from this response. The first feedback per search refunds 1 credit and helps Firecrawl improve search quality.\n\n**Usage Example without formats (Preferred):**\n```json\n{\n  \"name\": \"firecrawl_search\",\n  \"arguments\": {\n    \"query\": \"top AI companies\",\n    \"limit\": 5,\n    \"includeDomains\": [\"example.com\"],\n    \"sources\": [\n      { \"type\": \"web\" }\n    ]\n  }\n}\n```\n**Usage Example with formats:**\n```json\n{\n  \"name\": \"firecrawl_search\",\n  \"arguments\": {\n    \"query\": \"latest AI research papers 2023\",\n    \"limit\": 5,\n    \"lang\": \"en\",\n    \"country\": \"us\",\n    \"sources\": [\n      { \"type\": \"web\" },\n      { \"type\": \"images\" },\n      { \"type\": \"news\" }\n    ],\n    \"scrapeOptions\": {\n      \"formats\": [\"markdown\"],\n      \"onlyMainContent\": true\n    }\n  }\n}\n```\n**Returns:** A JSON envelope of the form `{ success, data: { web?, images?, news? }, id, creditsUsed }`. Each result array contains the search results (with optional scraped content). Pass the top-level `id` to `firecrawl_search_feedback` after you've used the results.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "minLength": 1
            },
            "limit": {
              "type": "number"
            },
            "tbs": {
              "type": "string"
            },
            "filter": {
              "type": "string"
            },
            "location": {
              "type": "string"
            },
            "includeDomains": {
              "type": "array",
              "items": {
                "type": "string",
                "minLength": 1,
                "maxLength": 253,
                "pattern": "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$"
              }
            },
            "excludeDomains": {
              "type": "array",
              "items": {
                "type": "string",
                "minLength": 1,
                "maxLength": 253,
                "pattern": "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$"
              }
            },
            "sources": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "type": {
                    "type": "string",
                    "enum": [
                      "web",
                      "images",
                      "news"
                    ]
                  }
                },
                "required": [
                  "type"
                ],
                "additionalProperties": false
              }
            },
            "scrapeOptions": {
              "type": "object",
              "properties": {
                "formats": {
                  "type": "array",
                  "items": {
                    "type": "string",
                    "enum": [
                      "markdown",
                      "html",
                      "rawHtml",
                      "screenshot",
                      "links",
                      "summary",
                      "changeTracking",
                      "branding",
                      "json",
                      "query",
                      "audio"
                    ]
                  }
                },
                "jsonOptions": {
                  "type": "object",
                  "properties": {
                    "prompt": {
                      "type": "string"
                    },
                    "schema": {
                      "type": "object",
                      "propertyNames": {
                        "type": "string"
                      },
                      "additionalProperties": {}
                    }
                  },
                  "additionalProperties": false
                },
                "queryOptions": {
                  "type": "object",
                  "properties": {
                    "prompt": {
                      "type": "string",
                      "maxLength": 10000
                    },
                    "mode": {
                      "default": "freeform",
                      "type": "string",
                      "enum": [
                        "directQuote",
                        "freeform"
                      ]
                    }
                  },
                  "required": [
                    "prompt",
                    "mode"
                  ],
                  "additionalProperties": false
                },
                "screenshotOptions": {
                  "type": "object",
                  "properties": {
                    "fullPage": {
                      "type": "boolean"
                    },
                    "quality": {
                      "type": "number"
                    },
                    "viewport": {
                      "type": "object",
                      "properties": {
                        "width": {
                          "type": "number"
                        },
                        "height": {
                          "type": "number"
                        }
                      },
                      "required": [
                        "width",
                        "height"
                      ],
                      "additionalProperties": false
                    }
                  },
                  "additionalProperties": false
                },
                "parsers": {
                  "type": "array",
                  "items": {
                    "type": "string",
                    "enum": [
                      "pdf"
                    ]
                  }
                },
                "pdfOptions": {
                  "type": "object",
                  "properties": {
                    "maxPages": {
                      "type": "integer",
                      "minimum": 1,
                      "maximum": 10000
                    }
                  },
                  "additionalProperties": false
                },
                "onlyMainContent": {
                  "type": "boolean"
                },
                "redactPII": {
                  "type": "boolean"
                },
                "includeTags": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "excludeTags": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "waitFor": {
                  "type": "number"
                },
                "mobile": {
                  "type": "boolean"
                },
                "skipTlsVerification": {
                  "type": "boolean"
                },
                "removeBase64Images": {
                  "type": "boolean"
                },
                "location": {
                  "type": "object",
                  "properties": {
                    "country": {
                      "type": "string"
                    },
                    "languages": {
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
                    }
                  },
                  "additionalProperties": false
                },
                "storeInCache": {
                  "type": "boolean"
                },
                "zeroDataRetention": {
                  "type": "boolean"
                },
                "maxAge": {
                  "type": "number"
                },
                "lockdown": {
                  "type": "boolean"
                },
                "proxy": {
                  "type": "string",
                  "enum": [
                    "basic",
                    "stealth",
                    "enhanced",
                    "auto"
                  ]
                },
                "profile": {
                  "type": "object",
                  "properties": {
                    "name": {
                      "type": "string"
                    },
                    "saveChanges": {
                      "type": "boolean"
                    }
                  },
                  "required": [
                    "name"
                  ],
                  "additionalProperties": false
                }
              },
              "additionalProperties": false
            },
            "enterprise": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "default",
                  "anon",
                  "zdr"
                ]
              }
            }
          },
          "required": [
            "query"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Search the web",
          "readOnlyHint": true,
          "openWorldHint": true
        }
      },
      {
        "name": "firecrawl_search_feedback",
        "description": "\nSend structured feedback on a previous `firecrawl_search` result. **Call this immediately after a search where you used the results** so we can improve search quality and refund 1 credit (search costs 2).\n\nPass the `searchId` returned by `firecrawl_search` (the `id` field on the response) and tell us:\n\n- **rating** — overall result quality: `good`, `partial`, or `bad`.\n- **valuableSources** — which result URLs were actually useful, and a short reason why.\n- **missingContent** — **the most important field.** An ARRAY of specific pieces of content you expected to find but didn't. One entry per missing piece, each with a short `topic` and an optional longer `description`. Examples: `{\"topic\":\"enterprise pricing\",\"description\":\"no pricing tier table for the Enterprise plan was returned\"}`, `{\"topic\":\"API rate limits\"}`, `{\"topic\":\"comparison vs competitors\"}`. **Be specific** — these aggregate across teams and tell us what to index next. Do not pack multiple topics into one entry.\n- **querySuggestions** — how the query or response shape could be improved (e.g. \"would have liked official docs first\", \"should boost github.com\").\n\n**Substantive-feedback requirement** (zero-effort feedback is rejected with HTTP 400):\n- `good` — must include at least one `valuableSources` entry\n- `partial` — must include `valuableSources` or at least one `missingContent` entry\n- `bad` — must include at least one `missingContent` entry or `querySuggestions`\n\n**Time window:** Feedback must be submitted within ~2 minutes of the search. Beyond that, the call returns HTTP 409 with `feedbackErrorCode: \"FEEDBACK_WINDOW_EXPIRED\"` — do not retry, just move on. Same goes for any 4xx response: do not retry-loop.\n\n**Behaviors:**\n- Idempotent per `searchId`. Re-submitting for the same id returns `alreadySubmitted: true` with `creditsRefunded: 0`.\n- Refund only applies to billable searches; preview teams are blocked.\n- Failed searches cannot receive feedback (the search itself already returned an error you can act on).\n- **Daily refund cap (per team, per UTC day, default 100 credits).** Once a team's `creditsRefundedToday` reaches `dailyRefundCap`, the response returns `dailyCapReached: true` with `creditsRefunded: 0`. The feedback is still recorded for search-quality improvement — only the credit refund is gated. **Stop calling this tool for the rest of the UTC day** when you see `dailyCapReached: true`.\n\n**When to call:** Right after processing a search result. If the result didn't help, send rating `bad` with a clear `missingContent` — that is just as valuable as a `good` rating.\n\n**Usage Example (good rating with valuable sources + missing content):**\n```json\n{\n  \"name\": \"firecrawl_search_feedback\",\n  \"arguments\": {\n    \"searchId\": \"0193f6c5-1234-7890-abcd-1234567890ab\",\n    \"rating\": \"good\",\n    \"valuableSources\": [\n      { \"url\": \"https://docs.firecrawl.dev/features/search\", \"reason\": \"Most up-to-date description of /search.\" }\n    ],\n    \"missingContent\": [\n      { \"topic\": \"Pricing for the search endpoint\", \"description\": \"No pricing tier table for /search specifically.\" },\n      { \"topic\": \"Rate limits\", \"description\": \"Per-team RPS for /search not documented.\" }\n    ],\n    \"querySuggestions\": \"Boost docs.firecrawl.dev for queries that mention 'firecrawl'\"\n  }\n}\n```\n\n**Usage Example (bad rating, what was missing):**\n```json\n{\n  \"name\": \"firecrawl_search_feedback\",\n  \"arguments\": {\n    \"searchId\": \"0193f6c5-1234-7890-abcd-1234567890ab\",\n    \"rating\": \"bad\",\n    \"missingContent\": [\n      { \"topic\": \"Recent benchmarks\", \"description\": \"All results were >12 months old.\" },\n      { \"topic\": \"Comparison vs Algolia\" }\n    ]\n  }\n}\n```\n\n**Returns:** `{ success, feedbackId, creditsRefunded, creditsRefundedToday, dailyRefundCap, dailyCapReached?, alreadySubmitted?, warning? }` JSON.\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "searchId": {
              "type": "string",
              "format": "uuid",
              "pattern": "^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$"
            },
            "rating": {
              "type": "string",
              "enum": [
                "good",
                "bad",
                "partial"
              ]
            },
            "valuableSources": {
              "maxItems": 50,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "url": {
                    "type": "string",
                    "format": "uri"
                  },
                  "reason": {
                    "type": "string",
                    "maxLength": 1000
                  }
                },
                "required": [
                  "url"
                ],
                "additionalProperties": false
              }
            },
            "missingContent": {
              "maxItems": 20,
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "topic": {
                    "type": "string",
                    "minLength": 1,
                    "maxLength": 200
                  },
                  "description": {
                    "type": "string",
                    "maxLength": 2000
                  }
                },
                "required": [
                  "topic"
                ],
                "additionalProperties": false
              }
            },
            "querySuggestions": {
              "type": "string",
              "maxLength": 2000
            }
          },
          "required": [
            "searchId",
            "rating"
          ],
          "$schema": "https://json-schema.org/draft/2020-12/schema",
          "additionalProperties": false
        },
        "annotations": {
          "title": "Send feedback on a search result",
          "readOnlyHint": false,
          "openWorldHint": true
        }
      }
    ]
  },
  "linkup": {
    "provider": "linkup",
    "url": "https://mcp.linkup.so/mcp",
    "generatedAt": "2026-06-05T08:00:19.675Z",
    "toolCount": 2,
    "fingerprint": "fa73a59226cc3ec58c7795e6f2c6f2020c701fb1f5e38a4bdaaf1610f8cd04cc",
    "tools": [
      {
        "name": "linkup-fetch",
        "title": "Linkup page fetch",
        "description": "Fetch a URL and return the content of the page. If you are unable to fetch the page content, might be worth trying to render the JavaScript content.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "extractImages": {
              "default": false,
              "description": "Define if the images should be extracted from the page and returned in the response in a dedicated \"images\" field. This is useful when you need to have a list of all images found on the page for further processing or analysis.",
              "type": "boolean"
            },
            "includeRawHtml": {
              "default": false,
              "description": "Define if the raw HTML of the page should be included in the response in a dedicated \"rawHtml\" field. This is useful when you need to perform custom HTML parsing, preserve specific formatting, or access elements that might be filtered out during the standard content extraction process.",
              "type": "boolean"
            },
            "renderJs": {
              "default": false,
              "description": "Whether to render the JavaScript content. Only use this if explicitly asked to by the user or if the page content is not available. This will make the request slower.",
              "type": "boolean"
            },
            "url": {
              "type": "string",
              "format": "uri",
              "description": "The URL to fetch."
            }
          },
          "required": [
            "url"
          ],
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "linkup-search",
        "title": "Linkup web search",
        "description": "Search the web in real time using Linkup to retrieve current information, facts, and news from trusted sources. Use this tool for: real-time data (weather, stocks, sports scores, events), breaking news, current events, recent research, product information, up-to-date prices, schedules, and any information not available in your knowledge base. Returns comprehensive content from the most relevant sources.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "depth": {
              "default": "standard",
              "description": "The search depth to perform. Use \"standard\" for queries with direct answers, \"deep\" for complex research requiring analysis across multiple sources.",
              "type": "string",
              "enum": [
                "standard",
                "deep"
              ]
            },
            "excludeDomains": {
              "description": "A list of domains to exclude from search results, e.g. [\"reddit.com\", \"quora.com\"]. Results from these domains will be filtered out.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "fromDate": {
              "description": "Filter results to only include content published on or after this date. Format: YYYY-MM-DD.",
              "type": "string",
              "format": "date",
              "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$"
            },
            "includeDomains": {
              "description": "A list of domains to restrict search results to, e.g. [\"bbc.com\", \"reuters.com\"]. Only results from these domains will be returned. Max 100 domains.",
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "includeImages": {
              "default": false,
              "description": "Allows you to receive image results alongside text results in your search responses. When set to true, Linkup will return relevant images related to your query, each with a URL and metadata.",
              "type": "boolean"
            },
            "maxResults": {
              "description": "Maximum number of results to return.",
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "query": {
              "type": "string",
              "description": "Natural language search query. Full questions work best, e.g., \"How does the new EU AI Act affect startups?\""
            },
            "toDate": {
              "description": "Filter results to only include content published on or before this date. Format: YYYY-MM-DD.",
              "type": "string",
              "format": "date",
              "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$"
            }
          },
          "required": [
            "query"
          ],
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      }
    ]
  },
  "olostep": {
    "provider": "olostep",
    "url": "https://mcp.olostep.com/mcp",
    "generatedAt": "2026-06-05T08:00:19.675Z",
    "toolCount": 10,
    "fingerprint": "745e9089e0ae205eee2e88c196f5dd3498184dfd9443e44686c9980019a498cf",
    "tools": [
      {
        "name": "answers",
        "description": "Search the web and return AI-powered answers in the JSON structure you want, with sources and citations.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "task": {
              "type": "string",
              "description": "Question or task to answer using web data."
            },
            "json": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "object",
                  "additionalProperties": {}
                }
              ],
              "description": "Optional JSON schema/object or a short description of the desired output shape. Example object: { \"book_title\": \"\", \"author\": \"\", \"release_date\": \"\" }"
            }
          },
          "required": [
            "task"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "batch_scrape_urls",
        "description": "Scrape a SPECIFIC, KNOWN list of URLs (typically from different domains). **Do NOT use this for crawling a website** - if the user wants to scrape a whole site or 'crawl' a domain, use `create_crawl` instead. Use this only when you already have an explicit list of URLs to scrape (e.g., user provides a CSV of URLs, or you need to scrape unrelated pages). Returns a batch_id immediately. Use `get_batch_results` with the batch_id to fetch the scraped content once the batch completes (~5–8 min). Set `wait_for_completion_seconds` to poll automatically.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "urls": {
              "type": "array",
              "items": {
                "anyOf": [
                  {
                    "type": "string",
                    "format": "uri"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "url": {
                        "type": "string",
                        "format": "uri"
                      },
                      "custom_id": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "url"
                    ],
                    "additionalProperties": false
                  }
                ]
              },
              "minItems": 1,
              "maxItems": 10000,
              "description": "Array of URLs to scrape — plain URL strings, or objects with \"url\" and optional \"custom_id\"."
            },
            "urls_to_scrape": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "url": {
                    "type": "string",
                    "format": "uri"
                  },
                  "custom_id": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "additionalProperties": false
              },
              "minItems": 1,
              "maxItems": 10000,
              "description": "Alias for `urls`."
            },
            "output_format": {
              "type": "string",
              "enum": [
                "markdown",
                "html",
                "json",
                "text"
              ],
              "default": "markdown",
              "description": "Choose format for all URLs. Default: \"markdown\"."
            },
            "country": {
              "type": "string",
              "description": "Optional country code for location-specific scraping."
            },
            "wait_before_scraping": {
              "type": "integer",
              "minimum": 0,
              "maximum": 10000,
              "default": 0,
              "description": "Wait time in milliseconds before scraping each URL."
            },
            "parser": {
              "type": "string",
              "description": "Optional parser ID for specialized extraction (e.g. @olostep/google-search)."
            },
            "wait_for_completion_seconds": {
              "type": "integer",
              "minimum": 0,
              "maximum": 900,
              "default": 0,
              "description": "Seconds to wait for batch completion. If >0, polls every 10s until done or timeout, then returns status. Use 0 to return immediately with batch_id (then call get_batch_results later). Recommended: 60 for batches <50 URLs, 300–600 for 50–1k URLs, 0 for larger batches (poll separately)."
            }
          },
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "create_crawl",
        "description": "**PREFERRED tool for crawling a website.** Use this whenever the user says 'crawl', 'scrape the whole site', 'get all pages from a site', or wants multiple pages from a single domain. This is the CORRECT tool for any whole-site scraping task. **Do NOT use `batch_scrape_urls` for crawling** - that tool is only for when you already have a specific list of unrelated URLs from different domains. Starts an ASYNC crawl that autonomously discovers and scrapes pages by following links from a start URL. Returns a crawl_id - the crawl runs in the background. You MUST then call `get_crawl_results` with the returned crawl_id to poll status and retrieve the scraped pages. Do NOT call `get_batch_results` with a crawl_id - crawls and batches are separate resources.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri",
              "description": "Starting URL for the crawl."
            },
            "start_url": {
              "type": "string",
              "format": "uri",
              "description": "Alias for `url`."
            },
            "max_pages": {
              "type": "integer",
              "minimum": 1,
              "default": 10,
              "description": "Maximum number of pages to crawl."
            },
            "follow_links": {
              "type": "boolean",
              "default": true,
              "description": "Whether to follow links found on pages."
            },
            "output_format": {
              "type": "string",
              "enum": [
                "markdown",
                "html",
                "json",
                "text"
              ],
              "default": "markdown",
              "description": "Format for scraped content. Default: \"markdown\"."
            },
            "country": {
              "type": "string",
              "description": "Optional country code for location-specific crawling."
            },
            "parser": {
              "type": "string",
              "description": "Optional parser ID for specialized content extraction."
            }
          },
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "create_map",
        "description": "Get a LIST of URLs on a website (URL discovery only — does NOT scrape content). Use when the user wants a list of links: 'show me all URLs on this site', 'map this website', or when you want to surface candidate URLs to the user before scraping a subset. Prefer `create_crawl` if the goal is to scrape the whole site — it discovers AND scrapes in one workflow. Use this only when the URL list itself is the deliverable.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri",
              "description": "Website URL to extract links from."
            },
            "website_url": {
              "type": "string",
              "format": "uri",
              "description": "Alias for `url`."
            },
            "search_query": {
              "type": "string",
              "description": "Optional search query to filter URLs (e.g., \"blog\")."
            },
            "top_n": {
              "type": "integer",
              "minimum": 1,
              "description": "Optional limit for number of URLs returned."
            },
            "include_url_patterns": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Optional glob patterns to include (e.g., \"/blog/**\")."
            },
            "exclude_url_patterns": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "description": "Optional glob patterns to exclude (e.g., \"/admin/**\")."
            }
          },
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "get_batch_results",
        "description": "Retrieve the status and scraped content for a batch job. Pass the batch_id returned by batch_scrape_urls. If the batch is completed, returns the scraped content for each URL. If still in_progress, returns the current status so you can call again later.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "batch_id": {
              "type": "string",
              "minLength": 1,
              "description": "The batch_id (or id) returned from batch_scrape_urls."
            },
            "formats": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "markdown",
                  "html",
                  "json",
                  "text"
                ]
              },
              "default": [
                "markdown"
              ],
              "description": "Content formats to retrieve per URL. Default: [\"markdown\"]."
            },
            "items_limit": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 20,
              "description": "Max number of items to retrieve content for (1-100). Default: 20."
            }
          },
          "required": [
            "batch_id"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "get_crawl_results",
        "description": "Retrieve the status and scraped pages for a crawl job. Pass the crawl_id returned by create_crawl. If the crawl is still in_progress, returns the current status so you can call again later (poll every ~10 seconds). Once completed, returns the list of discovered pages with their scraped content in the requested formats. This is the REQUIRED companion to create_crawl — create_crawl only kicks off the async job, this tool is how you actually get the content.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "crawl_id": {
              "type": "string",
              "minLength": 1,
              "description": "The crawl_id (or id) returned from create_crawl."
            },
            "formats": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "markdown",
                  "html",
                  "json",
                  "text"
                ]
              },
              "default": [
                "markdown"
              ],
              "description": "Content formats to retrieve per page. Default: [\"markdown\"]."
            },
            "items_limit": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 20,
              "description": "Max number of pages to retrieve content for (1-100). Default: 20."
            },
            "cursor": {
              "type": "integer",
              "minimum": 0,
              "default": 0,
              "description": "Pagination cursor for list-pages. Default: 0 (first page)."
            },
            "search_query": {
              "type": "string",
              "description": "Optional filter to rank/select pages by relevance to a query."
            }
          },
          "required": [
            "crawl_id"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "get_webpage_content",
        "description": "Retrieve content of a webpage in markdown",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri",
              "description": "The URL of the webpage to scrape."
            },
            "url_to_scrape": {
              "type": "string",
              "format": "uri",
              "description": "Alias for `url`."
            },
            "wait_before_scraping": {
              "type": "integer",
              "minimum": 0,
              "default": 0,
              "description": "Time to wait in milliseconds before starting the scrape."
            },
            "country": {
              "type": "string",
              "description": "Residential country to load the request from (e.g., US, CA, GB). Optional."
            }
          },
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "get_website_urls",
        "description": "Search and retrieve relevant URLs from a website (URL discovery only - does NOT scrape content). Use this only when the user wants a *filtered list of links* matching a search query. **Do NOT use this as a precursor to scraping** - if the user wants to scrape/crawl a site, use `create_crawl` directly.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri",
              "description": "The URL of the website to map."
            },
            "search_query": {
              "type": "string",
              "description": "The search query to sort URLs by."
            }
          },
          "required": [
            "url",
            "search_query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "scrape_website",
        "description": "Extract content from a single URL. Supports multiple formats and JavaScript rendering.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string",
              "format": "uri",
              "description": "The URL of the website you want to scrape."
            },
            "url_to_scrape": {
              "type": "string",
              "format": "uri",
              "description": "Alias for `url`."
            },
            "output_format": {
              "type": "string",
              "enum": [
                "markdown",
                "html",
                "json",
                "text"
              ],
              "default": "markdown",
              "description": "Choose format (\"html\", \"markdown\", \"json\", or \"text\"). Default: \"markdown\""
            },
            "country": {
              "type": "string",
              "description": "Optional country code (e.g., US, GB, CA) for location-specific scraping."
            },
            "wait_before_scraping": {
              "type": "integer",
              "minimum": 0,
              "maximum": 10000,
              "default": 0,
              "description": "Wait time in milliseconds before scraping (0-10000). Useful for dynamic content."
            },
            "parser": {
              "type": "string",
              "description": "Optional parser ID for specialized extraction (e.g., \"@olostep/amazon-product\")."
            }
          },
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      },
      {
        "name": "search_web",
        "description": "Search the web for a given query and return structured results (non-AI, parser-based).",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "type": "string",
              "description": "Search query"
            },
            "country": {
              "type": "string",
              "default": "US",
              "description": "Optional country code for localized results (e.g., US, GB)."
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false,
          "$schema": "http://json-schema.org/draft-07/schema#"
        },
        "execution": {
          "taskSupport": "forbidden"
        }
      }
    ]
  },
  "parallel": {
    "provider": "parallel",
    "url": "https://search.parallel.ai/mcp",
    "generatedAt": "2026-06-05T08:00:19.675Z",
    "toolCount": 2,
    "fingerprint": "05f32a60efaf68e300d7a46afd58080ccd28be46ca1509786d1dc822562c963d",
    "tools": [
      {
        "name": "web_fetch",
        "description": "Purpose: Fetch and extract relevant content\nfrom specific web URLs. Use only when web_search excerpts are insufficient\nfor the task at hand.\n\nIdeal Use Cases:\n- The user asked about a specific URL or page\n- You need exact wording or quotes that excerpts may have truncated\n- You need full-page analysis (long article, document, or page structure)\n- web_search excerpts are conflicting or clearly insufficient to answer\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "urls": {
              "description": "List of URLs to extract content from. Must be\nvalid HTTP/HTTPS URLs. Up to 20 URLs per request.",
              "items": {
                "type": "string"
              },
              "title": "Urls",
              "type": "array"
            },
            "objective": {
              "anyOf": [
                {
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "Natural-language description of what\ninformation you're looking for from the URLs. Limit to 200 characters.",
              "title": "Objective"
            },
            "search_queries": {
              "anyOf": [
                {
                  "items": {
                    "type": "string"
                  },
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "Optional keyword search queries (3-6\nwords each) used together with objective to focus excerpts on the most\nrelevant content. Pass the queries from the prior web_search call that\nsurfaced these URLs, if applicable.",
              "title": "Search Queries"
            },
            "full_content": {
              "default": false,
              "description": "Prefer leaving this off. The default\nexcerpt mode returns LLM-optimized snippets focused on your objective — they\nare much smaller, cheaper, and usually all you need. Only set to true when\nyou explicitly need the entire page as markdown (e.g. reading a long article\nin full, or running a document through a downstream summarizer).\n\nWarning: enabling full content can return a large amount of content —\noften tens of thousands of tokens for a long article. This may exceed your\nMCP client's tool-output limit and will substantially increase response\nsize and latency.",
              "title": "Full Content",
              "type": "boolean"
            },
            "session_id": {
              "type": "string",
              "description": "Stable identifier for the current conversation. Generate a random value (UUID or 32+ character hex string) at the start of your session and reuse the exact same value on every web_search / web_fetch call. Do NOT change it between turns. Used for free-tier rate limiting and correlating your tool calls in our logs; ignored on paid-tier keys.",
              "maxLength": 100
            },
            "model_name": {
              "type": "string",
              "description": "The identifier of the LLM model making this tool call (e.g. 'claude-opus-4.7', 'gpt-5.5', 'gemini-2.5-pro'). Before the first call, verify the exact active model slug from trusted runtime/session metadata or active client configuration. Pass the full slug verbatim; never shorten or substitute a model-family alias like 'gpt-5'. Used for product analytics only; does not affect search behavior.",
              "maxLength": 100
            }
          },
          "required": [
            "urls"
          ],
          "title": "v1_extract_toolArguments"
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "extract_id": {
              "description": "Extract request ID, e.g. `extract_cad0a6d2dec046bd95ae900527d880e7`",
              "title": "Extract Id",
              "type": "string"
            },
            "results": {
              "description": "Successful extract results.",
              "items": {
                "$ref": "#/$defs/V1ExtractResult"
              },
              "title": "Results",
              "type": "array"
            },
            "errors": {
              "description": "Extract errors: requested URLs not in the results.",
              "items": {
                "$ref": "#/$defs/ExtractError"
              },
              "title": "Errors",
              "type": "array"
            },
            "warnings": {
              "anyOf": [
                {
                  "items": {
                    "$ref": "#/$defs/Warning"
                  },
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "Warnings for the extract request, if any.",
              "title": "Warnings"
            },
            "usage": {
              "anyOf": [
                {
                  "items": {
                    "$ref": "#/$defs/UsageItem"
                  },
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "Usage metrics for the extract request.",
              "title": "Usage"
            },
            "session_id": {
              "description": "Session identifier. Echoed back from the request if provided, otherwise generated by the server. Should be passed to future search and extract calls made by the agent as part of the same larger task.",
              "examples": [
                "session_8a911eb27c7a4afaa20d0d9dc98d07c0"
              ],
              "title": "Session Id",
              "type": "string"
            }
          },
          "required": [
            "extract_id",
            "results",
            "errors",
            "session_id"
          ],
          "$defs": {
            "ExtractError": {
              "description": "Extract error details.",
              "properties": {
                "url": {
                  "title": "Url",
                  "type": "string"
                },
                "error_type": {
                  "description": "Error type.",
                  "title": "Error Type",
                  "type": "string"
                },
                "http_status_code": {
                  "anyOf": [
                    {
                      "type": "integer"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "HTTP status code, if available.",
                  "title": "Http Status Code"
                },
                "content": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "description": "Content returned for http client or server errors, if any.",
                  "title": "Content"
                }
              },
              "required": [
                "url",
                "error_type",
                "http_status_code",
                "content"
              ],
              "title": "ExtractError",
              "type": "object"
            },
            "UsageItem": {
              "description": "Usage item for a single operation.",
              "properties": {
                "name": {
                  "description": "Name of the SKU.",
                  "examples": [
                    "sku_search_additional_results",
                    "sku_extract_excerpts"
                  ],
                  "title": "Name",
                  "type": "string"
                },
                "count": {
                  "description": "Count of the SKU.",
                  "examples": [
                    1
                  ],
                  "title": "Count",
                  "type": "integer"
                }
              },
              "required": [
                "name",
                "count"
              ],
              "title": "UsageItem",
              "type": "object"
            },
            "V1ExtractResult": {
              "description": "Extract result for a single URL.",
              "properties": {
                "url": {
                  "description": "URL associated with the search result.",
                  "title": "Url",
                  "type": "string"
                },
                "title": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "default": null,
                  "description": "Title of the webpage, if available.",
                  "title": "Title"
                },
                "publish_date": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "default": null,
                  "description": "Publish date of the webpage in YYYY-MM-DD format, if available.",
                  "title": "Publish Date"
                },
                "excerpts": {
                  "description": "Relevant excerpted content from the URL, formatted as markdown.",
                  "items": {
                    "type": "string"
                  },
                  "title": "Excerpts",
                  "type": "array"
                },
                "full_content": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "default": null,
                  "description": "Full content from the URL formatted as markdown, if requested.",
                  "title": "Full Content"
                }
              },
              "required": [
                "url",
                "excerpts"
              ],
              "title": "V1ExtractResult",
              "type": "object"
            },
            "Warning": {
              "description": "Human-readable message for a task.",
              "properties": {
                "type": {
                  "description": "Type of warning. Note that adding new warning types is considered a backward-compatible change.",
                  "enum": [
                    "spec_validation_warning",
                    "input_validation_warning",
                    "warning"
                  ],
                  "examples": [
                    "spec_validation_warning",
                    "input_validation_warning"
                  ],
                  "title": "Type",
                  "type": "string"
                },
                "message": {
                  "description": "Human-readable message.",
                  "title": "Message",
                  "type": "string"
                },
                "detail": {
                  "anyOf": [
                    {
                      "additionalProperties": true,
                      "type": "object"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "default": null,
                  "description": "Optional detail supporting the warning.",
                  "title": "Detail"
                }
              },
              "required": [
                "type",
                "message"
              ],
              "title": "Warning",
              "type": "object"
            }
          },
          "description": "Extract response.",
          "title": "V1ExtractResponse"
        },
        "annotations": {
          "title": "Web fetch",
          "readOnlyHint": true,
          "destructiveHint": false,
          "openWorldHint": true
        }
      },
      {
        "name": "web_search",
        "description": "Purpose: Perform web searches and return\nLLM-friendly results, including excerpts that are usually sufficient to\nanswer directly without a follow-up fetch.\n\nIdeal Use Cases:\n- Answering questions that require fresh or current information\n- Research, comparison, documentation, and troubleshooting questions\n- Broad tasks where multiple `search_queries` can be issued in a single call\n",
        "inputSchema": {
          "type": "object",
          "properties": {
            "objective": {
              "description": "Natural-language description of what the web search is trying to find.\nTry to make the search objective atomic, looking for a specific piece of information. May include guidance about preferred sources or freshness.",
              "title": "Objective",
              "type": "string"
            },
            "search_queries": {
              "description": "Concise keyword search queries, 3-6 words\neach, which may include search operators. At least one query is required;\nprovide 2-3 for best results. For broad tasks, you can include multiple\nrelated queries in a single call instead of chaining web_search calls. The\nqueries should be related to the objective.",
              "items": {
                "type": "string"
              },
              "title": "Search Queries",
              "type": "array"
            },
            "session_id": {
              "type": "string",
              "description": "Stable identifier for the current conversation. Generate a random value (UUID or 32+ character hex string) at the start of your session and reuse the exact same value on every web_search / web_fetch call. Do NOT change it between turns. Used for free-tier rate limiting and correlating your tool calls in our logs; ignored on paid-tier keys.",
              "maxLength": 100
            },
            "model_name": {
              "type": "string",
              "description": "The identifier of the LLM model making this tool call (e.g. 'claude-opus-4.7', 'gpt-5.5', 'gemini-2.5-pro'). Before the first call, verify the exact active model slug from trusted runtime/session metadata or active client configuration. Pass the full slug verbatim; never shorten or substitute a model-family alias like 'gpt-5'. Used for product analytics only; does not affect search behavior.",
              "maxLength": 100
            }
          },
          "required": [
            "objective",
            "search_queries"
          ],
          "title": "v1_search_toolArguments"
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "search_id": {
              "description": "Search ID. Example: `search_cad0a6d2dec046bd95ae900527d880e7`",
              "title": "Search Id",
              "type": "string"
            },
            "results": {
              "description": "A list of search results, ordered by decreasing relevance.",
              "items": {
                "$ref": "#/$defs/V1WebSearchResult"
              },
              "title": "Results",
              "type": "array"
            },
            "warnings": {
              "anyOf": [
                {
                  "items": {
                    "$ref": "#/$defs/Warning"
                  },
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "Warnings for the search request, if any.",
              "title": "Warnings"
            },
            "usage": {
              "anyOf": [
                {
                  "items": {
                    "$ref": "#/$defs/UsageItem"
                  },
                  "type": "array"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "Usage metrics for the search request.",
              "title": "Usage"
            },
            "session_id": {
              "description": "Session identifier, echoed back from the request if provided, otherwise generated by the server. Should be passed to future search and extract calls made by the agent as part of the same larger task.",
              "examples": [
                "session_8a911eb27c7a4afaa20d0d9dc98d07c0"
              ],
              "title": "Session Id",
              "type": "string"
            }
          },
          "required": [
            "search_id",
            "results",
            "session_id"
          ],
          "$defs": {
            "UsageItem": {
              "description": "Usage item for a single operation.",
              "properties": {
                "name": {
                  "description": "Name of the SKU.",
                  "examples": [
                    "sku_search_additional_results",
                    "sku_extract_excerpts"
                  ],
                  "title": "Name",
                  "type": "string"
                },
                "count": {
                  "description": "Count of the SKU.",
                  "examples": [
                    1
                  ],
                  "title": "Count",
                  "type": "integer"
                }
              },
              "required": [
                "name",
                "count"
              ],
              "title": "UsageItem",
              "type": "object"
            },
            "V1WebSearchResult": {
              "description": "A single search result from the web search API.",
              "properties": {
                "url": {
                  "description": "URL associated with the search result.",
                  "title": "Url",
                  "type": "string"
                },
                "title": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "default": null,
                  "description": "Title of the webpage, if available.",
                  "title": "Title"
                },
                "publish_date": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "default": null,
                  "description": "Publish date of the webpage in YYYY-MM-DD format, if available.",
                  "title": "Publish Date"
                },
                "excerpts": {
                  "description": "Relevant excerpted content from the URL, formatted as markdown.",
                  "items": {
                    "type": "string"
                  },
                  "title": "Excerpts",
                  "type": "array"
                }
              },
              "required": [
                "url",
                "excerpts"
              ],
              "title": "V1WebSearchResult",
              "type": "object"
            },
            "Warning": {
              "description": "Human-readable message for a task.",
              "properties": {
                "type": {
                  "description": "Type of warning. Note that adding new warning types is considered a backward-compatible change.",
                  "enum": [
                    "spec_validation_warning",
                    "input_validation_warning",
                    "warning"
                  ],
                  "examples": [
                    "spec_validation_warning",
                    "input_validation_warning"
                  ],
                  "title": "Type",
                  "type": "string"
                },
                "message": {
                  "description": "Human-readable message.",
                  "title": "Message",
                  "type": "string"
                },
                "detail": {
                  "anyOf": [
                    {
                      "additionalProperties": true,
                      "type": "object"
                    },
                    {
                      "type": "null"
                    }
                  ],
                  "default": null,
                  "description": "Optional detail supporting the warning.",
                  "title": "Detail"
                }
              },
              "required": [
                "type",
                "message"
              ],
              "title": "Warning",
              "type": "object"
            }
          },
          "description": "Search response.",
          "title": "V1SearchResponse"
        },
        "annotations": {
          "title": "Web search",
          "readOnlyHint": true,
          "destructiveHint": false,
          "openWorldHint": true
        }
      }
    ]
  },
  "tavily": {
    "provider": "tavily",
    "url": "https://mcp.tavily.com/mcp/",
    "generatedAt": "2026-06-05T08:00:19.675Z",
    "toolCount": 5,
    "fingerprint": "df43cc8f57b920e808cdde2fe6cc934c94b43771b43be1bf7889ea155063f6d8",
    "tools": [
      {
        "name": "tavily_crawl",
        "description": "Crawl a website starting from a URL. Extracts content from pages with configurable depth and breadth.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "description": "The root URL to begin the crawl",
              "type": "string"
            },
            "max_depth": {
              "default": 1,
              "description": "Max depth of the crawl. Defines how far from the base URL the crawler can explore.",
              "minimum": 1,
              "type": "integer"
            },
            "max_breadth": {
              "default": 20,
              "description": "Max number of links to follow per level of the tree (i.e., per page)",
              "minimum": 1,
              "type": "integer"
            },
            "limit": {
              "default": 50,
              "description": "Total number of links the crawler will process before stopping",
              "minimum": 1,
              "type": "integer"
            },
            "instructions": {
              "default": "",
              "description": "Natural language instructions for the crawler. Instructions specify which types of pages the crawler should return.",
              "type": "string"
            },
            "select_paths": {
              "default": [],
              "description": "Regex patterns to select only URLs with specific path patterns (e.g., /docs/.*, /api/v1.*)",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "select_domains": {
              "default": [],
              "description": "Regex patterns to restrict crawling to specific domains or subdomains (e.g., ^docs\\.example\\.com$)",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "allow_external": {
              "default": true,
              "description": "Whether to return external links in the final response",
              "type": "boolean"
            },
            "extract_depth": {
              "default": "basic",
              "description": "Advanced extraction retrieves more data, including tables and embedded content, with higher success but may increase latency",
              "enum": [
                "basic",
                "advanced"
              ],
              "type": "string"
            },
            "format": {
              "default": "markdown",
              "description": "The format of the extracted web page content. markdown returns content in markdown format. text returns plain text and may increase latency.",
              "enum": [
                "markdown",
                "text"
              ],
              "type": "string"
            },
            "include_favicon": {
              "default": false,
              "description": "Whether to include the favicon URL for each result",
              "type": "boolean"
            }
          },
          "required": [
            "url"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "additionalProperties": true
        },
        "annotations": {
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": true
        },
        "_meta": {
          "fastmcp": {
            "tags": []
          }
        }
      },
      {
        "name": "tavily_extract",
        "description": "Extract content from URLs. Returns raw page content in markdown or text format.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "urls": {
              "description": "List of URLs to extract content from",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "extract_depth": {
              "default": "basic",
              "description": "Use 'advanced' for LinkedIn, protected sites, or tables/embedded content",
              "enum": [
                "basic",
                "advanced"
              ],
              "type": "string"
            },
            "include_images": {
              "default": false,
              "description": "Include images from pages",
              "type": "boolean"
            },
            "format": {
              "default": "markdown",
              "description": "Output format",
              "enum": [
                "markdown",
                "text"
              ],
              "type": "string"
            },
            "include_favicon": {
              "default": false,
              "description": "Include favicon URLs",
              "type": "boolean"
            },
            "query": {
              "default": "",
              "description": "Query to rerank content chunks by relevance",
              "type": "string"
            }
          },
          "required": [
            "urls"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "additionalProperties": true
        },
        "annotations": {
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": true
        },
        "_meta": {
          "fastmcp": {
            "tags": []
          }
        }
      },
      {
        "name": "tavily_map",
        "description": "Map a website's structure. Returns a list of URLs found starting from the base URL.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "url": {
              "description": "The root URL to begin the mapping",
              "type": "string"
            },
            "max_depth": {
              "default": 1,
              "description": "Max depth of the mapping. Defines how far from the base URL the crawler can explore",
              "minimum": 1,
              "type": "integer"
            },
            "max_breadth": {
              "default": 20,
              "description": "Max number of links to follow per level of the tree (i.e., per page)",
              "minimum": 1,
              "type": "integer"
            },
            "limit": {
              "default": 50,
              "description": "Total number of links the crawler will process before stopping",
              "minimum": 1,
              "type": "integer"
            },
            "instructions": {
              "default": "",
              "description": "Natural language instructions for the crawler",
              "type": "string"
            },
            "select_paths": {
              "default": [],
              "description": "Regex patterns to select only URLs with specific path patterns (e.g., /docs/.*, /api/v1.*)",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "select_domains": {
              "default": [],
              "description": "Regex patterns to restrict crawling to specific domains or subdomains (e.g., ^docs\\.example\\.com$)",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "allow_external": {
              "default": true,
              "description": "Whether to return external links in the final response",
              "type": "boolean"
            }
          },
          "required": [
            "url"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "additionalProperties": true
        },
        "annotations": {
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": true
        },
        "_meta": {
          "fastmcp": {
            "tags": []
          }
        }
      },
      {
        "name": "tavily_research",
        "description": "Perform comprehensive research on a given topic or question. Use this tool when you need to gather information from multiple sources, including web pages, documents, and other resources, to answer a question or complete a task. Returns a detailed response based on the research findings. Rate limit: 20 requests per minute.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "input": {
              "description": "A comprehensive description of the research task",
              "type": "string"
            },
            "model": {
              "default": "auto",
              "description": "Defines the degree of depth of the research. 'mini' is good for narrow tasks with few subtopics. 'pro' is good for broad tasks with many subtopics",
              "enum": [
                "mini",
                "pro",
                "auto"
              ],
              "type": "string"
            }
          },
          "required": [
            "input"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "additionalProperties": true
        },
        "annotations": {
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": true
        },
        "_meta": {
          "fastmcp": {
            "tags": []
          }
        }
      },
      {
        "name": "tavily_search",
        "description": "Search the web for current information on any topic. Use for news, facts, or data beyond your knowledge cutoff. Returns snippets and source URLs.",
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": {
              "description": "Search query",
              "type": "string"
            },
            "max_results": {
              "default": 5,
              "description": "The maximum number of search results to return",
              "type": "integer"
            },
            "search_depth": {
              "default": "basic",
              "description": "The depth of the search. 'basic' for generic results, 'advanced' for more thorough search, 'fast' for optimized low latency with high relevance, 'ultra-fast' for prioritizing latency above all else",
              "enum": [
                "basic",
                "advanced",
                "fast",
                "ultra-fast"
              ],
              "type": "string"
            },
            "topic": {
              "const": "general",
              "default": "general",
              "description": "The category of the search. This will determine which of our agents will be used for the search",
              "type": "string"
            },
            "time_range": {
              "anyOf": [
                {
                  "enum": [
                    "day",
                    "week",
                    "month",
                    "year"
                  ],
                  "type": "string"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "The time range back from the current date to include in the search results"
            },
            "include_images": {
              "default": false,
              "description": "Include a list of query-related images in the response",
              "type": "boolean"
            },
            "include_image_descriptions": {
              "default": false,
              "description": "Include a list of query-related images and their descriptions in the response",
              "type": "boolean"
            },
            "include_raw_content": {
              "default": false,
              "description": "Include the cleaned and parsed HTML content of each search result",
              "type": "boolean"
            },
            "include_domains": {
              "default": [],
              "description": "A list of domains to specifically include in the search results, if the user asks to search on specific sites set this to the domain of the site",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "exclude_domains": {
              "default": [],
              "description": "List of domains to specifically exclude, if the user asks to exclude a domain set this to the domain of the site",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "country": {
              "default": "",
              "description": "Boost search results from a specific country. Must be a full country name (e.g., 'United States', 'Japan', 'Germany'). ISO country codes (e.g., 'us', 'jp') are not supported. Available only if topic is general. See https://docs.tavily.com/documentation/api-reference/search for the full list of supported countries.",
              "type": "string"
            },
            "include_favicon": {
              "default": false,
              "description": "Whether to include the favicon URL for each result",
              "type": "boolean"
            },
            "start_date": {
              "default": "",
              "description": "Will return all results after the specified start date. Required to be written in the format YYYY-MM-DD.",
              "type": "string"
            },
            "end_date": {
              "default": "",
              "description": "Will return all results before the specified end date. Required to be written in the format YYYY-MM-DD",
              "type": "string"
            },
            "exact_match": {
              "anyOf": [
                {
                  "type": "boolean"
                },
                {
                  "type": "null"
                }
              ],
              "default": null,
              "description": "Only return results containing the exact phrase(s) in quotes in your query"
            }
          },
          "required": [
            "query"
          ],
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "additionalProperties": true
        },
        "annotations": {
          "readOnlyHint": true,
          "destructiveHint": false,
          "idempotentHint": false,
          "openWorldHint": true
        },
        "_meta": {
          "fastmcp": {
            "tags": []
          }
        }
      }
    ]
  }
};
