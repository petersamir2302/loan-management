export type Role = 'manager' | 'customer'

export interface User {
  token: string
  role: Role
  name: string
  email: string
  expiresAt: number
}

export interface Loan {
  id: number
  customerName: string
  amount: number
  status: 'Pending' | 'Approved' | 'Rejected'
  customerId: number
  createdAt: string
}

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'warning'
}
