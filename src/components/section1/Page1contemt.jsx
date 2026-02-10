import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

export const Page1contemt = () => {
  return (
    <div className='flex px-8 py-8 h-[90vh] gap-4'>
      <Leftcontent />
      <Rightcontent />
    </div>
  )
}
