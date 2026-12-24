import apiClient from './api.js'

const ACCESS_TOKEN_KEY = 'velvet-stone.staff.access'
const REFRESH_TOKEN_KEY = 'velvet-stone.staff.refresh'
let refreshRequest

export function getAccessToken() {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY)
}

export function clearStaffTokens() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY)
  sessionStorage.removeItem(REFRESH_TOKEN_KEY)
}

function saveTokens(tokens) {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.access)
  sessionStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh)
}

export async function signIn(credentials) {
  const { data } = await apiClient.post('auth/token/', credentials)
  saveTokens(data)
}

export async function getCurrentStaffMember() {
  const { data } = await apiClient.get('auth/me/')
  return data
}

apiClient.interceptors.request.use((config) => {
  const accessToken = getAccessToken()
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config
    const isAuthRequest = request?.url?.startsWith('auth/token')

    if (error.response?.status !== 401 || !request || request._retry || isAuthRequest) {
      return Promise.reject(error)
    }

    const refreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY)
    if (!refreshToken) {
      clearStaffTokens()
      window.dispatchEvent(new Event('velvet-stone:staff-session-expired'))
      return Promise.reject(error)
    }

    request._retry = true
    try {
      if (!refreshRequest) {
        refreshRequest = apiClient.post('auth/token/refresh/', {
          refresh: refreshToken,
        })
      }
      const { data } = await refreshRequest
      sessionStorage.setItem(ACCESS_TOKEN_KEY, data.access)
      request.headers.Authorization = `Bearer ${data.access}`
      return apiClient(request)
    } catch (refreshError) {
      clearStaffTokens()
      window.dispatchEvent(new Event('velvet-stone:staff-session-expired'))
      return Promise.reject(refreshError)
    } finally {
      refreshRequest = undefined
    }
  },
)
