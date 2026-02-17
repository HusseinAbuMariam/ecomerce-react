import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonialData = [
  {
    id: 1,
    name: "John Doe",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.",
  },
  {
    id: 2,
    name: "Jane Smith",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.",
  },
  {
    id: 3,
    name: "John Smith",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.",
  },
  {
    id: 4,
    name: "Emily Davis",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.",
  },
  {
    id: 5,
    name: "Robert Johnson",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.",
  },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="w-full py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12 max-w-lg mx-auto">
          <p className="text-sm text-gray-500 font-bold mb-2">
            What Our Customers are Saying
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900 dark:text-white">
            Testimonials
          </h1>
          <p className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div data-aos="zoom-in">
            <Slider {...settings}>
            {testimonialData.map((item) => (
                <div className="my-6">
                    <div key={item.id} className="px-4">
                        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 flex flex-col items-center text-center relative hover:scale-105 transform transition duration-300">
                            <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 rounded-full mb-4"
                            />
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                            {item.text}
                            </p>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {item.name}
                            </h2>
                        </div>
                    </div>
                </div>
            ))}
            </Slider>
        </div>    
      </div>
    </div>
  );
};

export default Testimonials;
