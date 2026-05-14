import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { setAuthToken } from '../api/http'
import { fetchHello } from '../api/login'

type LoginLocationState = { from?: unknown }

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const redirectFrom = (location.state as LoginLocationState | null)?.from
  const from =
    typeof redirectFrom === 'string' && redirectFrom.startsWith('/')
      ? redirectFrom
      : '/app'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      await fetchHello().catch(() => null)
      setAuthToken(
        `demo:${username || 'guest'}:${password ? 'pwd' : 'nopwd'}:${Date.now()}`
      )
      navigate(from, { replace: true })
    } finally {
      setLoading(false)
    }
  }

  function handleMockLogin() {
    setAuthToken(`mock:${Date.now()}`)
    navigate(from, { replace: true })
  }

  return (
    <main
      style={{
        boxSizing: 'border-box',
        maxWidth: 360,
        width: '100%',
        margin: '4rem auto',
        padding: '1.5rem',
        textAlign: 'left',
        border: '1px solid var(--border)',
        borderRadius: 12,
        background: 'var(--bg)',
      }}
    >
      <h1 style={{ marginTop: 0 }}>登录</h1>
      <p style={{ opacity: 0.8, fontSize: 14 }}>
        占位表单；提交时会尝试请求 <code>/v1/hello</code>（失败仍允许本地 token
        写入）。
      </p>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
        <label style={{ display: 'grid', gap: 4 }}>
          <span>用户名</span>
          <input
            value={username}
            onChange={(ev) => setUsername(ev.target.value)}
            autoComplete="username"
          />
        </label>
        <label style={{ display: 'grid', gap: 4 }}>
          <span>密码</span>
          <input
            type="password"
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
            autoComplete="current-password"
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? '提交中…' : '登录'}
        </button>
      </form>
      <button
        type="button"
        style={{ marginTop: '1rem', width: '100%' }}
        onClick={handleMockLogin}
      >
        跳过接口，模拟登录
      </button>
      <p style={{ marginTop: '1.25rem', fontSize: 14 }}>
        <Link to="/">返回首页</Link>
      </p>
    </main>
  )
}
