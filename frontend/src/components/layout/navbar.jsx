import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold text-lime-700">
              Lanka Travel Bee
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="/" className="text-gray-700 hover:text-blue-600">Home</a>
            <a href="/tour-packages" className="text-gray-700 hover:text-blue-600">Tours</a>
            <a href="/car-rentals" className="text-gray-700 hover:text-blue-600">Car Rentals</a>
            <a href="/blog" className="text-gray-700 hover:text-blue-600">Blog</a>
            <a href="/about" className="text-gray-700 hover:text-blue-600">About</a>
            <a href="/contact" className="text-gray-700 hover:text-blue-600">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <a href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2">Home</a>
              <a href="/tour-packages" className="text-gray-700 hover:text-blue-600 px-3 py-2">Tours</a>
              <a href="/car-rentals" className="text-gray-700 hover:text-blue-600 px-3 py-2">Car Rentals</a>
              <a href="/blog" className="text-gray-700 hover:text-blue-600 px-3 py-2">Blog</a>
              <a href="/about" className="text-gray-700 hover:text-blue-600 px-3 py-2">About</a>
              <a href="/contact" className="text-gray-700 hover:text-blue-600 px-3 py-2">Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;