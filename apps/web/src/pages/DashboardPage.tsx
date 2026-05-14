import { Link, useNavigate } from 'react-router-dom'
import { clearAuthToken, getAuthToken } from '../api/http'

export default function DashboardPage() {
  const navigate = useNavigate()

  function logout() {
    clearAuthToken()
    navigate('/login', { replace: true })
  }

  return (
    <main style={{ padding: '2rem', maxWidth: 560, margin: '0 auto' }}>
      <h1>受保护页面</h1>
      <p>
        当前 token 预览：<code>{getAuthToken()?.slice(0, 40)}…</code>
      </p>
      <p>
        <Link to="/">首页</Link>
        {' · '}
        <button type="button" onClick={logout}>
          退出登录
        </button>
      </p>
    </main>
  )
}
