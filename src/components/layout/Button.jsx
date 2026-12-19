import React from 'react'

const Button = ({children,className}) => {
  return (
   <>
   <button className={`  px-5 py-2 rouned-2xl ${className}`}>{children}</button>

   </>
  )
}

export default Button