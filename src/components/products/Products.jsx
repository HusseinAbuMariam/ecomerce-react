import React from 'react'
import Img1 from '../../assets/img1.png'
import Img2 from '../../assets/img2.png'
import Img3 from '../../assets/img3.png'
import Img4 from '../../assets/img4.png'
import Img5 from '../../assets/img5.png'
import { FaStar } from 'react-icons/fa'

const productData = [
  { id: 1, img: Img1, title: "Women Ethnic", rating: 5.0, color: "White", aosDelay: "0" },
  { id: 2, img: Img2, title: "Women Western", rating: 4.5, color: "Red", aosDelay: "200" },
  { id: 3, img: Img3, title: "Goggles", rating: 4.7, color: "Brown", aosDelay: "400" },
  { id: 4, img: Img4, title: "Printed T-shirt", rating: 4.4, color: "Yellow", aosDelay: "600" },
  { id: 5, img: Img5, title: "Fashion T-Shirt", rating: 4.5, color: "Pink", aosDelay: "800" },
]

const Products = () => {
  return (
    <div className='w-full py-16 px-4 bg-gray-50'>
      <div className='container mx-auto'>

        {/* Header */}
        <div className='text-center mb-10 max-w-[600px] mx-auto'>
          <p data-aos="fade-up" className='text-sm text-blue-500 font-bold'>
            Top Selling Products for You
          </p>
          <h1 data-aos="fade-up" className='text-3xl font-bold text-gray-900 mb-2'>
            Products
          </h1>
          <p data-aos="fade-up" className='text-gray-500 text-sm'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        {/* Products Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 place-items-center'>
          {productData.map((data) => (
            <div
              key={data.id}
              data-aos="fade-up"
              data-aos-delay={data.aosDelay}
              className='rounded-2xl bg-white shadow-xl duration-300 group w-full max-w-[250px]'
            >
              {/* Image */}
              <div>
                <img
                  src={data.img}
                  alt={data.title}
                  className='w-full h-[200px] object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-300'
                />
              </div>

              {/* Details */}
              <div className='p-4'>
                <h3 className='text-gray-900 text-lg font-semibold'>{data.title}</h3>
                <p className='text-gray-700 text-sm'>{data.color}</p>

                <div className='flex items-center mt-2'>
                  <FaStar className='text-yellow-400 mr-1' />
                  <span className='text-gray-900'>{data.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className='flex justify-center mt-10'>
          <button className='bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-full transition duration-300'>
            View All Products
          </button>
        </div>

      </div>
    </div>
  )
}

export default Products;
