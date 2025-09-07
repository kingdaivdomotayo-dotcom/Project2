import React from 'react'
import Image from 'next/image'



export default function Navbar() {
  return (
    <div className='bg-gray-900 text-center flex justify-between pt-1 pb-1 h-14 pl-10 pr-10 text-white  '>
      
      <div>
       
      <div className=' flex '>
          <Image className=' bg-white'
            src="/ea.png"
            alt='SkySteps'
            width="50"
            height="25"
            />
      </div>
      </div>
      <div className=' text-black '>

        
        </div>
      <div className=' flex '>
      <button className=' px-3 rounded-xl bg-blue-700 hover:text-green-400 transition-'>Login/Sign In</button>
      </div>
      <div className=' flex '>
      <button className=' px-3 rounded-xl bg-blue-700 hover:text-green-400 transition-'>About us</button>
      </div>
    </div>
  )
}
