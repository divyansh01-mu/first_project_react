import React from 'react'

const Navbar = () => {
  return (
    <div className='flex uppercase items-center justify-between px-16 py-8'>
        <h4 className='bg-black rounded-full text-white px-5 py-3'>target audience</h4>
        <button className='bg-gray-200 px-5 py-3 rounded-full uppercase tracking-widest text-sm'>Digital banking platform</button>
    </div>
  )
}

export default Navbar