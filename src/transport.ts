import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import {
  StdioClientTransport,
  getDefaultEnvironment,
} from "@modelcontextprotocol/sdk/client/stdio.js";
import type { Transport } from "@modelcontextprotocol/sdk/shared/transport.js";
import { AuthInjector } from "./auth-injector.js";
import type { ProviderConfig } from "./types.js";

export function isStdioProvider(config: ProviderConfig): boolean {
  return config.transport === "stdio";
}

/**
 * Build a fresh upstream transport for a provider + key.
 *
 * HTTP providers receive the key via the configured auth pattern.
 * Stdio providers are spawned as a child process with the key injected into
 * the configured environment variable.
 */
export function createClientTransport(
  config: ProviderConfig,
  key: string,
  authInjector?: AuthInjector,
): Transport {
  if (isStdioProvider(config)) {
    if (!config.command) {
      throw new Error("command is required for stdio providers");
    }
    const env: Record<string, string> = {
      ...getDefaultEnvironment(),
      ...(config.env ?? {}),
    };
    if (config.keyEnvVar) {
      env[config.keyEnvVar] = key;
    }
    return new StdioClientTransport({
      command: config.command,
      args: config.args ?? [],
      env,
    });
  }

  if (!config.url) {
    throw new Error("url is required for http providers");
  }
  const injector = authInjector ?? new AuthInjector(config);
  const { url, headers } = injector.inject(key, config.url);
  return new StreamableHTTPClientTransport(new URL(url), {
    requestInit: { headers },
  });
}

/** Safe, key-free description of a provider's transport for registry/config output. */
export function describeProviderTransport(config: ProviderConfig): string {
  if (isStdioProvider(config)) {
    const args = config.args ?? [];
    return ["stdio:", config.command ?? "", ...args]
      .filter(Boolean)
      .join(" ");
  }
  if (!config.url) return "http:";
  const parsed = new URL(config.url);
  for (const param of [...parsed.searchParams.keys()]) {
    if (/key|token|secret|auth/i.test(param)) {
      parsed.searchParams.set(param, "<redacted>");
    }
  }
  return parsed.toString();
}
