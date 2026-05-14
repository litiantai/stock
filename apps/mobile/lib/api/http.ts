import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios'
import { Platform } from 'react-native'

export const AUTH_TOKEN_KEY = 'stock_auth_token'

export async function getAuthToken(): Promise<string | null> {
  return AsyncStorage.getItem(AUTH_TOKEN_KEY)
}

export async function setAuthToken(token: string) {
  await AsyncStorage.setItem(AUTH_TOKEN_KEY, token)
}

export async function clearAuthToken() {
  await AsyncStorage.removeItem(AUTH_TOKEN_KEY)
}

function normalizeDevApiBase(raw: string): string {
  const trimmed = raw.trim().replace(/\/$/, '')
  if (!trimmed) return defaultApiBaseFallback()
  try {
    const withProto = trimmed.includes('://')
      ? trimmed
      : `http://${trimmed}`
    const url = new URL(withProto)
    if (
      typeof __DEV__ !== 'undefined' &&
      __DEV__ &&
      Platform.OS === 'android' &&
      (url.hostname === 'localhost' || url.hostname === '127.0.0.1')
    ) {
      url.hostname = '10.0.2.2'
    }
    return `${url.protocol}//${url.host}`.replace(/\/$/, '')
  } catch {
    return trimmed
  }
}

function defaultApiBaseFallback(): string {
  return Platform.OS === 'android'
    ? 'http://10.74.66.4:5174'
    : 'http://localhost:5174'
}

const rawBase = process.env.EXPO_PUBLIC_API_BASE_URL ?? ''
const baseURL = normalizeDevApiBase(
  rawBase || defaultApiBaseFallback()
)

export const http = axios.create({
  baseURL,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
})

http.interceptors.request.use(async (config) => {
  const token = await getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await clearAuthToken()
    }
    return Promise.reject(error)
  }
)
