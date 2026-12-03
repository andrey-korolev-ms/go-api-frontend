import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { authApi } from '../api/auth'
import { ApiError } from '../lib/api'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [protectedData, setProtectedData] = useState<unknown>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProtectedData() {
      try {
        const data = await authApi.protectedData()
        setProtectedData(data)
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          logout()
          navigate('/login', { replace: true })
          return
        }

        setError(
          err instanceof Error
            ? err.message
            : 'Не удалось загрузить защищённые данные',
        )
      } finally {
        setLoading(false)
      }
    }

    void loadProtectedData()
  }, [logout, navigate])

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main
      style={{
        maxWidth: 800,
        margin: '0 auto',
        padding: 24,
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h1>Страница пользователя</h1>

      <p>
        Username: <strong>{user?.username ?? 'unknown'}</strong>
      </p>

      <button type="button" onClick={handleLogout}>
        Logout
      </button>

      <hr style={{ margin: '16px 0' }} />

      <h2>Protected data</h2>

      {loading ? (
        <p>Загрузка...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <pre
          style={{
            background: '#0b1021',
            color: '#e6e6e6',
            padding: 12,
            borderRadius: 8,
            overflow: 'auto',
          }}
        >
          {JSON.stringify(protectedData, null, 2)}
        </pre>
      )}
    </main>
  )
}
