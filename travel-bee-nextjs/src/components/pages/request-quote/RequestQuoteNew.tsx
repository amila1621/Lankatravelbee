'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Breadcrumb from '@/components/common/Breadcrumb';
import EnhancedQuoteForm from './EnhancedForm';

export const RequestQuoteNew = () => {
  return (
    <>
      {/* Header Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>

      {/* Enhanced Form Component */}
      <EnhancedQuoteForm />
    </>
  );
};

export default RequestQuoteNew;