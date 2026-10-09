'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BlogService } from '@/lib/blog';
import BlogCard from '@/components/blog/BlogCard';

const RecentBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        setLoading(true);
        // Fetch the latest 3 blog posts
        const response = await BlogService.getAllPosts(1, 3);
        setBlogs(response.items || []);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching recent blogs:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchRecentBlogs();
  }, []);

  // Fallback data in case API fails
  const fallbackBlogs = [
    {
      id: 1,
      title: 'Leopards in Sri Lanka: A Safari Adventure of a Lifetime',
      slug: 'leopards-in-sri-lanka-a-safari-adventure-of-a-lifetime',
      meta_description: 'Discover the thrill of spotting the elusive Sri Lankan leopard in its natural habitat. Learn about the best national parks and safari tips for wildlife enthusiasts.',
      feature_image: '/public/images/blog-leopards.jpg',
      created_at: 'February 2, 2025'
    },
    {
      id: 2,
      title: 'Exploring the Best Beaches of Sri Lanka: A Paradise for Beach Lovers',
      slug: 'exploring-the-best-beaches-of-sri-lanka-a-paradise-for-beach-lovers',
      meta_description: 'From the golden sands of Bentota to the whale-watching shores of Mirissa, explore Sri Lanka\'s most stunning beaches and coastal activities.',
      feature_image: '/public/images/blog-beaches.jpg',
      created_at: 'January 18, 2025'
    },
    {
      id: 3,
      title: 'Sigiriya: A UNESCO Heritage Site and the Ravana\'s Palace',
      slug: 'sigiriya-a-unesco-heritage-site-and-the-ravana-s-palace',
      meta_description: 'Uncover the mysteries of the ancient rock fortress of Sigiriya, its impressive frescoes, and the legends surrounding this iconic Sri Lankan landmark.',
      feature_image: '/public/images/blog-sigiriya.jpg',
      created_at: 'January 5, 2025'
    }
  ];

  // Use fallback data if there's an error or no blogs returned
  const displayBlogs = blogs.length > 0 ? blogs : (error ? fallbackBlogs : []);

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Travel Insights & Inspiration
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our latest articles with travel tips, destination guides, and insider knowledge about Sri Lanka.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecentBlogs;