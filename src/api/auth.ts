import { apiRequest } from '../lib/api'

export interface ApiUser {
  id?: string | number
  username?: string
  email?: string
}

export interface Credentials {
  username: string
  password: string
}

export interface AuthResponse {
  message?: string
  user?: ApiUser
  token?: string
}

export interface SessionDemoResponse {
  message?: string
  authenticated?: boolean
  user?: ApiUser
}

export type ProtectedDataResponse = Record<string, unknown>

export const authApi = {
  register(payload: Credentials) {
    return apiRequest<AuthResponse>('/register', 'POST', payload)
  },

  login(payload: Credentials) {
    return apiRequest<AuthResponse>('/login', 'POST', payload)
  },

  sessionDemo() {
    return apiRequest<SessionDemoResponse>('/session-demo', 'GET')
  },

  protectedData() {
    return apiRequest<ProtectedDataResponse>('/protected-data', 'GET')
  },
}
