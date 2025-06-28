import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BlogService } from '../../services/blog';
import { ArrowLeft } from 'lucide-react';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Helmet } from 'react-helmet';
import { getImageUrl } from '@/utils/tourHelpers';



const PostDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPostData = async () => {
      try {
        setLoading(true);
        const postData = await BlogService.getPostBySlug(slug);
        setPost(postData);
        
        // Fetch related posts
        try {
          const related = await BlogService.getRelatedPosts(slug);
          setRelatedPosts(related);
        } catch (relatedErr) {
          console.error('Error fetching related posts:', relatedErr);
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching blog post:', err);
        setError('Failed to load this blog post. Please try again later.');
        setLoading(false);
      }
    };

    fetchPostData();
  }, [slug]);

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

  if (!post) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded" role="alert">
          Blog post not found.
        </div>
        <Link to="/blog" className="mt-4 inline-flex items-center justify-center px-5 py-2 bg-primary text-white rounded-md hover:bg-primary-color-hover transition-colors">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Lanka Travel Bee Blog</title>
        <meta name="description" content={post.meta_description || `Read about ${post.title} in our Sri Lanka travel blog.`} />
        <meta name="keywords" content={post.meta_keywords || "Sri Lanka travel, Sri Lanka tourism, travel blog"} />
        {post.feature_image && <meta property="og:image" content={`/static/uploads/${post.feature_image}`} />}
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section with Breadcrumb */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb 
              title={post.title}
              items={[
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' },
                { name: post.title, path: `/blog/${post.slug}` }
              ]}
              lightMode
            />
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
              <div className="text-gray-600 mb-6">
                <span className="text-sm">Published on {post.created_at}</span>
                {post.updated_at !== post.created_at && (
                  <span className="text-sm ml-2">| Updated on {post.updated_at}</span>
                )}
              </div>

              {post.feature_image && (
                <img 
                  src={getImageUrl(post.feature_image)} 
                  alt={post.title}
                  className="w-full h-auto rounded-lg mb-6 shadow-md object-cover"
                  onError={(e) => {
                    e.target.src = '/static/images/blog-inner.avif';
                  }}
                />
              )}

              <div 
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Image Gallery Section */}
              {(post.gallery_image_1 || post.gallery_image_2 || post.gallery_image_3) && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-2xl font-semibold mb-4">Gallery</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {post.gallery_image_1 && (
                      <img 
                        src={getImageUrl(post.gallery_image_1)} 
                        alt="Gallery Image 1"
                        className="w-full h-52 object-cover rounded-lg shadow-md"
                        onError={(e) => {
                          e.target.src = '/static/images/blog-inner.avif';
                        }}
                      />
                    )}
                    {post.gallery_image_2 && (
                      <img 
                        src={getImageUrl(post.gallery_image_2)} 
                        alt="Gallery Image 2"
                        className="w-full h-52 object-cover rounded-lg shadow-md"
                        onError={(e) => {
                          e.target.src = '/static/images/blog-inner.avif';
                        }}
                      />
                    )}
                    {post.gallery_image_3 && (
                      <img 
                        src={getImageUrl(post.gallery_image_3)} 
                        alt="Gallery Image 3"
                        className="w-full h-52 object-cover rounded-lg shadow-md"
                        onError={(e) => {
                          e.target.src = '/static/images/blog-inner.avif';
                        }}
                      />
                    )}
                  </div>
                </div>
              )}

              <div className="mt-8">
                <Link 
                  to="/blog" 
                  className="inline-flex items-center px-4 py-2 bg-white border border-primary text-primary font-medium rounded-md hover:bg-gray-50 transition-colors"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                {relatedPosts.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-200">Related Posts</h3>
                    <div className="space-y-4">
                      {relatedPosts.map((related) => (
                        <div key={related.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                          {related.feature_image && (
                            <Link to={`/blog/${related.slug}`}>
                              <img 
                                src={getImageUrl(related.feature_image)} 
                                alt={related.title}
                                className="w-full h-40 object-cover"
                                onError={(e) => {
                                  e.target.src = '/static/images/blog-inner.avif';
                                }}
                              />
                            </Link>
                          )}
                          <div className="p-4">
                            <h4 className="font-medium mb-2">
                              <Link to={`/blog/${related.slug}`} className="text-accent-color hover:text-accent-color-hover transition-colors">
                                {related.title}
                              </Link>
                            </h4>
                            <span className="text-xs text-gray-500">{related.created_at}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PostDetail;
