'use client';
import React, { useState, useEffect } from 'react';
import Link from "next/link";
import { usePathname } from 'next/navigation'; 
import Navbar from './navbar';
// Import GTM utility if needed for header-specific events
// import { pushEvent } from '@/utils/gtm';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMobileMenuOpen(false);
    setActiveSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Define mainMenuItems which was missing
  const mainMenuItems = [
    { 
      label: 'Home', 
      path: '/' 
    },
    { 
      label: 'Tour Packages', 
      path: '/tour-packages',
      submenu: [
        { label: 'Economy Tours', path: '/tour-packages/economy' },
        { label: 'Value Tours', path: '/tour-packages/value' },
        { label: 'Luxury Tours', path: '/tour-packages/luxury' },
        { label: 'Special Tours', path: '/special-tours' }
      ]
    },
    { 
      label: 'Car Rentals', 
      path: '/car-rentals'
    },
    { 
      label: 'Blog', 
      path: '/blog' 
    },
    { 
      label: 'About', 
      path: '/about' 
    },
    { 
      label: 'Contact', 
      path: '/contact' 
    }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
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

  return (
    <>
      {/* Navbar Integration */}
      <Navbar />
    </>
  );
};

export default Header;