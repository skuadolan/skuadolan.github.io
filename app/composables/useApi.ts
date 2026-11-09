import type { UseFetchOptions } from 'nuxt/app'
import type { ZodType } from 'zod'
import type { ApiResponse } from '~/types/api'

interface FetchHookContext {
  options: {
    headers?: HeadersInit
    [key: string]: unknown
  }
}

/**
 * Composable: useApiFetch
 * Wrapper untuk native Nuxt useFetch dengan baseURL terpusat, SSR payload serialization,
 * dan otomatis cookie forwarding pada lingkungan SSR.
 */
export function useApiFetch<T = unknown>(
  url: string | (() => string),
  options: UseFetchOptions<ApiResponse<T>> = {}
) {
  const config = useRuntimeConfig()

  return useFetch<ApiResponse<T>>(url, {
    baseURL: config.public.apiBase,
    onRequest(context: FetchHookContext) {
      if (import.meta.server) {
        // Keamanan SSR: Cegah kebocoran cookie auth ke URL eksternal pihak ketiga
        const rawUrl = typeof url === 'function' ? url() : url
        const isAbsoluteExternal = /^https?:\/\//i.test(rawUrl) && !rawUrl.startsWith(config.public.apiBase)

        if (!isAbsoluteExternal) {
          const headers = useRequestHeaders(['cookie'])
          context.options.headers = new Headers(context.options.headers)
          if (headers.cookie) {
            context.options.headers.set('cookie', headers.cookie)
          }
        }
      }
    },
    ...options
  } as Parameters<typeof useFetch<ApiResponse<T>>>[1])
}

/**
 * Helper: $apiClient
 * Wrapper untuk direct client-side/server-side $fetch dengan AbortSignal support
 * dan optional runtime Zod schema parsing untuk batas sistem jaringan.
 */
export async function $apiClient<T = unknown>(
  url: string,
  options?: Parameters<typeof $fetch<ApiResponse<T>>>[1],
  schema?: ZodType<T>
): Promise<ApiResponse<T>> {
  const config = useRuntimeConfig()
  const response = await $fetch<ApiResponse<T>>(url, {
    baseURL: config.public.apiBase,
    ...options
  } as Parameters<typeof $fetch<ApiResponse<T>>>[1])

  if (schema && response && response.data !== undefined) {
    response.data = schema.parse(response.data)
  }

  return response
}
