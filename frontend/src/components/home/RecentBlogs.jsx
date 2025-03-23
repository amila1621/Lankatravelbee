import React from 'react';
import { Link } from 'react-router-dom';

const RecentBlogs = () => {
  const blogs = [
    {
      id: 1,
      title: 'Leopards in Sri Lanka: A Safari Adventure of a Lifetime',
      slug: 'leopards-in-sri-lanka-a-safari-adventure-of-a-lifetime',
      excerpt: 'Discover the thrill of spotting the elusive Sri Lankan leopard in its natural habitat. Learn about the best national parks and safari tips for wildlife enthusiasts.',
      image: '/static/images/blog-leopards.jpg',  // Fixed path
      date: 'February 2, 2025',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Exploring the Best Beaches of Sri Lanka: A Paradise for Beach Lovers',
      slug: 'exploring-the-best-beaches-of-sri-lanka-a-paradise-for-beach-lovers',
      excerpt: 'From the golden sands of Bentota to the whale-watching shores of Mirissa, explore Sri Lanka\'s most stunning beaches and coastal activities.',
      image: '/static/images/blog-beaches.jpg',  // Fixed path
      date: 'January 18, 2025',
      readTime: '6 min read'
    },
    {
      id: 3,
      title: 'Sigiriya: A UNESCO Heritage Site and the Ravana\'s Palace',
      slug: 'sigiriya-a-unesco-heritage-site-and-the-ravana-s-palace',
      excerpt: 'Uncover the mysteries of the ancient rock fortress of Sigiriya, its impressive frescoes, and the legends surrounding this iconic Sri Lankan landmark.',
      image: '/static/images/blog-sigiriya.jpg',  // Fixed path
      date: 'January 5, 2025',
      readTime: '7 min read'
    }
  ];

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2">
              <Link to={`/blog/${blog.slug}`} className="block">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
              </Link>
              <div className="p-6">
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <span>{blog.date}</span>
                  <span className="mx-2">•</span>
                  <span>{blog.readTime}</span>
                </div>
                <Link to={`/blog/${blog.slug}`} className="block">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
                    {blog.title}
                  </h3>
                </Link>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>
                <Link 
                  to={`/blog/${blog.slug}`}
                  className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
                >
                  Read More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link
            to="/blog"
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