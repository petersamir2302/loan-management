import React from 'react'

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Input: React.FC<Props> = ({ label, ...rest }) => (
  <label style={{display:'block', marginBottom:8}}>
    {label && <div style={{marginBottom:6, fontSize:12}}>{label}</div>}
    <input className="input" {...rest} />
  </label>
)
