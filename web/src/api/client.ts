import axios from 'axios'

import type { ApiErrorBody } from '@/api/types'
import { getApiBaseUrl } from '@/lib/utils'

export const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20_000,
})

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    return error.response?.data?.message ?? error.response?.data?.error ?? error.message
  }
  if (error instanceof Error) {
    return error.message
  }
  return fallback
}
