import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { authApi } from '../api/auth'

export default function RegisterPage() {
  const navigate = useNavigate()
  const location = useLocation()

  // Определяем, куда вернуться после регистрации (по умолчанию на страницу логина)
  const from =
    (location.state as { from?: string } | null)?.from ?? '/login'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      await authApi.register({
        username: username.trim(),
        password,
      })
      // После успешной регистрации перенаправляем на страницу логина
      navigate('/login', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось зарегистрироваться')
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
      <h1>Регистрация</h1>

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
          placeholder="Username"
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
          placeholder="Password"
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
          {loading ? 'Регистрация...' : 'Зарегистрироваться'}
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
          onClick={() => navigate('/login')}
        >
          Уже есть аккаунт? Войти
        </button>
      </form>
    </main>
  )
}
