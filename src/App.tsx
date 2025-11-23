import React, { useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { Dashboard } from './pages/Dashboard'
import { useAuthStore, useToastStore } from './store'
import { useThemeStore } from './store/themeStore'
import { ToastContainer } from './components/ToastContainer'
import { isTokenExpiringSoon } from './utils/token'
import { mockApi } from './api/mockApi'

const RequireAuth: React.FC<{children: React.ReactNode}> = ({children}) => {
  const user = useAuthStore(s => s.user)
  const checkTokenExpiry = useAuthStore(s => s.checkTokenExpiry)
  const navigate = useNavigate()
  
  useEffect(() => {
    if (checkTokenExpiry()) {
      navigate('/login')
    }
  }, [checkTokenExpiry, navigate])
  
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

const TokenRefreshManager: React.FC = () => {
  const user = useAuthStore(s => s.user)
  const setUser = useAuthStore(s => s.setUser)
  const logout = useAuthStore(s => s.logout)
  const addToast = useToastStore(s => s.addToast)

  useEffect(() => {
    if (!user) return

    const interval = setInterval(async () => {
      if (user && isTokenExpiringSoon(user.expiresAt)) {
        try {
          const refreshedUser = await mockApi.refreshToken(user.token)
          setUser(refreshedUser)
        } catch {
          addToast('Session expired. Please log in again.', 'warning')
          logout()
        }
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [user, setUser, logout, addToast])

  return null
}

const ThemeInitializer: React.FC = () => {
  const theme = useThemeStore(s => s.theme)
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])
  
  return null
}

export default function App(){
  return (
    <>
      <ThemeInitializer />
      <TokenRefreshManager />
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
      </Routes>
    </>
  )
}
