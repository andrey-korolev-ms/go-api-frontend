import { useState } from 'react'
import { ApiError } from './lib/api'
import { authApi } from './api/auth'

type Output = {
  title: string
  data: unknown
} | null

function errorToData(error: unknown): unknown {
  if (error instanceof ApiError) {
    return {
      status: error.status,
      message: error.message,
      response: error.body,
    }
  }

  if (error instanceof Error) {
    return {
      message: error.message,
    }
  }

  return String(error)
}

export default function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [output, setOutput] = useState<Output>(null)

  const canSubmitAuth = username.trim().length > 0 && password.length > 0

  async function run(title: string, action: () => Promise<unknown>) {
    setLoading(true)
    setOutput(null)

    try {
      const data = await action()
      setOutput({ title, data })
    } catch (error) {
      setOutput({
        title: `${title}: ошибка`,
        data: errorToData(error),
      })
    } finally {
      setLoading(false)
    }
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
      <h1>React + Vite + TS → Go API</h1>

      <section
        style={{
          border: '1px solid #ddd',
          borderRadius: 8,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <h2 style={{ marginTop: 0 }}>Вход / регистрация</h2>

        <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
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
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            disabled={loading || !canSubmitAuth}
            onClick={() =>
              void run('POST /register', () =>
                authApi.register({
                  username: username.trim(),
                  password,
                }),
              )
            }
          >
            Register
          </button>

          <button
            type="button"
            disabled={loading || !canSubmitAuth}
            onClick={() =>
              void run('POST /login', () =>
                authApi.login({
                  username: username.trim(),
                  password,
                }),
              )
            }
          >
            Login
          </button>
        </div>
      </section>

      <section
        style={{
          border: '1px solid #ddd',
          borderRadius: 8,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <h2 style={{ marginTop: 0 }}>Проверка сессии и защищённых данных</h2>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            disabled={loading}
            onClick={() => void run('GET /session-demo', () => authApi.sessionDemo())}
          >
            Session demo
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => void run('GET /protected-data', () => authApi.protectedData())}
          >
            Protected data
          </button>
        </div>

        <p style={{ color: '#666' }}>
          Сначала сделай login. После этого браузер будет отправлять cookie сессии
          вместе с запросами к session-demo и protected-data.
        </p>
      </section>

      <section
        style={{
          border: '1px solid #ddd',
          borderRadius: 8,
          padding: 16,
        }}
      >
        <h2 style={{ marginTop: 0 }}>Ответ API</h2>

        {output ? (
          <>
            <div style={{ marginBottom: 8, fontWeight: 600 }}>{output.title}</div>
            <pre
              style={{
                background: '#0b1021',
                color: '#e6e6e6',
                padding: 12,
                borderRadius: 8,
                overflow: 'auto',
                minHeight: 120,
              }}
            >
              {JSON.stringify(output.data, null, 2)}
            </pre>
          </>
        ) : (
          <div style={{ color: '#666' }}>
            Здесь появится ответ от Go API.
          </div>
        )}
      </section>
    </main>
  )
}
