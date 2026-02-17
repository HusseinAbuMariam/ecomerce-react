import React from 'react'
import ImgeBanner from '../../assets/ImgeBanner.png'
import { GrSecure } from 'react-icons/gr'
import { IoFastFood } from 'react-icons/io5'
import { GiFoodTruck } from 'react-icons/gi'
export const Banner = () => {
  return (
    <div className='bg-gray-50 text-white py-12 min-h-130 flex justify-center items-center sm:py-0'>
      <div className='container mx-auto px-4 '>
       <div className=' grid grid-cols-2 sm:grid-cols-2 gap-6 items-center' data-aos="fade-right">
        {/* image section  */}
        <div data-aos="zoom-in">
            <img src={ImgeBanner} alt="BannerPhoto"  className='max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover'/>
        </div>
        {/* text details section  */}
        <div  className='flex flex-col justify-center gap-6 sm:pt-0 '>
            <h1 data-aos="fade-up"className='text-black text-3xl sm:text-4xl font-bold mb-4'>Winter Sale upto 50% off </h1>
            <p  data-aos="fade-up" className='text-sm text-gray-500 tracking-wider leading-7'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
            <div className='flex  flex-col  gap-2'>
                <div data-aos="fade-up" className='flex items-center gap-4 mt-4'>
                    <GrSecure className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-gray-700 text-white'/>
                    <p className='text-sm text-gray-500'>Quality Products</p>
                </div>
                 <div data-aos="fade-up" className='flex items-center gap-4 mt-4'>
                    <IoFastFood className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-gray-400 text-black'/>
                    <p className='text-sm text-gray-500'>Fast Delivery</p>
                </div>
                <div data-aos="fade-up" className='flex items-center gap-4 mt-4'>
                    <GiFoodTruck className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-gray-800 text-white'/>
                    <p className='text-sm text-gray-500'>Easy Payment method</p>
                </div>
                <div data-aos="fade-up" className='flex items-center gap-4 mt-4'>
                    <GiFoodTruck className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-gray-400 text-black'/>
                    <p className='text-sm text-gray-500'>Get Offers</p>
                </div>
            </div>
        </div>
       </div>
      </div>
    </div>
  )
}
