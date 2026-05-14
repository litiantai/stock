import axios from 'axios'

export function formatAxiosRequestError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const code = error.code
    const status = error.response?.status
    const detail =
      typeof error.response?.data === 'string'
        ? error.response?.data.slice(0, 200)
        : error.message
    return [
      code && `code: ${code}`,
      status != null && `HTTP ${status}`,
      detail || '请求失败',
    ]
      .filter(Boolean)
      .join(' · ')
  }
  if (error instanceof Error) return error.message
  return String(error)
}
