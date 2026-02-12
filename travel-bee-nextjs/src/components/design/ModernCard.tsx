'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ModernCardProps {
  title: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
  variant?: 'glass' | 'gradient' | 'modern' | 'floating';
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

const ModernCard: React.FC<ModernCardProps> = ({
  title,
  description,
  image,
  icon,
  variant = 'modern',
  size = 'md',
  interactive = true,
  className = '',
  children,
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: 'p-4 min-h-[200px]',
    md: 'p-6 min-h-[280px]',
    lg: 'p-8 min-h-[350px]'
  };

  const variantClasses = {
    glass: 'glass-effect border-white/20 text-white',
    gradient: 'gradient-bg-primary text-white',
    modern: 'card-modern bg-white text-gray-900',
    floating: 'bg-white shadow-elevation-3 hover:shadow-elevation-3 animate-float'
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cardRef.current && interactive) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePosition({ x, y });
      }
    };

    const card = cardRef.current;
    if (card && interactive) {
      card.addEventListener('mousemove', handleMouseMove);
      return () => card.removeEventListener('mousemove', handleMouseMove);
    }
  }, [interactive]);

  const cardContent = (
    <div
      ref={cardRef}
      className={`
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${interactive ? 'cursor-pointer transform transition-all duration-300 hover-lift' : ''}
        ${className}
        relative overflow-hidden rounded-xl group
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      role={onClick ? 'button' : 'article'}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      style={
        interactive && isHovered
          ? {
              background: variant === 'glass' 
                ? `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.1), transparent 40%)`
                : undefined,
            }
          : undefined
      }
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern
            id="grid-pattern"
            x="0"
            y="0"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      {/* Hover Glow Effect */}
      <AnimatePresence>
        {isHovered && interactive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Image Section */}
      {image && (
        <div className="relative mb-4 overflow-hidden rounded-lg">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      {/* Icon Section */}
      {icon && !image && (
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-full bg-primary/10 text-primary animate-pulse-glow">
            {icon}
          </div>
        </div>
      )}

      {/* Content Section */}
      <div className="relative z-10">
        <motion.h3
          className={`font-bold mb-3 ${size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-xl' : 'text-lg'}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {title}
        </motion.h3>

        <motion.p
          className={`text-opacity-80 mb-4 ${
            variant === 'glass' || variant === 'gradient' 
              ? 'text-white/80' 
              : 'text-gray-600'
          } ${size === 'lg' ? 'text-base' : 'text-sm'}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {description}
        </motion.p>

        {/* Children Content */}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {children}
          </motion.div>
        )}
      </div>

      {/* Interactive Indicator */}
      {interactive && onClick && (
        <motion.div
          className="absolute bottom-4 right-4"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            variant === 'glass' || variant === 'gradient'
              ? 'bg-white/20 text-white'
              : 'bg-primary/10 text-primary'
          }`}>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </motion.div>
      )}

      {/* Shimmer Effect on Hover */}
      <AnimatePresence>
        {isHovered && interactive && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  );

  return cardContent;
};

export default ModernCard;