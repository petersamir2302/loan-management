import React, { useEffect, useState, useMemo } from 'react'
import { mockApi } from '../api/mockApi'
import { useAuthStore, useToastStore } from '../store'
import { LoadingSkeleton } from '../components/LoadingSkeleton'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { ThemeToggle } from '../components/ThemeToggle'
import { StatusBadge } from '../components/StatusBadge'
import { Loan } from '../types'
import { Modal } from '../components/Modal'
import { useDebounce } from '../hooks/useDebounce'

export const Dashboard: React.FC = () => {
  const user = useAuthStore(s => s.user)
  const logout = useAuthStore(s => s.logout)
  const addToast = useToastStore(s => s.addToast)
  const [loans, setLoans] = useState<Loan[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [selected, setSelected] = useState<Loan | null>(null)
  const debouncedSearch = useDebounce(search, 300)

  const stats = useMemo(() => {
    return {
      total: loans.length,
      pending: loans.filter(l => l.status === 'Pending').length,
      approved: loans.filter(l => l.status === 'Approved').length,
      rejected: loans.filter(l => l.status === 'Rejected').length,
      totalAmount: loans.reduce((sum, l) => sum + l.amount, 0)
    }
  }, [loans])

  const fetchLoans = async () => {
    setLoading(true)
    try {
      const res = await mockApi.fetchLoans(
        user?.token, 
        { 
          status: status || undefined, 
          search: debouncedSearch || undefined 
        }
      )
      setLoans(res)
    } catch (err: any) {
      addToast(err.message || 'Failed to load loans', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLoans()
  }, [user, status, debouncedSearch])

  const handleUpdateStatus = async (loanId: number, newStatus: Loan['status']) => {
    try {
      await mockApi.updateLoanStatus(loanId, newStatus)
      addToast(`Loan ${newStatus.toLowerCase()} successfully`, 'success')
      fetchLoans()
      setSelected(null)
    } catch (err: any) {
      addToast(err.message || 'Failed to update loan', 'error')
    }
  }

  const isManager = user?.role === 'manager'

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h2>Loan Management</h2>
          <p className="subtitle">Welcome back, {user?.name}</p>
        </div>
        <div className="header-actions">
          <ThemeToggle />
          <Button onClick={logout}>Logout</Button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Loans</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.approved}</div>
          <div className="stat-label">Approved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.rejected}</div>
          <div className="stat-label">Rejected</div>
        </div>
      </div>

      <div className="card">
        <div className="filters-bar">
          <input 
            className="input"
            placeholder="Search by customer name..." 
            value={search} 
            onChange={e => setSearch(e.target.value)}
          />
          <select 
            className="input select" 
            value={status} 
            onChange={e => setStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <Button onClick={fetchLoans}>Refresh</Button>
        </div>

        {loading && <LoadingSkeleton />}

        {!loading && loans.length === 0 && (
          <div className="empty-state">
            <p>No loans found</p>
            <span className="empty-subtitle">
              {search || status ? 'Try adjusting your filters' : 'No loans available'}
            </span>
          </div>
        )}

        {!loading && loans.length > 0 && (
          <div className="loans-list">
            {loans.map(loan => (
              <div 
                key={loan.id} 
                className="loan-card" 
                onClick={() => setSelected(loan)}
              >
                <div className="loan-main">
                  <div className="loan-info">
                    <h4>{loan.customerName}</h4>
                    <p className="loan-meta">
                      ID: {loan.id} • {new Date(loan.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="loan-details">
                    <div className="loan-amount">
                      <span className="amount-value">${loan.amount.toLocaleString()}</span>
                    </div>
                    <StatusBadge status={loan.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={!!selected} title="Loan Details" onClose={() => setSelected(null)}>
        {selected && (
          <div className="loan-details-modal">
            <div className="detail-row">
              <span className="detail-label">Customer</span>
              <span className="detail-value">{selected.customerName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Loan ID</span>
              <span className="detail-value">{selected.id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Amount</span>
              <span className="detail-value">${selected.amount.toLocaleString()}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Created</span>
              <span className="detail-value">
                {new Date(selected.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Status</span>
              <StatusBadge status={selected.status} />
            </div>
            
            {isManager && selected.status === 'Pending' && (
              <div className="modal-actions">
                <Button onClick={() => handleUpdateStatus(selected.id, 'Approved')}>
                  Approve Loan
                </Button>
                <Button onClick={() => handleUpdateStatus(selected.id, 'Rejected')}>
                  Reject Loan
                </Button>
              </div>
            )}
            
            {!isManager && (
              <p className="info-text">
                Contact a manager to update this loan's status
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
