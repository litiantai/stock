export const API_V1_PREFIX = '/v1' as const

export type HelloResponse = { ok: boolean; message: string }

export function helloUrl(baseUrl: string): string {
  const b = baseUrl.replace(/\/$/, '')
  return `${b}${API_V1_PREFIX}/hello`
}
