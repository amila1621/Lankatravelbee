// src/components/blog/BlogCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  // Handle different image path formats
  let imageUrl = blog.feature_image || '';
  
  // If the image path doesn't already have /static/uploads prefix, add it
  if (imageUrl && !imageUrl.startsWith('/') && !imageUrl.startsWith('http')) {
    imageUrl = `/static/uploads/${imageUrl}`;
  } else if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('/static')) {
    imageUrl = `/static/uploads/${imageUrl}`;
  }
  
  // Fallback to default image if no image is available
  const displayImage = imageUrl || '/static/images/blog-inner.avif';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      <Link to={`/blog/${blog.slug}`}>
        <div className="relative h-48">
          <img 
            src={displayImage}
            alt={blog.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = '/static/images/blog-inner.avif';
            }}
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