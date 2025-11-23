import React from 'react'
import { Loan } from '../types'

interface StatusBadgeProps {
  status: Loan['status']
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return <div className={`status status-${status.toLowerCase()}`}>{status}</div>
}

