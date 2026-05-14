import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { getAuthToken } from '../api/http'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const location = useLocation()
  if (!getAuthToken()) {
    return (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    )
  }
  return children
}
