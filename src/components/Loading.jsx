import React from 'react'

const Loading = () => {
  return (
    <div className='h-screen w-screen flex gap-2 justify-center items-center'>
        <div className='border-2 border-l-white  w-7 h-7 border-black rounded-full animate-spin'></div>
        <h1>Loading...</h1>
    </div>
  )
}

export default Loading