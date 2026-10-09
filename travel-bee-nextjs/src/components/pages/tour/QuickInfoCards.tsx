'use client';
import React from 'react';
import { motion } from 'framer-motion';

interface QuickInfoCardsProps {
  duration?: string;
  groupSize?: string;
  difficulty?: string;
  language?: string;
}

const QuickInfoCards: React.FC<QuickInfoCardsProps> = ({
  duration = '8 Days',
  groupSize = '2-15',
  difficulty = 'Easy',
  language = 'English'
}) => {
  const cards = [
    {
      icon: '⏱️',
      label: 'Duration',
      value: duration,
    },
    {
      icon: '👥',
      label: 'Group Size',
      value: groupSize,
    },
    {
      icon: '🎒',
      label: 'Difficulty',
      value: difficulty,
    },
    {
      icon: '🌍',
      label: 'Language',
      value: language,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8"
    >
      {cards.map((card, index) => (
        <motion.div
          key={index}
          variants={item}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="text-3xl">{card.icon}</div>
            <div className="flex-1">
              <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-0.5">
                {card.label}
              </div>
              <div className="text-base md:text-lg font-semibold text-gray-900">
                {card.value}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default QuickInfoCards;
