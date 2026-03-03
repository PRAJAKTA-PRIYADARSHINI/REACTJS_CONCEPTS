import React from 'react'

const Petrolpump = ({children}) => {
    // children is a keyword here, c must be lowercase
  return (
    <div className='w-full bg-red-500 h-19.5'>
        <h1>{children}</h1>
    </div>
  )
}

export default Petrolpump