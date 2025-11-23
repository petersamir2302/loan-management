import create from 'zustand'
import { User, Toast } from '../types'
import { storage } from '../utils/storage'
import { isTokenExpired } from '../utils/token'

type AuthState = {
  user: User | null
  setUser: (u: User | null) => void
  logout: () => void
  checkTokenExpiry: () => boolean
}

type ToastState = {
  toasts: Toast[]
  addToast: (message: string, type: Toast['type']) => void
  removeToast: (id: string) => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: (() => {
    const stored = storage.get('user')
    if (stored && isTokenExpired(stored.expiresAt)) {
      storage.remove('user')
      return null
    }
    return stored
  })(),
  setUser: (u) => { 
    storage.set('user', u)
    set({ user: u }) 
  },
  logout: () => { 
    storage.remove('user')
    set({ user: null }) 
  },
  checkTokenExpiry: () => {
    const user = get().user
    if (user && isTokenExpired(user.expiresAt)) {
      get().logout()
      return true
    }
    return false
  }
}))

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  addToast: (message, type) => {
    const id = Math.random().toString(36)
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }]
    }))
  },
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter(t => t.id !== id)
    }))
  }
}))
