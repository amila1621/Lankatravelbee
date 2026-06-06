'use client';
import { useState, useEffect } from 'react';
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';
import { IoIosArrowDown } from 'react-icons/io';
import { logoImage, logoTransparent } from '../common/LogoAssets'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  // Handle scroll effect
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setActiveSubmenu(null);
  }, [pathname]);

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setActiveSubmenu(null);
    }
  };

  const toggleSubmenu = (menu) => {
    if (activeSubmenu === menu) {
      setActiveSubmenu(null);
    } else {
      setActiveSubmenu(menu);
    }
  };

  const navItems = [
    { 
      name: 'Home', 
      path: '/' 
    },
    { 
      name: 'Tour Packages', 
      path: '/tour-packages',
      submenu: [
        { name: 'Economy Tours', path: '/tour-packages/economy' },
        { name: 'Value Tours', path: '/tour-packages/value' },
        { name: 'Luxury Tours', path: '/tour-packages/luxury' },
        { name: 'Special Tours', path: '/tour-packages/special' },
        { name: 'All Tours', path: '/tour-packages' }
      ]
    },
    { 
      name: 'Special Experiences', 
      path: '/special-tours',
      submenu: [
        { name: 'Wellness Program', path: '/special-tours/wellness' },
        { name: 'Podi Ride', path: '/special-tours/podi-ride' },
        { name: 'Food Tour', path: '/special-tours/food-tour' },
        { name: 'Course Excursion', path: '/special-tours/course-excursion' },
        { name: 'All Special Tours', path: '/special-tours' }
      ]
    },
    { name: 'Rent a Car', path: '/car-rentals' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Info Bar */}
      {/* <div className="bg-[#5b8e2d] text-white py-2 w-full">
        <div className="container mx-auto px-4">
          <div className="flex justify-between">
            <div className="flex items-center">
              <FaPhone className="mr-2" size={14} />
              <a href="tel:+94774087251" className="text-white text-sm hover:text-[#dafb90]">+94 77 4087 251</a>
            </div>
            <div className="flex items-center">
              <FaEnvelope className="mr-2" size={14} />
              <a href="mailto:info@lankatravelbee.com" className="text-white text-sm hover:text-[#dafb90]">info@lankatravelbee.com</a>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Navigation */}
        <header className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#5b8e2d] shadow-md py-3' : 'bg-transparent py-3 text-[#5b8e2d]'
        }`}>
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
          {/* Logo */}
                <Link href="/" className="z-[60] relative">
                  <img 
                  src={logoImage.src || logoImage} 
                  alt="Lanka Travel Bee" 
                  className="h-10"
                  onError={(e) => {
                    e.target.src = logoTransparent.src || logoTransparent;
                  }}
                  />
                </Link>

                {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center">
              <ul className="flex space-x-1">
                {navItems.map((item, index) => (
                  <li key={index} className="relative group">
                    <Link 
                      href={item.path}
                      className={`px-4 py-2 font-medium transition-colors rounded-md inline-block ${
                        pathname === item.path
                          ? 'text-black' 
                          : scrolled 
                            ? 'text-white hover:text-[#5b8e2d] hover:bg-gray-100' 
                            : 'text-white hover:text-white hover:bg-white/20'
                      }`}
                    >
                      {item.name}
                      {item.submenu && (
                        <svg 
                          className={`inline-block ml-1 w-4 h-4 ${scrolled ? 'text-gray-500' : 'text-white'}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24" 
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </Link>
                    
                    {/* Dropdown for desktop */}
                              {item.submenu && (
                                <div className="absolute left-0 mt-1 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50">
                                <div className="py-2">
                                  {item.submenu.map((subItem, subIndex) => (
                                  <Link
                                    key={subIndex}
                                    href={subItem.path}
                                    className={`block px-4 py-2 text-sm ${
                                    pathname === subItem.path
                                      ? 'text-black bg-[#dafb90]/30' 
                                      : 'text-gray-700 hover:text-black hover:bg-[#dafb90]/20'
                                    }`}
                                  >
                                    {subItem.name}
                                  </Link>
                                  ))}
                                </div>
                                </div>
                              )}
                              </li>
                            ))}
                            </ul>
                            
                            {/* CTA Button */}
              <Link
                href="/request-quote"
                className="ml-6 px-6 py-2 bg-[#5b8e2d] hover:bg-[#4a7824] text-white font-medium rounded-full transition-colors shadow-md"
              >
                Request Free Quote
              </Link>
            </nav>

            {/* Mobile menu button */}
                  <button 
                    onClick={toggleMobileMenu}
                    className="md:hidden z-[60] p-2 rounded-md focus:outline-none relative"
                    aria-label="Toggle menu"
                  >
                    {isOpen ? (
                    <svg 
                      className="w-6 h-6 text-[#5b8e2d]" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    ) : (
                    <svg 
                      className={`w-6 h-6 ${scrolled ? 'text-white' : 'text-[#5b8e2d]'}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    )}
                  </button>

                  {/* Mobile Menu */}
            <div 
              className={`fixed inset-0 bg-white z-[50] transform transition-transform duration-300 ease-in-out ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
              } md:hidden`}
            >
              <div className="flex flex-col h-full pt-20 pb-6 px-4 overflow-y-auto">
                <ul className="space-y-2">
                  {navItems.map((item, index) => (
                    <li key={index}>
                      {item.submenu ? (
                        <div>
                          <button
                            onClick={() => toggleSubmenu(item.name)}
                            className="flex items-center justify-between w-full px-4 py-3 text-gray-800 font-medium rounded-md hover:bg-gray-100"
                          >
                            {item.name}
                            <svg 
                              className={`w-5 h-5 transition-transform duration-200 ${
                                activeSubmenu === item.name ? 'transform rotate-180' : ''
                              }`} 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24" 
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          
                          {/* Mobile Submenu */}
                          <div 
                            className={`mt-1 ml-4 space-y-1 transition-all duration-300 ${
                              activeSubmenu === item.name ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                            }`}
                          >
                            {item.submenu.map((subItem, subIndex) => (
                              <Link
                                key={subIndex}
                                href={subItem.path}
                                className={`block px-4 py-2 text-sm rounded-md ${
                                  pathname === subItem.path
                                    ? 'text-[#5b8e2d] bg-[#dafb90]/30' 
                                    : 'text-gray-600 hover:text-[#5b8e2d] hover:bg-[#dafb90]/20'
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          href={item.path}
                          className={`block px-4 py-3 rounded-md font-medium ${
                            pathname === item.path
                              ? 'text-[#5b8e2d] bg-[#dafb90]/30' 
                              : 'text-gray-800 hover:text-[#5b8e2d] hover:bg-[#dafb90]/20'
                          }`}
                        >
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                
                {/* Mobile CTA Button */}
                <div className="mt-8 px-4">
                  <Link
                    href="/request-quote"
                    className="block w-full py-3 bg-[#5b8e2d] hover:bg-[#4a7824] text-white font-medium text-center rounded-full transition-colors shadow-md"
                  >
                    Request Free Quote
                  </Link>
                </div>
                
                {/* Contact info for mobile */}
                <div className="mt-8 px-4 py-6 bg-gray-50 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Contact Us</h3>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <svg className="w-5 h-5 text-[#5b8e2d] mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-gray-600">+94 77 4087 251</span>
                    </div>
                    <div className="flex items-start">
                      <svg className="w-5 h-5 text-[#5b8e2d] mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-600">info@lankatravelbee.com</span>
                    </div>
                  </div>
                </div>
                
                {/* Social Links for mobile */}
                <div className="mt-6 px-4 flex justify-center space-x-4">
                  <a href="https://www.facebook.com/lankatravelbee" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#5b8e2d] transition-colors" aria-label="Facebook">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C18.34 21.21 22 17.06 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/lankatravelbee" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#5b8e2d] transition-colors" aria-label="Instagram">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C14.717 2 15.056 2.01 16.122 2.06C17.187 2.11 17.912 2.277 18.55 2.525C19.21 2.779 19.766 3.123 20.322 3.678C20.8305 4.1779 21.224 4.78259 21.475 5.45C21.722 6.087 21.89 6.813 21.94 7.878C21.987 8.944 22 9.283 22 12C22 14.717 21.99 15.056 21.94 16.122C21.89 17.187 21.722 17.912 21.475 18.55C21.2247 19.2178 20.8311 19.8226 20.322 20.322C19.822 20.8303 19.2173 21.2238 18.55 21.475C17.913 21.722 17.187 21.89 16.122 21.94C15.056 21.987 14.717 22 12 22C9.283 22 8.944 21.99 7.878 21.94C6.813 21.89 6.088 21.722 5.45 21.475C4.78233 21.2245 4.17753 20.8309 3.678 20.322C3.16941 19.8222 2.77593 19.2175 2.525 18.55C2.277 17.913 2.11 17.187 2.06 16.122C2.013 15.056 2 14.717 2 12C2 9.283 2.01 8.944 2.06 7.878C2.11 6.812 2.277 6.088 2.525 5.45C2.77524 4.78218 3.1688 4.17732 3.678 3.678C4.17767 3.16923 4.78243 2.77573 5.45 2.525C6.088 2.277 6.812 2.11 7.878 2.06C8.944 2.013 9.283 2 12 2ZM12 7C10.6739 7 9.40215 7.52678 8.46447 8.46447C7.52678 9.40215 7 10.6739 7 12C7 13.3261 7.52678 14.5979 8.46447 15.5355C9.40215 16.4732 10.6739 17 12 17C13.3261 17 14.5979 16.4732 15.5355 15.5355C16.4732 14.5979 17 13.3261 17 12C17 10.6739 16.4732 9.40215 15.5355 8.46447C14.5979 7.52678 13.3261 7 12 7Z" />
                    </svg>
                  </a>
                  <a href="https://www.twitter.com/lankatravelbee" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#5b8e2d] transition-colors" aria-label="Twitter">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.33 10.5C3.62 10.5 2.96 10.3 2.38 10V10.03C2.38 12.11 3.86 13.85 5.82 14.24C5.19 14.41 4.53 14.44 3.89 14.31C4.16 15.15 4.68 15.89 5.39 16.42C6.1 16.95 6.97 17.24 7.87 17.24C6.2 18.59 4.09 19.35 1.9 19.35C1.56 19.35 1.22 19.33 0.88 19.29C3.07 20.69 5.63 21.5 8.37 21.5C16 21.5 20.17 15.16 20.17 9.67C20.17 9.47 20.17 9.28 20.16 9.09C21 8.4 21.74 7.54 22.33 6.57L22.46 6Z" />
                    </svg>
                  </a>
                  <a href="https://www.youtube.com/lankatravelbee" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#5b8e2d] transition-colors" aria-label="YouTube">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 15L15.19 12L10 9V15ZM21.56 7.17C21.69 7.64 21.78 8.27 21.84 9.07C21.91 9.87 21.94 10.56 21.94 11.16L22 12C22 14.19 21.84 15.8 21.56 16.83C21.31 17.73 20.73 18.31 19.83 18.56C19.36 18.69 18.5 18.78 17.18 18.84C15.88 18.91 14.69 18.94 13.59 18.94L12 19C7.81 19 5.2 18.84 4.17 18.56C3.27 18.31 2.69 17.73 2.44 16.83C2.31 16.36 2.22 15.73 2.16 14.93C2.09 14.13 2.06 13.44 2.06 12.84L2 12C2 9.81 2.16 8.2 2.44 7.17C2.69 6.27 3.27 5.69 4.17 5.44C4.64 5.31 5.5 5.22 6.82 5.16C8.12 5.09 9.31 5.06 10.41 5.06L12 5C16.19 5 18.8 5.16 19.83 5.44C20.73 5.69 21.31 6.27 21.56 7.17Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;