import React, { useState } from 'react'
import { mockApi } from '../api/mockApi'
import { useAuthStore, useToastStore } from '../store'
import { useNavigate, Link } from 'react-router-dom'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { PasswordStrength } from '../components/PasswordStrength'
import { validateEmail, validatePassword, validatePasswordMatch, getPasswordStrength } from '../utils/validation'

export const Register: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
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
    const matchError = validatePasswordMatch(password, confirmPassword)

    if (emailError || passwordError || matchError) {
      setErrors({
        email: emailError || '',
        password: passwordError || '',
        confirmPassword: matchError || ''
      })
      return
    }

    setLoading(true)
    try {
      const user = await mockApi.register(email, password)
      setUser(user)
      addToast('Account created successfully', 'success')
      navigate('/dashboard')
    } catch (err: any) {
      addToast(err.message || 'Registration failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth: 420, margin: '40px auto'}}>
        <div className="header">
          <h2>Create Account</h2>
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
            placeholder="Minimum 8 characters"
          />
          {password && <PasswordStrength strength={getPasswordStrength(password)} />}
          {errors.password && <div className="error-text">{errors.password}</div>}
          
          <Input 
            label="Confirm Password" 
            type="password" 
            value={confirmPassword} 
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
          />
          {errors.confirmPassword && <div className="error-text">{errors.confirmPassword}</div>}
          
          <Button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </Button>
          
          <div style={{marginTop: 16, textAlign: 'center', fontSize: 14}}>
            Already have an account? <Link to="/login" className="link">Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
