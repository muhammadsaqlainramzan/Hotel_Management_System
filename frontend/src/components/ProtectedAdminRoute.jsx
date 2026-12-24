import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { clearStaffTokens, getAccessToken } from '../services/auth.js'

export default function ProtectedAdminRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(Boolean(getAccessToken()))
  const location = useLocation()

  useEffect(() => {
    function expireSession() {
      clearStaffTokens()
      setAuthenticated(false)
    }

    window.addEventListener('velvet-stone:staff-session-expired', expireSession)
    return () => {
      window.removeEventListener('velvet-stone:staff-session-expired', expireSession)
    }
  }, [])

  if (!authenticated) {
    return <Navigate replace state={{ from: location }} to="/admin/login" />
  }

  return children
}
