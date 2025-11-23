import { Loan, User } from '../types'

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

const mockLoans: Loan[] = [
  { id: 1, customerName: "John Doe", amount: 10000, status: "Pending", customerId: 1, createdAt: "2025-09-01" },
  { id: 2, customerName: "Jane Smith", amount: 25000, status: "Approved", customerId: 2, createdAt: "2025-08-18" },
  { id: 3, customerName: "Omar Khaled", amount: 8000, status: "Rejected", customerId: 3, createdAt: "2025-07-04" },
  { id: 4, customerName: "Amina Farouk", amount: 12000, status: "Pending", customerId: 4, createdAt: "2025-09-10" },
]

export const mockApi = {
  login: async (email: string, password: string): Promise<User> => {
    await delay(600)
    if (email === 'manager@bank.com' && password === '12345678') {
      return { 
        token: 'manager-token', 
        role: 'manager', 
        name: 'Manager',
        email,
        expiresAt: Date.now() + 15 * 60 * 1000
      }
    }
    if (email === 'user@bank.com' && password === '12345678') {
      return { 
        token: 'user-token', 
        role: 'customer', 
        name: 'John Doe',
        email,
        expiresAt: Date.now() + 15 * 60 * 1000
      }
    }
    throw new Error('Invalid credentials')
  },

  register: async (email: string, password: string): Promise<User> => {
    await delay(800)
    return { 
      token: 'new-user-token', 
      role: 'customer', 
      name: email.split('@')[0],
      email,
      expiresAt: Date.now() + 15 * 60 * 1000
    }
  },

  refreshToken: async (token: string): Promise<User> => {
    await delay(300)
    if (token === 'manager-token') {
      return {
        token: 'manager-token',
        role: 'manager',
        name: 'Manager',
        email: 'manager@bank.com',
        expiresAt: Date.now() + 15 * 60 * 1000
      }
    }
    if (token === 'user-token') {
      return {
        token: 'user-token',
        role: 'customer',
        name: 'John Doe',
        email: 'user@bank.com',
        expiresAt: Date.now() + 15 * 60 * 1000
      }
    }
    throw new Error('Invalid token')
  },

  fetchLoans: async (token?: string, q?: { status?: string; search?: string }): Promise<Loan[]> => {
    await delay(500)
    let list = mockLoans.slice()
    if (q?.status) list = list.filter(l => l.status.toLowerCase() === q.status?.toLowerCase())
    if (q?.search) list = list.filter(l => l.customerName.toLowerCase().includes(q.search?.toLowerCase() || ''))
    if (token === 'manager-token') return list
    return list.filter(l => l.customerId === 1)
  },

  updateLoanStatus: async (id: number, status: Loan['status']): Promise<Loan> => {
    await delay(400)
    const idx = mockLoans.findIndex(m => m.id === id)
    if (idx === -1) throw new Error('Loan not found')
    mockLoans[idx].status = status
    return mockLoans[idx]
  }
}
