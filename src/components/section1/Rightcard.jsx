import React from 'react'
import { ArrowRight } from 'lucide-react'

const Rightcard = () => {
    return (
            <div className='h-full w-80 relative rounded-3xl overflow-hidden'>
                <img className='h-full w-full py-2 px-2 object-cover' src="https://media.istockphoto.com/id/2180444442/photo/senior-business-man-studio-shot-stock-photo.jpg?s=2048x2048&w=is&k=20&c=Q5-TIx-6UnqK1hpy8xQu8Uumm55ITQoK1c_3BCfDw6Y=" alt="" />
                <div className='absolute top-0 left-0 h-full w-full py-4 px-4 flex flex-col justify-between'>
                    <h2 className='bg-white h-9 w-9 rounded-full flex font-bold justify-center items-center '>
                        1
                    </h2>
                    <div className='text-lg leading-normal '>
                        <p className='py-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem culpa delectus ut itaque fuga sit.</p>
                        <div className='flex justify-between'>
                            <button className='bg-blue-400 text-white text-lg px-5 py-3 rounded-full'>satisfied</button>
                            <button className='bg-blue-400 text-white font-medium px-5 py-3 rounded-full '><ArrowRight /></button>
                        </div>
                    </div>
                </div>
            </div>
    )
}

export default Rightcard