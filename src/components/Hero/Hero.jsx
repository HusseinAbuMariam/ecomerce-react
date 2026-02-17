import React from 'react'
import Image1 from '../../assets/Image1.png'
import Image2 from '../../assets/Image2.png'
import Image3 from '../../assets/Image3.png'
import Slider from "react-slick";
const imageList = [
    {   id: 1,
        img: Image1,
        title: 'Upto 50% Off on all Men’s wear',
        description: 'Discover the latest trends in men’s fashion with up to 50% off on all items. Shop now and save big on stylish clothing and accessories.'
    },
    { 
        id: 2,
        img: Image2,
        title: '30% off on all Women’s wear',
        description: 'Upgrade your wardrobe with our exclusive offer of 30% off on all women’s wear. From chic dresses to trendy tops, find the perfect pieces to express your style at unbeatable prices.'
    },
    { 
        id: 3,
        img: Image3,
        title: '70% off on all Prouducts Sale',
        description: 'Don’t miss out on our incredible sale with up to 70% off on all products. Whether you’re looking for fashion, electronics, or home essentials, now is the perfect time to shop and save big on your favorite items.'
    }
];

const Hero = ({ handleOrderPopup }) => {
    var settings = {
        dots: false,
        arrows:false,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        cssEase: "ease-in-out",
        pauseOnHover: false,
        pauseOnFocus: true,
    };
    
  return (
    <div className='relative overflow-hidden min-h-137.5 sm:min-h-150 bg-gradient-to-br from-slate-200 via-gray-100 to-slate-300 dark:from-gray-900 dark:via-gray-800 dark:to-black
 flex items-center justify-center gap-4 px-4 py-8 dark:text-white duration-200 '>
        {/* background pattern */}
        <div className='h-100 w-150  bg-gray-800/90  absolute -top-1/2 right-100 rounded-3xl rotate-45 z-9 sm:z-0 '></div>      
        {/* hero section  */}
        <div className='container pb-8 sm:pb-0 '>
           <Slider {...settings}>
  {imageList.map((data) => (
    <div key={data.id} className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6">
      
      {/* text section */}
      <div className="flex flex-col justify-center gap-5 text-center sm:text-left order-2 sm:order-1 z-10">
        <h1 data-aos="zoom-out" data-aos-delay="true" data-aos-duration="500" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white leading-tight">
          {data.title}
        </h1>

        <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="500" className="text-gray-600 dark:text-gray-300 max-w-md">
          {data.description}
        </p>

        <div data-aos="zoom-out" data-aos-delay="300" data-aos-duration="500">
          <button onClick={handleOrderPopup} className="bg-gradient-to-r from-slate-700 to-gray-900 text-white px-6 py-3 rounded-lg hover:from-slate-800 hover:to-black transition-all duration-300 shadow-md">
            Order Now
          </button>
        </div>
      </div>

      {/* image section */}
      <div data-aos="zoom-in" data-aos-delay="true" className="flex justify-center order-1 sm:order-2">
        <img
          src={data.img}
          alt="Hero"
          className="w-[70%] sm:w-[60%] lg:w-[50%] h-[260px] sm:h-[320px] lg:h-[360px] object-contain drop-shadow-xl"
        />
      </div>

    </div>
  ))}
</Slider>
        </div> 
    </div>
  )
}

export default Hero