'use client';
import React from 'react';
import Link from "next/link";
import { usePathname } from 'next/navigation';

/**
 * Breadcrumb component for navigation
 * @param {Object} props - Component props
 * @param {string} props.title - Current page title (optional, will use automatic detection if not provided)
 * @param {Array} props.items - Custom breadcrumb items (optional, will use automatic detection from URL if not provided)
 * @param {string} props.bgColor - Background color class (optional)
 * @param {string} props.textColor - Text color class (optional)
 * @param {boolean} props.showBackground - Whether to show background or not (optional, default: true)
 */
const Breadcrumb = ({ 
  title, 
  items, 
  bgColor = 'bg-gray-100', 
  textColor = 'text-gray-700',
  showBackground = true
}) => {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(segment => segment !== '');
  
  // If no custom items are provided, generate them from URL
  const breadcrumbItems = items || pathSegments.map((segment, index) => {
    const formattedSegment = segment
      .replace(/-/g, ' ')
      .replace(/\b\w/g, char => char.toUpperCase());
    
    const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
    
    return {
      name: formattedSegment,
      path
    };
  });
  
  // Use provided title or generate from the last URL segment
  const currentPageTitle = title || (
    breadcrumbItems.length > 0 ? breadcrumbItems[breadcrumbItems.length - 1].name : 'Home'
  );

return (
    <div className={`${showBackground ? bgColor : ''} py-4 mt-[60px] md:mt-[80px] rounded-lg`}>
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="font-bold text-black mb-2 md:mb-0 text-2xl">{currentPageTitle}</div>
                
                <nav className="flex" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        <li className="inline-flex items-center">
                            <Link href="/" className={`inline-flex items-center text-sm ${textColor} hover:text-primary`}>
                                <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                                </svg>
                                Home
                            </Link>
                        </li>
                        
                        {breadcrumbItems.map((item, index) => (
                            <li key={index}>
                                <div className="flex items-center">
                                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"></path>
                                    </svg>
                                    {index === breadcrumbItems.length - 1 ? (
                                        <span className={`ml-1 text-sm font-medium ${textColor}`}>{item.name}</span>
                                    ) : (
                                        <Link 
                                            href={item.path} 
                                            className={`ml-1 text-sm ${textColor} hover:text-primary`}
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                </nav>
            </div>
        </div>
    </div>
);
};

export default Breadcrumb;
