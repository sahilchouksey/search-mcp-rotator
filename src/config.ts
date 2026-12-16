import { readFile } from 'fs/promises'
import { z } from 'zod'
import type { Config, ProviderConfig, AuthPattern, RotationStrategy, LogLevel } from './types.js'

const AuthPatternSchema = z.enum(['bearer', 'queryparam', 'customheader'])
const RotationStrategySchema = z.enum(['round-robin', 'priority', 'random'])
const LogLevelSchema = z.enum(['debug', 'info', 'warn', 'error'])

// JSON object keys are always strings — coerce them to numbers at runtime
const CooldownOverridesSchema = z.record(z.string(), z.number()).transform(
  (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [Number(k), v]))
) as z.ZodType<Record<number, number>>

const ExhaustionPatternSchema = z.object({
  httpStatusCodes: z.array(z.number()).default([]),
  jsonRpcErrorCodes: z.array(z.number()).default([]),
  messagePatterns: z.array(z.string()).default([]),
  cooldownOverrides: CooldownOverridesSchema.default({}),
  hasRetryAfterHeader: z.boolean().default(false)
})

const ProviderConfigSchema = z.object({
  enabled: z.boolean().default(true),
  transport: z.enum(['http', 'stdio']).default('http'),
  url: z.string().url().optional(),
  authPattern: AuthPatternSchema.optional(),
  
  // Auth pattern specific fields
  headerName: z.string().optional(),      // For 'customheader'
  queryParamName: z.string().optional(),  // For 'queryparam'

  // Stdio transport fields
  command: z.string().optional(),
  args: z.array(z.string()).default([]),
  env: z.record(z.string(), z.string()).default({}),
  keyEnvVar: z.string().optional(),
  
  keys: z.array(z.string()).min(1),
  strategy: RotationStrategySchema.default('round-robin'),
  cooldownMs: z.number().default(60000),
  
  exhaustionPatterns: ExhaustionPatternSchema.optional()
}).superRefine((config, ctx) => {
  if (config.transport === 'stdio') {
    if (!config.command) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "command is required when transport is 'stdio'",
        path: ['command'],
      })
    }
    if (!config.keyEnvVar) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "keyEnvVar is required when transport is 'stdio'",
        path: ['keyEnvVar'],
      })
    }
    return
  }

  if (!config.url) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "url is required when transport is 'http'",
      path: ['url'],
    })
  }
  if (!config.authPattern) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "authPattern is required when transport is 'http'",
      path: ['authPattern'],
    })
  }
  if (config.authPattern === 'queryparam' && !config.queryParamName) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "queryParamName is required for queryparam auth pattern",
      path: ['queryParamName'],
    })
  }
  if (config.authPattern === 'customheader' && !config.headerName) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "headerName is required for customheader auth pattern",
      path: ['headerName'],
    })
  }
})

const ConfigSchema = z.object({
  logLevel: LogLevelSchema.default('info'),
  providers: z.record(ProviderConfigSchema),
  discoveryTimeoutMs: z.number().positive().optional(),
  toolCacheTtlMs: z.number().positive().optional(),
  consolidatedTools: z.boolean().default(false),
})

export async function loadConfig(filePath: string): Promise<Config> {
  // 1. Read config file
  const fileContent = await readFile(filePath, 'utf-8')
  const rawConfig = JSON.parse(fileContent)
  
  // 2. Merge with env vars (keys can be overridden via env)
  const mergedConfig = mergeWithEnv(rawConfig)
  
  // 3. Validate with Zod
  const config = ConfigSchema.parse(mergedConfig)
  
  return config
}

function mergeWithEnv(config: any): any {
  // Allow keys to be overridden via env vars like:
  // EXA_KEYS="key1,key2,key3"
  // FIRECRAWL_KEYS="key1,key2"
  
  for (const providerName in config.providers) {
    const envVarName = `${providerName.toUpperCase()}_KEYS`
    const envValue = process.env[envVarName]
    
    if (envValue) {
      config.providers[providerName].keys = envValue.split(',').map((k: string) => k.trim())
    }
  }

  // Tool-definition diet toggle via env var (takes precedence over config file)
  const envConsolidated = process.env.MCP_ROTATOR_CONSOLIDATED_TOOLS
  if (envConsolidated !== undefined) {
    config.consolidatedTools = envConsolidated === '1' || envConsolidated.toLowerCase() === 'true'
  }
  
  return config
}

export type { Config, ProviderConfig, AuthPattern, RotationStrategy, LogLevel }