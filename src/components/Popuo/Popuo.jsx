import React from 'react'
import { IoCloseOutline } from 'react-icons/io5'

const Popuo = ({orderPopup, setOrderPopup}) => {
  return (
  <>
  {orderPopup && (
    <div className='popup'>
    <div className='h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm'>
        <div className='fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 shadow-md dark:bg-gray-900 rounded-md duration-200 w-[300px] '>
        {/* header  */}
        <div className='flex items-center justify-between '>
            <div>
              <h1>Order Now</h1>
            </div>
            <div>
              <IoCloseOutline onClick={() => setOrderPopup(false)} className='text-2xl cursor-pointer'/>    
            </div>
        </div>
        {/* form section  */}
        <div className='mt-4'>
          <input type="text" placeholder='Name' className='w-full px-3 py-2 border border-gray-300 rounded-full dark:border-gray-500 dark:bg-gray-800 mb-4 '/>
          <input type="Email" placeholder='Email' className='w-full px-3 py-2 border border-gray-300 rounded-full dark:border-gray-500 dark:bg-gray-800 mb-4 '/>
          <input type="text" placeholder='Address' className='w-full px-3 py-2 border border-gray-300 rounded-full dark:border-gray-500 dark:bg-gray-800 mb-4 '/>
          <div className='flex justify-center'>
            <button className='bg-blue-500 text-white px-4 py-2 rounded-full'>Order Now</button>
          </div>
       
        </div>
         </div>
      </div>
      </div>)}</>

  )
}

export default Popuo