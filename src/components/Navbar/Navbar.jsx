import React from 'react'
import logo from '../../assets/logo.png'
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from './DarkMode';
const Menu = [
    {
        id: 1,
        name: "Home",       
        link: "/#"
    },
    {
        id: 2,
        name: "Top Rated",
        link: "/#services"
    },
    {
        id: 3,
        name: "Kids Wear",
        link: "/#"   
    },
    {
        id: 4,
        name: "Men's Wear",
        link: "#"
    },
];
const DropdownLinks = [
    {
        id: 1,  
        name: "Trending Products",
        link: "/#"
    },
    {
        id: 2,  
        name: "Best selling",
        link: "/#"
    },
    {
        id: 3,  
        name: "Top Rated",
        link: "/#"  
    },
];
const Navbar = ({handleOrderPopup}) => {
  return (
    <div className='shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40 '>
         {/* upper Navbar    */}
        <div className='bg-primary/40 py-2 '>
            <div className=' container flex justify-between items-center px-4 py-2 shadow-md'>
                <div  >
                    <a href="http://" className='font-bold text-2xl sm:text-2xl flex gap-2'>
                        <img src={logo}alt="logo" className='w-10 ' />
                        Shopsy
                    </a>
                </div>
                {/* search bar  */}
            <div className='flex justify-between items-center gap-4 '>
                    <div className='relative group hidden sm:block'>
                        <input type="text" placeholder="Search products..." 
                        className="w-[200px]  sm:w-[200px] group-hover:w-[300px] transition-all duration-300  rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-1 focus:border-primary" />
                        <IoMdSearch className='text-gray-500 group-hover:text-primary absolute  top-1/2 -translate-y-1/2 right-3 '/>
                    </div>
                {/* order button */}
                <div>
                    <button onClick={handleOrderPopup} className='bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white px-4 py-1 rounded-full flex items-center gap-3 group'> 
                        <span className='group-hover:block hidden transition-all duration-200'>Order</span>
                        <FaCartShopping className='text-xl text-white drop-shadow-sm cursor-pointer'/>
                    </button>
                    {/* Dark Mode switch  */}
                    <div>
                      {/* <DarkMode/>   */}
                    </div>
                </div>
            </div>

            </div>
        </div>
        {/* lower Navbar   */}
        <div data-aos="zoom-in" className='bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300  '>
            <ul className='sm:flex hidden justify-center items-center gap-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 '>
                {
                    Menu.map((data) => (
                        <li   key={data.id} className='px-4 py-2 block hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200'>
                            <a href={data.link} className='  px-4 py-2 block hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200'>{data.name}</a>
                        </li>
                    ))
                }
                {/* simple Dropdown and links */}
                <li className='relative group cursor-pointer '>
                    <a href="#" className='flex items-center gap-2 px-4 py-2  hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200'>
                        Trending Items
                        <span ><FaCaretDown className=' transition-all duration-200 group-hover:rotate-180'/></span>
                    </a>
                    <div className='absolute left-0 top-full mt-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto'>
                        <ul>
                            {DropdownLinks.map((data) => (
                                <li key={data.id} className='px-4 py-2 block hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200'> 
                                    <a href={data.link} 
                                    className='block px-4 py-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200'>
                                        {data.name}
                                        </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar