import React from 'react'

interface PasswordStrengthProps {
  strength: 'weak' | 'medium' | 'strong'
}

export const PasswordStrength: React.FC<PasswordStrengthProps> = ({ strength }) => {
  return (
    <div className="password-strength">
      <div className={`strength-bar strength-${strength}`}>
        <div className="strength-fill" />
      </div>
      <span className="strength-label">{strength}</span>
    </div>
  )
}

