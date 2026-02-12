'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ModernCard from './ModernCard';

const DesignShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const designElements = [
    {
      id: 1,
      title: 'Glassmorphism Cards',
      description: 'Modern glass-like effects with backdrop blur and transparency.',
      category: 'effects',
      variant: 'glass' as const,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Gradient Animations',
      description: 'Beautiful animated gradients that shift and flow smoothly.',
      category: 'animations',
      variant: 'gradient' as const,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Floating Elements',
      description: 'Subtle floating animations that add life to your interface.',
      category: 'animations',
      variant: 'floating' as const,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Interactive Hover States',
      description: 'Responsive hover effects that provide immediate user feedback.',
      category: 'interactions',
      variant: 'modern' as const,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
      )
    },
    {
      id: 5,
      title: 'Advanced Shadows',
      description: 'Layered shadows that create depth and dimension in your designs.',
      category: 'effects',
      variant: 'modern' as const,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )
    },
    {
      id: 6,
      title: 'Responsive Grid Layouts',
      description: 'Adaptive grid systems that work beautifully on all screen sizes.',
      category: 'layout',
      variant: 'glass' as const,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      )
    }
  ];

  const categories = [
    { id: 'all', label: 'All', count: designElements.length },
    { id: 'effects', label: 'Effects', count: designElements.filter(item => item.category === 'effects').length },
    { id: 'animations', label: 'Animations', count: designElements.filter(item => item.category === 'animations').length },
    { id: 'interactions', label: 'Interactions', count: designElements.filter(item => item.category === 'interactions').length },
    { id: 'layout', label: 'Layout', count: designElements.filter(item => item.category === 'layout').length }
  ];

  const filteredElements = selectedCategory === 'all' 
    ? designElements 
    : designElements.filter(item => item.category === selectedCategory);

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold gradient-text mb-4"
          >
            Frontend Design Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Explore modern design patterns, animations, and interactive elements
          </motion.p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                px-6 py-3 rounded-full font-semibold transition-all duration-300 focus-visible-ring
                ${selectedCategory === category.id
                  ? 'bg-primary text-white shadow-colored'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-elevation-1 hover:shadow-elevation-2'
                }
              `}
            >
              {category.label} 
              <span className="ml-2 text-sm opacity-75">({category.count})</span>
            </motion.button>
          ))}
        </div>

        {/* Design Elements Grid */}
        <motion.div
          layout
          className="grid-auto-fit"
        >
          {filteredElements.map((element, index) => (
            <motion.div
              key={element.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100
              }}
            >
              <ModernCard
                title={element.title}
                description={element.description}
                icon={element.icon}
                variant={element.variant}
                size="md"
                interactive
                onClick={() => {
                  console.log(`Clicked on: ${element.title}`);
                }}
              >
                <div className="flex items-center gap-3">
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-medium
                    ${element.variant === 'glass' || element.variant === 'gradient'
                      ? 'bg-white/20 text-white'
                      : 'bg-primary/10 text-primary'
                    }
                  `}>
                    {element.category}
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent" />
                </div>
              </ModernCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Advanced Features Showcase */}
        <div className="mt-20">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12 gradient-text"
          >
            Advanced UI Features
          </motion.h3>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Glassmorphism Demo */}
            <div className="relative p-8 rounded-2xl overflow-hidden min-h-[300px] bg-gradient-to-br from-blue-500 to-purple-600">
              <div className="absolute inset-0 bg-[url('/images/blog-inner.avif')] bg-cover bg-center opacity-20" />
              <div className="relative z-10">
                <div className="glass-effect rounded-xl p-6 animate-slide-in-up">
                  <h4 className="text-2xl font-bold text-white mb-4">Glassmorphism Effect</h4>
                  <p className="text-white/80 mb-6">
                    Beautiful frosted glass effects with backdrop filters and subtle transparency.
                  </p>
                  <button className="btn-glass">
                    Explore More →
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Elements Demo */}
            <div className="bg-white rounded-2xl p-8 shadow-elevation-2 hover-lift">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Interactive Elements</h4>
              <p className="text-gray-600 mb-6">
                Responsive components with smooth transitions and micro-interactions.
              </p>
              
              <div className="space-y-4">
                <button className="btn-primary w-full">Primary Button</button>
                <button className="btn-secondary w-full">Secondary Button</button>
                
                <div className="border-animated rounded-lg p-4 bg-gradient-to-r from-primary/5 to-primary/10">
                  <p className="text-sm text-gray-700">Animated border element</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Optimized for performance with CSS-in-JS and hardware acceleration
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignShowcase;