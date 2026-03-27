export interface SumoConfig {
  accessId: string
  accessKey: string
  apiEndpoint: string
}

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export function loadConfig(): SumoConfig {
  return {
    accessId: requireEnv('SUMO_ACCESS_ID'),
    accessKey: requireEnv('SUMO_ACCESS_KEY'),
    apiEndpoint: requireEnv('SUMO_API_ENDPOINT').replace(/\/+$/, ''),
  }
}
