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

interface MobileTourContentProps {
  tour: Tour;
}

const MobileTourContent: React.FC<MobileTourContentProps> = ({ tour }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    {
      id: 'overview',
      title: 'Overview',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      content: tour.description
    },
    {
      id: 'itinerary',
      title: 'Schedule',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      content: tour.itinerary || 'Detailed itinerary available upon request.'
    },
    {
      id: 'included',
      title: 'Included',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      content: tour.inclusions || 'Professional guide, transportation, entrance fees.'
    },
    {
      id: 'excluded',
      title: 'Excluded', 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      content: tour.exclusions || 'Personal expenses, meals not mentioned, tips.'
    }
  ].filter(tab => tab.content);

  const renderContent = (content: string) => {
    if (content.includes('<')) {
      return (
        <div 
          className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      );
    }
    return <p className="text-gray-700 leading-relaxed whitespace-pre-line">{content}</p>;
  };

  return (
    <div className="lg:hidden">
      {/* Mobile Tab Navigation */}
      <div className="bg-white sticky top-0 z-10 border-b border-gray-200 -mx-4 px-4 mb-6">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 flex flex-col items-center gap-1 p-3 transition-colors min-w-[80px] ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.icon}
              <span className="text-xs font-medium">{tab.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Content */}
      <AnimatePresence mode="wait">
        {tabs.map((tab) => (
          activeTab === tab.id && (
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  {tab.icon}
                </div>
                <h3 className="font-bold text-lg text-gray-900">{tab.title}</h3>
              </div>
              {renderContent(tab.content)}

              {/* Special handling for itinerary */}
              {tab.id === 'itinerary' && tour.days && tour.days.length > 0 && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-semibold text-gray-900 mb-3">Daily Schedule</h4>
                  {tour.days.map((day, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>
                        <h5 className="font-medium text-gray-900">Day {index + 1}</h5>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {day.length > 150 ? `${day.substring(0, 150)}...` : day}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MobileTourContent;