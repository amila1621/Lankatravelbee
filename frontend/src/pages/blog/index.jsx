import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BlogService } from '../../services/blog';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Helmet } from 'react-helmet';

const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const BlogIndex = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0
  });

  useEffect(() => {
    fetchBlogs(1);
    document.title = 'Blog - Lanka Travel Bee';
  }, []);

  const fetchBlogs = async (page) => {
    try {
      setLoading(true);
      const response = await BlogService.getAllPosts(page);
      setBlogs(response.items);
      setPagination({
        currentPage: response.page,
        totalPages: response.pages,
        totalItems: response.total
      });
      setLoading(false);
    } catch (err) {
      console.error('Error fetching blogs:', err);
      setError('Failed to load blog posts. Please try again later.');
      setLoading(false);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > pagination.totalPages) return;
    fetchBlogs(pageNumber);
    window.scrollTo(0, 0);
  };

  const renderPagination = () => {
    const { currentPage, totalPages } = pagination;
    const pages = [];
    
    // Always show first page, last page, current page, and one page before and after current page
    const pageNumbers = new Set();
    pageNumbers.add(1);
    pageNumbers.add(totalPages);
    pageNumbers.add(currentPage);
    pageNumbers.add(currentPage - 1);
    pageNumbers.add(currentPage + 1);
    
    // Convert to array, filter out invalid pages, and sort
    const pageArray = [...pageNumbers]
      .filter(p => p >= 1 && p <= totalPages)
      .sort((a, b) => a - b);
    
    let lastPage;
    pageArray.forEach(page => {
      // Add ellipsis if there's a gap
      if (lastPage && page - lastPage > 1) {
        pages.push(
          <span key={`ellipsis-${lastPage}`} className="px-3 py-2">...</span>
        );
      }
      
      pages.push(
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`px-3 py-2 mx-1 rounded ${
            page === currentPage
              ? 'bg-primary text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {page}
        </button>
      );
      
      lastPage = page;
    });

    return (
      <div className="flex justify-center items-center space-x-1 mt-8">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`p-2 rounded ${
            currentPage === 1
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-gray-100'
          }`}
          aria-label="Previous page"
        >
          <ChevronLeft size={20} />
        </button>
        
        {pages}
        
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`p-2 rounded ${
            currentPage === totalPages
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-gray-100'
          }`}
          aria-label="Next page"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Blog - Lanka Travel Bee</title>
        <meta name="description" content="Explore our travel blog for insights, tips, and stories about Sri Lanka. Discover hidden gems, travel advice, and cultural experiences across the island." />
        <meta name="keywords" content="Sri Lanka travel blog, Sri Lanka tourism guides, Sri Lanka travel tips, Sri Lanka travel stories" />
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section with Breadcrumb */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb 
              title="Our Blog"
              items={[
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' }
              ]}
              lightMode
            />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-12">
          {/* Hero section - Updated to match WellnessProgramPage style */}
          <div className="bg-amber-500 rounded-2xl p-8 text-white mb-12">
            <span className="text-xs uppercase tracking-wider font-medium bg-white/20 px-2 py-1 rounded-full inline-block mb-3">
              TRAVEL INSIGHTS
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Travel Blog</h1>
            <p className="text-xl opacity-90 max-w-2xl mb-6">Stories, tips, and guides to inspire your Sri Lankan adventure</p>
            <button className="bg-white text-amber-600 px-6 py-3 rounded-full font-medium hover:bg-amber-50 transition-colors">
              Latest Posts
            </button>
          </div>
          
          {blogs.length === 0 ? (
            <div className="text-center py-10">
              <h3 className="text-xl font-medium text-gray-600">No blog posts found</h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map(blog => (
                <div key={blog.id} className="flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <Link to={`/blog/${blog.slug}`} className="block h-48 overflow-hidden">
                    <img 
                      src={blog.feature_image} 
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                    />
                  </Link>
                  <div className="flex-grow p-5">
                    <h2 className="text-xl font-semibold mb-2">
                      <Link to={`/blog/${blog.slug}`} className="text-accent-color hover:text-accent-color-hover transition-colors">
                        {blog.title}
                      </Link>
                    </h2>
                    <p className="text-gray-500 text-sm mb-3">
                      {formatDate(blog.created_at)}
                    </p>
                    <p className="text-gray-700 mb-4">
                      {blog.meta_description?.substring(0, 120)}...
                    </p>
                  </div>
                  <div className="px-5 pb-5">
                    <Link 
                      to={`/blog/${blog.slug}`} 
                      className="inline-flex items-center px-4 py-2 bg-white border border-primary text-primary font-medium rounded-md hover:bg-gray-50 transition-colors"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {pagination.totalPages > 1 && renderPagination()}
        </div>
      </div>
    </>
  );
};

export default BlogIndex;
