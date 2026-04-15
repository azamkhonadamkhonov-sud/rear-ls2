import React from 'react'

export default function Button(props) {
    let {text,children}=props
  return (
    <>
      <button className='bg-blue-600 flex gap-4 p-8 pt-3 pb-3 text-xl text-white'>{children}{text}</button>
    </>
  )
}
