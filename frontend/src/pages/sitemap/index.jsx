import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const Sitemap = () => {
  const [routes, setRoutes] = useState([
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/destinations', label: 'Destinations' },
    { path: '/packages', label: 'Tour Packages' },
    { path: '/contact', label: 'Contact Us' },
    // Add more routes as needed
  ]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Sitemap</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {routes.map((route) => (
          <div key={route.path} className="bg-white p-4 rounded shadow">
            <Link to={route.path} className="text-blue-600 hover:underline">
              {route.label}
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <p>
          Looking for our sitemap.xml? It's available at{" "}
          <a 
            href="/sitemap.xml" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            /sitemap.xml
          </a>
        </p>
      </div>
    </div>
  );
};

export default Sitemap;