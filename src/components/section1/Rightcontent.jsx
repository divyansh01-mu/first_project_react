import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = () => {
  return (
    <div className='flex gap-6 h-full w-4/6 rounded-3xl px-6 py-9'>
          <Rightcard /> 
          <Rightcard /> 
          <Rightcard /> 
    </div>
  )
}
export default Rightcontent