import React from 'react'

function Button({btnName, className}) {
  return (
  <button className={`py-3.75 px-6.25 bg-btnClr rounded-[10px] text-[#F1F5F9] ${className}`}>{btnName}</button>

  )
}

export default Button