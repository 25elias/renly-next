"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaRegHeart, FaRegUser, FaStore, FaXmark } from "react-icons/fa6";
import navItems from "./navItems";
import { MdAir, MdSearch } from "react-icons/md";


const Header = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };
  // Mobile menus for mobile screen
  const MobileMenu = () => {  
    return (
      <div
        className={`md:hidden block
          bg-white text-black mt-10 ${
            isMenuOpen
              ? "fixed top-0 left-0 right-0  py-2 px-8 transition ease-out duration-200 border-t border-gray-200"
              : "hidden"
          }`}
      >
        <ul className="space-y-6 pb-8">
          {navItems.map(({ title, path }) => {
            return (
              <li key={path}>
                <Link href={path}
                onClick={toggleMenu}
                >{title}</Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };
  
  
  // Navigations for wider screens
  return (
    <header className="w-full bg-white">
      <div className="wrapper">
        {/* navbar */}
          <div className="flex items-center justify-between  py-2 text-white">
            <Link href="/" className="text-md text-black tracking-wider font-semibold flex items-center gap-2"><MdAir className="w-8 h-8 text-gray-100  p-1 bg-green-700  rounded-full flex items-center justify-center" />Furniture</Link>
            <div className="flex items-center py-2">
              <ul 
              className="hidden sm:flex gap-3 lg:gap-8 pr-4">
                {navItems.map(({ title, path }) => {
                  return (
                    <li key={path}
                    >
                      <Link href={path}
                      className="text-sm text-black font-medium ">{title}</Link>
                    </li>
                  );
                })}
              </ul>
              
              <div className="hidden md:flex items-center gap-4  md:ml-8">
                  <Link href='/user/signup' className=" text-xs text-gray-900 md:flex items-center gap-1">
                    <MdSearch className='w-6 h-6 text-green-700/90' />
                  </Link>
                  <Link href='/user/signup' className="hidden text-xs text-gray-900 md:flex items-center gap-1">
                    <FaRegHeart className='w-6 h-6 text-green-700/90' />
                  </Link>
                  <Link href='/user/signup' className="hidden text-xs text-gray-900 md:flex items-center gap-1">
                    <FaStore className='w-6 h-6 text-green-700/90' />
                  </Link>
                  <Link href='/user/signup' className="hidden text-xs text-gray-900 md:flex items-center gap-1">
                    <FaRegUser className='w-6 h-6 text-green-700/90' />
                  </Link>
              </div>

              <button onClick={toggleMenu} className="sm:hidden mr-2">
                {!isMenuOpen ? (
                  <FaBars className="w-5 h-5 text-gray-900" />
                ) : (
                  <FaXmark className="w-5 h-5 text-gray-900" />
                )}
              </button>

            </div>
          </div>
          <MobileMenu />
        </div>
    </header>
  );
};

export default Header;
