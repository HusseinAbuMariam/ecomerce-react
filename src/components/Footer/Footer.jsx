import React from 'react'
import logo from '../../assets/logo.png'
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt
} from "react-icons/fa";

const FooterLinks = [
  { title: 'Home', link: '/#' },
  { title: 'About', link: '/#about' },
  { title: 'Contact', link: '/#contact' },
  { title: 'Blog', link: '/#blog' },
];

const Footer = () => {
  return (
    <div className="bg-gray-900 text-white py-12 mt-16">
      <div className="container mx-auto px-4">
        <div data-aos="zoom-in" className='grid md:grid-cols-3 gap-10'>
          {/* Company Info */}
          <div className='px-4'>
            <h1 className='text-2xl font-bold mb-4 flex items-center gap-3'>
              <img src={logo} alt="Shopsy Logo" className="w-8 h-8" />
              Shopsy
            </h1>
            <p className="text-gray-300">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure accusamus, excepturi fugiat ullam laboriosam provident facere eveniet sit itaque nostrum natus nesciunt asperiores.
            </p>
          </div>

          {/* Important Links */}
          <div className='grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10 gap-6'>
            <div className='px-4'>
              <h2 className='text-lg font-bold mb-3 text-white'>Important Links</h2>
              <ul className='flex flex-col gap-2'>
                {FooterLinks.map((link) => (
                  <li key={link.title} className='cursor-pointer text-gray-300 hover:text-blue-500 transition duration-300'>
                    {link.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Contact */}
            <div className='px-4'>
              <h2 className='text-lg font-bold mb-3 text-white'>Connect With Us</h2>
              <div className="flex items-center gap-4 mb-6">
                <a href="#" className="hover:text-pink-500 transition duration-300">
                  <FaInstagram className='text-2xl'/>
                </a>
                <a href="#" className="hover:text-blue-600 transition duration-300">
                  <FaFacebook className='text-2xl'/>
                </a>
                <a href="#" className="hover:text-blue-400 transition duration-300">
                  <FaLinkedin className='text-2xl'/>
                </a>
              </div>

              <div className='space-y-3 text-gray-300'>
                <div className='flex items-center gap-3'>
                  <FaLocationArrow />
                  <p>palestine, Gaza Strip</p>
                </div>
                <div className='flex items-center gap-3'>
                  <FaMobileAlt/>
                  <p>+970567890985</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
