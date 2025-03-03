// src/components/blog/BlogCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      <Link to={`/blog/${blog.slug}`}>
        <div className="relative h-48">
          <img 
            src={blog.feature_image ? `/static/uploads/${blog.feature_image}` : '/static/images/blog-inner.avif'} 
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800">{blog.title}</h3>
          <p className="text-sm text-gray-500 mt-2">{blog.created_at}</p>
          {blog.meta_description && (
            <p className="text-sm text-gray-600 mt-2 line-clamp-3">{blog.meta_description}</p>
          )}
        </div>
      </Link>
    </div>
  );
};

export default BlogCard;