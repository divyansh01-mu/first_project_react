import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const Leftcontent = () => {
  return (
    <div className='h-full w-2/6 bg-white px-18 py-8'>
      <div className='flexx flex-col'>
        <h4 className='font-bold text-5xl leading-tight'>Prospective customer segmentation</h4>
        <p className='font-small text-xl leading-relaxed  py-3'>Depending on customer satisfaction and access to banking products, potential target audience can be divided into three groups </p>
      </div>
      <div className='absolute bottom-8 left-18'>
        <ArrowUpRight color='black' size={65} />
      </div>
    </div>
  )
}
export default Leftcontent