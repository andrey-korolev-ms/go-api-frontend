import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const { user, ready, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from =
    (location.state as { from?: string } | null)?.from ?? '/profile'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (ready && user) {
      navigate(from, { replace: true })
    }
  }, [ready, user, from, navigate])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      await login(username.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось войти')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      style={{
        maxWidth: 420,
        margin: '0 auto',
        padding: 24,
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h1>Login</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gap: 12,
        }}
      >
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="username"
          style={{
            padding: 8,
            borderRadius: 6,
            border: '1px solid #ccc',
          }}
        />

        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="password"
          style={{
            padding: 8,
            borderRadius: 6,
            border: '1px solid #ccc',
          }}
        />

        {error ? <div style={{ color: 'red' }}>{error}</div> : null}

        <button
          type="submit"
          disabled={loading || !username.trim() || password.length === 0}
        >
          {loading ? 'Вход...' : 'Login'}
        </button>

        <button
          type="button"
          style={{
            marginTop: 8,
            background: 'none',
            border: 'none',
            color: '#007bff',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
          onClick={() => navigate('/register')}
        >
          Нет аккаунта? Зарегистрироваться
        </button>
      </form>
    </main>
  )
}
