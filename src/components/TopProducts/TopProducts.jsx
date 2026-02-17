import React from 'react'
import imge10 from "../../assets/imge10.png";
import imge11 from "../../assets/imge11.png";
import imge12 from "../../assets/imge12.png";
import { FaStar } from 'react-icons/fa';

const productData = [
    { id: 1, img: imge10, title: "Casual Wear", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur a ea ipsa fuga expedita..." },
    { id: 2, img: imge11, title: "Printed Shirt", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur a ea ipsa fuga expedita..." },
    { id: 3, img: imge12, title: "Women Shirt", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur a ea ipsa fuga expedita..." },
];

const TopProducts = ({ handleOrderPopup }) => {
  return (
    <div className='bg-gray-50 py-16'>
      <div className='container mx-auto px-4'>

        {/* Header */}
        <div className='text-left mb-12'>
          <p data-aos="fade-up" className='text-sm text-blue-500 font-bold'>Top Rated Products for You</p>
          <h1 data-aos="fade-up" className='text-3xl sm:text-4xl font-bold text-gray-900 mb-2'>Best Products</h1>
          <p data-aos="fade-up" className='text-gray-500 text-sm sm:text-base max-w-2xl'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur a ea ipsa fuga expedita, corporis quidem quos ipsam deleniti fugit blanditiis dignissimos rem.
          </p>
        </div>

        {/* Products Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-6 place-items-center'>
          {productData.map((data) => (
            <div
              key={data.id}
              data-aos="zoom-in"
              className='group rounded-2xl bg-white shadow-xl max-w-[300px]'
            >
              {/* Image */}
              <div className='overflow-hidden rounded-t-2xl'>
                <img src={data.img} alt={data.title} className='w-full h-[200px] object-cover mb-4 rounded-lg group-hover:scale-105 transition-transform duration-300' />
              </div>

              {/* Product Details */}
              <div className='p-4 space-y-3'>
                {/* Stars */}
                <div className='flex items-center justify-center gap-1'>
                  <FaStar className='text-yellow-400' />
                  <FaStar className='text-yellow-400' />
                  <FaStar className='text-yellow-400' />
                  <FaStar className='text-yellow-400' />
                </div>

                {/* Title & Description */}
                <h2 className='text-lg font-bold text-gray-900'>{data.title}</h2>
                <p className='text-gray-700 text-sm line-clamp-2'>
                  {data.description}
                </p>

                {/* Button */}
                <button onClick={handleOrderPopup} className="w-full py-2 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold shadow-md transition-all duration-300">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TopProducts;
