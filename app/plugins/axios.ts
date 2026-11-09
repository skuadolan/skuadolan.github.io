import axios from 'axios'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const api = axios.create({
    baseURL: config.public.apiBase,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    }
  })

  // Request interceptor: injeksi Bearer auth token jika tersedia di cookie
  api.interceptors.request.use(
    (requestConfig) => {
      const token = useCookie<string | null>('auth_token').value
      if (token && requestConfig.headers) {
        requestConfig.headers.Authorization = `Bearer ${token}`
      }
      return requestConfig
    },
    (error: unknown) => {
      return Promise.reject(error)
    }
  )

  // Response interceptor: siap untuk intercept status kode global (misal 401 Unauthorized)
  api.interceptors.response.use(
    (response) => {
      return response
    },
    (error: unknown) => {
      return Promise.reject(error)
    }
  )

  return {
    provide: {
      api,
      axios: api
    }
  }
})
