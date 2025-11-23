import React from 'react'

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & {variant?: 'primary'|'ghost'}> = ({ children, variant='primary', ...rest }) => {
  return (
    <button className="btn" {...rest}>
      {children}
    </button>
  )
}
