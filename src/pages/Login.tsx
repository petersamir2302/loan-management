import React, { useState } from 'react'
import { mockApi } from '../api/mockApi'
import { useAuthStore, useToastStore } from '../store'
import { useNavigate, Link } from 'react-router-dom'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { validateEmail, validatePassword } from '../utils/validation'

export const Login: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const setUser = useAuthStore(state => state.setUser)
  const addToast = useToastStore(state => state.addToast)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)

    if (emailError || passwordError) {
      setErrors({
        email: emailError || '',
        password: passwordError || ''
      })
      return
    }

    setLoading(true)
    try {
      const user = await mockApi.login(email, password)
      setUser(user)
      addToast(`Welcome back, ${user.name}`, 'success')
      navigate('/dashboard')
    } catch (err: any) {
      addToast(err.message || 'Login failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth: 420, margin: '40px auto'}}>
        <div className="header">
          <h2>Sign In</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <Input 
            label="Email" 
            type="email"
            value={email} 
            onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
          />
          {errors.email && <div className="error-text">{errors.email}</div>}
          
          <Input 
            label="Password" 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          {errors.password && <div className="error-text">{errors.password}</div>}
          
          <Button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
          
          <div style={{marginTop: 16, textAlign: 'center', fontSize: 14}}>
            Don't have an account? <Link to="/register" className="link">Register</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
