'use client';
import React from 'react';
import { motion } from 'framer-motion';

const TrustBadges: React.FC = () => {
  const badges = [
    {
      icon: '✓',
      title: 'Free Cancellation',
      description: 'Up to 48 hours before',
      color: 'text-green-600'
    },
    {
      icon: '⚡',
      title: 'Instant Confirmation',
      description: 'Request quote, travel soon',
      color: 'text-blue-600'
    },
    {
      icon: '🛡️',
      title: 'Best Price Guarantee',
      description: 'We match any price',
      color: 'text-primary-600'
    }
  ];

  return (
    <div className="space-y-3 py-4 border-t border-gray-200">
      {badges.map((badge, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-start gap-3 group"
        >
          <div className={`text-xl ${badge.color} flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
            {badge.icon}
          </div>
          <div>
            <div className="font-semibold text-sm text-gray-900">
              {badge.title}
            </div>
            <div className="text-xs text-gray-600">
              {badge.description}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TrustBadges;
