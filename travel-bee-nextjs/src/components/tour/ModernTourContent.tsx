'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Tour {
  id: string;
  title: string;
  description: string;
  itinerary?: string;
  inclusions?: string;
  exclusions?: string;
  additional_info?: string;
  days?: string[];
}

interface ModernTourContentProps {
  tour: Tour;
}

interface ContentSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string | string[];
  color: string;
}

const ModernTourContent: React.FC<ModernTourContentProps> = ({ tour }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  const contentSections: ContentSection[] = [
    {
      id: 'overview',
      title: 'Overview',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      content: tour.description,
      color: 'blue'
    },
    {
      id: 'itinerary',
      title: 'Itinerary',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      content: tour.itinerary || '',
      color: 'green'
    },
    {
      id: 'inclusions',
      title: 'Included',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      content: tour.inclusions || '',
      color: 'green'
    },
    {
      id: 'exclusions',
      title: 'Not Included',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      content: tour.exclusions || '',
      color: 'red'
    },
    {
      id: 'additional',
      title: 'Important Info',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      content: tour.additional_info || '',
      color: 'orange'
    }
  ].filter(section => section.content);

  const getColorClasses = (color: string, variant: 'bg' | 'text' | 'border') => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        text: 'text-blue-600',
        border: 'border-blue-200'
      },
      green: {
        bg: 'bg-green-50',
        text: 'text-green-600',
        border: 'border-green-200'
      },
      red: {
        bg: 'bg-red-50',
        text: 'text-red-600',
        border: 'border-red-200'
      },
      orange: {
        bg: 'bg-orange-50',
        text: 'text-orange-600',
        border: 'border-orange-200'
      }
    };
    return colors[color as keyof typeof colors]?.[variant] || colors.blue[variant];
  };

  const renderContent = (content: string) => {
    return (
      <div 
        className="prose prose-gray max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  };

  const renderItineraryTimeline = () => {
    if (!tour.days || tour.days.length === 0) {
      return tour.itinerary ? renderContent(tour.itinerary) : null;
    }

    return (
      <div className="space-y-4">
        {tour.days.map((day, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            <div className="flex gap-4">
              {/* Timeline Line */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                {index < tour.days!.length - 1 && (
                  <div className="w-0.5 h-16 bg-primary/20 mt-2" />
                )}
              </div>

              {/* Day Content */}
              <div className="flex-1 pb-8">
                <button
                  onClick={() => setExpandedDay(expandedDay === index ? null : index)}
                  className="w-full text-left card-modern hover:shadow-elevation-3 p-4 focus-visible-ring"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-lg text-gray-900">
                      Day {index + 1}
                    </h4>
                    <motion.svg
                      animate={{ rotate: expandedDay === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </div>
                  
                  <p className="text-gray-600 mt-2 line-clamp-2">
                    {day.length > 100 ? `${day.substring(0, 100)}...` : day}
                  </p>
                </button>

                <AnimatePresence>
                  {expandedDay === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 px-4"
                    >
                      <div className="prose prose-sm max-w-none">
                        <p className="text-gray-700">{day}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 space-y-2">
            <h3 className="font-semibold text-gray-900 mb-4">Tour Details</h3>
            {contentSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 focus-visible-ring ${
                  activeSection === section.id
                    ? `${getColorClasses(section.color, 'bg')} ${getColorClasses(section.color, 'text')} shadow-elevation-1`
                    : 'text-gray-600 hover:bg-gray-50 hover-lift'
                }`}
              >
                <span className={activeSection === section.id ? getColorClasses(section.color, 'text') : 'text-gray-400'}>
                  {section.icon}
                </span>
                <span className="font-medium">{section.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {contentSections.map((section) => (
              activeSection === section.id && (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Section Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl ${getColorClasses(section.color, 'bg')}`}>
                      <span className={getColorClasses(section.color, 'text')}>
                        {section.icon}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                      <p className="text-gray-600">
                        {section.id === 'overview' && 'Discover what makes this tour special'}
                        {section.id === 'itinerary' && 'Day-by-day breakdown of your journey'}
                        {section.id === 'inclusions' && 'Everything included in your tour package'}
                        {section.id === 'exclusions' && 'Items not covered in the tour price'}
                        {section.id === 'additional' && 'Important information for your trip'}
                      </p>
                    </div>
                  </div>

                  {/* Section Content */}
                  <div className={`card-modern p-6 ${getColorClasses(section.color, 'border')} border`}>
                    {section.id === 'itinerary' ? (
                      renderItineraryTimeline()
                    ) : (
                      renderContent(section.content as string)
                    )}
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>

          {/* Mobile Navigation */}
          <div className="lg:hidden fixed bottom-20 left-4 right-4 z-30">
            <div className="glass-effect rounded-2xl p-2 border border-white/20">
              <div className="flex gap-1 overflow-x-auto scrollbar-hide">
                {contentSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex-shrink-0 flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-200 min-w-[60px] ${
                      activeSection === section.id
                        ? 'bg-white/20 text-white'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="scale-90">{section.icon}</span>
                    <span className="text-xs font-medium text-center leading-tight">
                      {section.title.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernTourContent;