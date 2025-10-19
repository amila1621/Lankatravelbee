'use client';// src/components/blog/BlogList.jsx
import React, { useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { blogsApi } from '@/lib/api';
import BlogCard from './BlogCard';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';
import Pagination from '../common/Pagination';

const BlogList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, error, execute } = useApi(
    () => blogsApi.getAll({ page: currentPage, per_page: 9 }),
    true
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    execute({ page, per_page: 9 });
    window.scrollTo(0, 0);
  };

  if (isLoading && !data) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data && data.items.length > 0 ? (
          data.items.map(blog => <BlogCard key={blog.id} blog={blog} />)
        ) : (
          <p className="col-span-full text-center text-gray-500">No blog posts found</p>
        )}
      </div>
      
      {data && data.pages > 1 && (
        <div className="mt-8">
          <Pagination 
            currentPage={currentPage}
            totalPages={data.pages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default BlogList;