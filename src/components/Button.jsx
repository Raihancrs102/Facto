import React from 'react'

const Button = ({label, type, className}) => {
  return (
    <button type={type} className={className}>{label}</button>
  )
}

export default Button
