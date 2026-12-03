import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { authApi } from '../api/auth'
import type { ApiUser } from '../api/auth'

interface AuthContextValue {
  user: ApiUser | null
  ready: boolean
  login: (username: string, password: string) => Promise<ApiUser | null>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null)
  const [ready, setReady] = useState(false)

  // Проверка наличия пользователя при загрузке (можно расширить для проверки валидности токена)
  useEffect(() => {
    async function restoreSession() {
      try {
        const session = await authApi.sessionDemo()
        setUser(session.user ?? null)
      } catch {
        setUser(null)
      } finally {
        setReady(true)
      }
    }

    void restoreSession()
  }, [])

  const login = useCallback(
    async (
      username: string,
      password: string,
    ): Promise<ApiUser | null> => {
      const response = await authApi.login({ username, password })

      // Если сервер прислал токен, сохраняем его в localStorage
      if (response.token) {
        localStorage.setItem('token', response.token)
      }

      if (response.user) {
        setUser(response.user)
        return response.user
      }

      try {
        // Фоллбек на данные из сессии, если основной ответ не содержит юзера
        const session = await authApi.sessionDemo()
        const sessionUser = session.user ?? { username }
        setUser(sessionUser)
        return sessionUser
      } catch {
        const fallbackUser = { username }
        setUser(fallbackUser)
        return fallbackUser
      }
    },
    [],
  )

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('token') // Очищаем токен при выходе
  }, [])

  return (
    <AuthContext.Provider value={{ user, ready, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider')
  }

  return context
}
