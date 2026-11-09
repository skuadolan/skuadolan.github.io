/**
 * Kontrak tipe untuk lapisan komunikasi jaringan dan API DTO.
 */

export interface ApiResponse<T = unknown> {
  success: boolean
  statusCode: number
  message?: string
  data: T
  errors?: Record<string, string[]>
  meta?: ApiPaginationMeta
}

export interface ApiPaginationMeta {
  page: number
  perPage: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface ApiError {
  statusCode: number
  statusMessage?: string
  message: string
  errors?: Record<string, string[]>
  stack?: string
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface ApiRequestOptions {
  method?: HttpMethod
  params?: Record<string, unknown>
  body?: unknown
  headers?: Record<string, string>
  signal?: AbortSignal
}

/**
 * Kontrak autentikasi token & sesi
 */
export interface AuthTokens {
  accessToken: string
  refreshToken?: string
  expiresIn?: number
  tokenType?: string
}

/**
 * Konfigurasi interceptor request/response
 */
export interface ApiInterceptorConfig {
  injectAuthToken?: boolean
  authCookieKey?: string
  handleUnauthorized?: boolean
}

/**
 * DTO Kontrak untuk demo entitas API / Todo
 */
export interface TodoItem {
  userId: number
  id: number
  title: string
  completed: boolean
}
