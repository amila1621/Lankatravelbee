import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Newsletter subscription logic here
    console.log('Subscribing email:', email);
    // Reset field after submission
    setEmail('');
    // Show success message or toast notification
  };
  
  const footerLinks = [
    {
      title: 'Tour Packages',
      links: [
        { text: 'Economy Tours', url: '/tour-packages/economy' },
        { text: 'Value Tours', url: '/tour-packages/value' },
        { text: 'Luxury Tours', url: '/tour-packages/luxury' },
        { text: 'Special Tours', url: '/tour-packages/special' },
        { text: 'Honeymoon Packages', url: '/filtered-tours?type=honeymoon' },
        { text: 'Family Tours', url: '/filtered-tours?type=family' }
      ]
    },
    {
      title: 'Special Experiences',
      links: [
        { text: 'Wellness Program', url: '/special-tours/wellness' },
        { text: 'Podi Ride', url: '/special-tours/podi-ride' },
        { text: 'Food Tour', url: '/special-tours/food-tour' },
        { text: 'All Special Tours', url: '/special-tours' }
      ]
    },
    {
      title: 'Car Rentals',
      links: [
        { text: 'Economy Cars', url: '/car-rentals?category=Car' },
        { text: 'Luxury Cars', url: '/car-rentals?category=Luxury_Car' },
        { text: 'Vans', url: '/car-rentals?category=Van' },
        { text: 'Buses', url: '/car-rentals?category=Bus' }
      ]
    },
    {
      title: 'Destinations',
      links: [
        { text: 'Colombo', url: '/filtered-tours?destination=colombo' },
        { text: 'Kandy', url: '/filtered-tours?destination=kandy' },
        { text: 'Sigiriya', url: '/filtered-tours?destination=sigiriya' },
        { text: 'Yala', url: '/filtered-tours?destination=yala' },
        { text: 'Ella', url: '/filtered-tours?destination=ella' },
        { text: 'Mirissa', url: '/filtered-tours?destination=mirissa' }
      ]
    },
    {
      title: 'Company',
      links: [
        { text: 'About Us', url: '/about' },
        { text: 'Contact', url: '/contact' },
        { text: 'Blog', url: '/blog' },
        { text: 'Terms & Conditions', url: '/terms-and-conditions' },
        { text: 'Privacy Policy', url: '/privacy-policy' },
        { text: 'Sitemap', url: '/sitemap' }
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white">
      {/* Newsletter Section */}
      <div className="container mx-auto px-4 py-12 border-b border-gray-700/30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-lg">
            <h3 className="text-2xl font-bold mb-2 text-white">Join Our Newsletter</h3>
            <p className="text-gray-300">Stay updated with our latest offers, travel tips, and exclusive deals.</p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full md:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="bg-gray-800/50 text-white px-4 py-3 rounded-l-md w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] border border-gray-700"
            />
            <button 
              type="submit" 
              className="bg-[var(--primary-color)] hover:bg-[var(--primary-color)]/90 transition-colors text-white font-medium px-6 rounded-r-md"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12 py-16">
          {/* Company info */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-6">
              <img 
                src="/src/assets/images/Travel_Bee_Logo_TRANSPARENT.png" 
                alt="Lanka Travel Bee" 
                className="h-14" 
              />
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              Lanka Travel Bee offers personalized travel experiences in Sri Lanka. 
              From cultural tours to wildlife safaris and beach getaways, we create 
              memorable journeys tailored to your preferences.
            </p>
            <div className="flex space-x-4 mb-6">
              {['facebook', 'instagram', 'twitter', 'youtube'].map(platform => (
                <a 
                  key={platform} 
                  href="#" 
                  className="bg-gray-800/50 hover:bg-[var(--primary-color)] transition-colors p-2.5 rounded-full text-gray-300 hover:text-white"
                  aria-label={platform}
                >
                  {platform === 'facebook' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C18.34 21.21 22 17.06 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                    </svg>
                  )}
                  {platform === 'instagram' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C14.717 2 15.056 2.01 16.122 2.06C17.187 2.11 17.912 2.277 18.55 2.525C19.21 2.779 19.766 3.123 20.322 3.678C20.8305 4.1779 21.224 4.78259 21.475 5.45C21.722 6.087 21.89 6.813 21.94 7.878C21.987 8.944 22 9.283 22 12C22 14.717 21.99 15.056 21.94 16.122C21.89 17.187 21.722 17.912 21.475 18.55C21.2247 19.2178 20.8311 19.8226 20.322 20.322C19.822 20.8303 19.2173 21.2238 18.55 21.475C17.913 21.722 17.187 21.89 16.122 21.94C15.056 21.987 14.717 22 12 22C9.283 22 8.944 21.99 7.878 21.94C6.813 21.89 6.088 21.722 5.45 21.475C4.78233 21.2245 4.17753 20.8309 3.678 20.322C3.16941 19.8222 2.77593 19.2175 2.525 18.55C2.277 17.913 2.11 17.187 2.06 16.122C2.013 15.056 2 14.717 2 12C2 9.283 2.01 8.944 2.06 7.878C2.11 6.812 2.277 6.088 2.525 5.45C2.77524 4.78218 3.1688 4.17732 3.678 3.678C4.17767 3.16923 4.78243 2.77573 5.45 2.525C6.088 2.277 6.812 2.11 7.878 2.06C8.944 2.013 9.283 2 12 2ZM12 7C10.6739 7 9.40215 7.52678 8.46447 8.46447C7.52678 9.40215 7 10.6739 7 12C7 13.3261 7.52678 14.5979 8.46447 15.5355C9.40215 16.4732 10.6739 17 12 17C13.3261 17 14.5979 16.4732 15.5355 15.5355C16.4732 14.5979 17 13.3261 17 12C17 10.6739 16.4732 9.40215 15.5355 8.46447C14.5979 7.52678 13.3261 7 12 7ZM18.5 6.75C18.5 6.41848 18.3683 6.10054 18.1339 5.86612C17.8995 5.6317 17.5815 5.5 17.25 5.5C16.9185 5.5 16.6005 5.6317 16.3661 5.86612C16.1317 6.10054 16 6.41848 16 6.75C16 7.08152 16.1317 7.39946 16.3661 7.63388C16.6005 7.8683 16.9185 8 17.25 8C17.5815 8 17.8995 7.8683 18.1339 7.63388C18.3683 7.39946 18.5 7.08152 18.5 6.75ZM12 9C12.7956 9 13.5587 9.31607 14.1213 9.87868C14.6839 10.4413 15 11.2044 15 12C15 12.7956 14.6839 13.5587 14.1213 14.1213C13.5587 14.6839 12.7956 15 12 15C11.2044 15 10.4413 14.6839 9.87868 14.1213C9.31607 13.5587 9 12.7956 9 12C9 11.2044 9.31607 10.4413 9.87868 9.87868C10.4413 9.31607 11.2044 9 12 9Z" />
                    </svg>
                  )}
                  {platform === 'twitter' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.33 10.5C3.62 10.5 2.96 10.3 2.38 10V10.03C2.38 12.11 3.86 13.85 5.82 14.24C5.19 14.41 4.53 14.44 3.89 14.31C4.16 15.15 4.68 15.89 5.39 16.42C6.1 16.95 6.97 17.24 7.87 17.24C6.2 18.59 4.09 19.35 1.9 19.35C1.56 19.35 1.22 19.33 0.88 19.29C3.07 20.69 5.63 21.5 8.37 21.5C16 21.5 20.17 15.16 20.17 9.67C20.17 9.47 20.17 9.28 20.16 9.09C21 8.4 21.74 7.54 22.33 6.57L22.46 6Z" />
                    </svg>
                  )}
                  {platform === 'youtube' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 15L15.19 12L10 9V15ZM21.56 7.17C21.69 7.64 21.78 8.27 21.84 9.07C21.91 9.87 21.94 10.56 21.94 11.16L22 12C22 14.19 21.84 15.8 21.56 16.83C21.31 17.73 20.73 18.31 19.83 18.56C19.36 18.69 18.5 18.78 17.18 18.84C15.88 18.91 14.69 18.94 13.59 18.94L12 19C7.81 19 5.2 18.84 4.17 18.56C3.27 18.31 2.69 17.73 2.44 16.83C2.31 16.36 2.22 15.73 2.16 14.93C2.09 14.13 2.06 13.44 2.06 12.84L2 12C2 9.81 2.16 8.2 2.44 7.17C2.69 6.27 3.27 5.69 4.17 5.44C4.64 5.31 5.5 5.22 6.82 5.16C8.12 5.09 9.31 5.06 10.41 5.06L12 5C16.19 5 18.8 5.16 19.83 5.44C20.73 5.69 21.31 6.27 21.56 7.17Z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold mb-5 text-white">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-gray-800/50 p-2 rounded-md mr-4">
                  <svg className="w-5 h-5 text-[var(--primary-color)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-300">123 Travel Street</p>
                  <p className="text-gray-300">Colombo, Sri Lanka</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-gray-800/50 p-2 rounded-md mr-4">
                  <svg className="w-5 h-5 text-[var(--primary-color)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-300">+94 11 234 5678</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-gray-800/50 p-2 rounded-md mr-4">
                  <svg className="w-5 h-5 text-[var(--primary-color)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-300">info@lankatravelbee.com</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="lg:col-span-5">
            <h3 className="text-lg font-bold mb-5 text-white">Explore Our Services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {footerLinks.slice(0, 3).map((section, index) => (
                <div key={index}>
                  <h4 className="text-white font-medium mb-3">{section.title}</h4>
                  <ul className="space-y-2">
                    {section.links.slice(0, 4).map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link 
                          to={link.url} 
                          className="text-gray-400 hover:text-[var(--primary-color)] transition-colors text-sm flex items-center"
                        >
                          <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9.29 15.88L13.17 12 9.29 8.12a.996.996 0 111.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 01-1.41 0c-.38-.39-.39-1.03 0-1.42z" />
                          </svg>
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Payment methods and certification badges */}
        {/* <div className="border-t border-gray-700/30 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="text-white font-medium mb-4 text-center md:text-left">We Accept</h4>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {['Visa', 'Mastercard', 'PayPal', 'American Express'].map(card => (
                  <div key={card} className="bg-gray-800/50 p-2 rounded-md h-10 w-16 flex items-center justify-center text-white text-xs">
                    {card}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4 text-center md:text-left">Certified By</h4>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {['SLTDA', 'TrustPilot'].map(cert => (
                  <div key={cert} className="bg-gray-800/50 p-2 rounded-md h-10 w-32 flex items-center justify-center text-white text-xs">
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
         */}
        {/* Copyright */}
        <div className="border-t border-gray-700/30 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Lanka Travel Bee. All rights reserved.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              {['Terms & Conditions', 'Privacy Policy', 'Cookie Policy', 'Sitemap'].map((item, i) => (
                <Link 
                  key={i}
                  to={`/${item.toLowerCase().replace(/[&\s]+/g, '-')}`}
                  className="text-gray-400 hover:text-[var(--primary-color)] text-sm transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;