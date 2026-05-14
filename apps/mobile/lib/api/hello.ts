import type { HelloResponse } from '@stock/shared'
import { API_V1_PREFIX } from '@stock/shared'
import { http } from './http'

export async function fetchHello() {
  const { data } = await http.get<HelloResponse>(`${API_V1_PREFIX}/hello`)
  return data
}
