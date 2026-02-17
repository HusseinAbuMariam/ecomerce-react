import React from 'react'
import { Banner } from '../Banner/Banner'
const BannerImg={
    backgroundImage:`url(${Banner})`,
    backgroundPosition:'center',
    backgroundRepeat:'no-repeat',
    backgroundSize:'cover',
    height:'100%',
    width:'100%',
}
const Subscribe = () => {
  return (
    <div  data-aos='zoom-in' className='mb-20 bg-gray-100 dark:bg-gray-800 text-white ' style={BannerImg}>
        <div>
            <div className='space-y-6 max-w-xl mx-auto'>
                <h1 className='text-3xl font-semibold !text-center sm:text-left sm:text-4xl py-12'>Get Notified About New Products</h1>
                <input
                        data-aos="fade-up"
                        type='text'
                        placeholder='Enter your email'
                        className='w-full max-w-xl mx-auto p-4 rounded-md bg-white text-black -translate-y-6'
                    />
            </div>
        </div>
    </div>
  )
}

export default Subscribe