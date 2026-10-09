'use client';
import React from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

interface FloatingQuoteButtonProps {
  tourSlug?: string;
  tourTitle?: string;
  className?: string;
  position?: 'fixed' | 'absolute';
}

const FloatingQuoteButton: React.FC<FloatingQuoteButtonProps> = ({
  tourSlug,
  tourTitle,
  className = '',
  position = 'fixed'
}) => {
  const baseUrl = '/request-quote';
  const queryParams = tourSlug && tourTitle 
    ? `?tour=${encodeURIComponent(tourSlug)}&name=${encodeURIComponent(tourTitle)}`
    : '';

  return (
    <Link
      href={`${baseUrl}${queryParams}`}
      className={`
        ${position === 'fixed' ? 'fixed' : 'absolute'}
        bottom-6 right-6 
        bg-gradient-to-r from-lime-600 to-lime-700 
        hover:from-lime-700 hover:to-lime-800 
        text-white 
        rounded-full 
        px-6 py-4 
        shadow-lg 
        hover:shadow-xl 
        transition-all 
        duration-300 
        transform 
        hover:scale-105 
        z-50
        flex 
        items-center 
        gap-2
        font-semibold
        group
        ${className}
      `}
    >
      <MessageCircle className="w-5 h-5 group-hover:animate-bounce" />
      <span className="hidden sm:inline">Get a Free Quote</span>
      <span className="sm:hidden">Free Quote</span>
    </Link>
  );
};

export default FloatingQuoteButton;