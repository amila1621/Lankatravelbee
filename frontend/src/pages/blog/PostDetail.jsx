// src/pages/blog/PostDetail.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import BlogService from '../../services/blog';

const PostDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        const data = await BlogService.getPostBySlug(slug);
        setPost(data);
        setLoading(false);
      } catch (error) {
        console.error(`Error fetching blog post with slug ${slug}:`, error);
        setError('Failed to load blog post. Please try again later.');
        setLoading(false);
      }
    };

    fetchPostDetails();
  }, [slug]);

  if (loading) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="py-20 text-center text-red-600">{error}</div>;
  }

  if (!post) {
    return <div className="py-20 text-center">Blog post not found</div>;
  }

  return (
    <div className="bg-white min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">{post.title}</h1>
        <div className="mb-8 text-gray-600">
          <time dateTime={post.created_at}>
            {new Date(post.created_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>
        
        {post.feature_image && (
          <div className="mb-8">
            <img
              src={post.feature_image}
              alt={post.title}
              className="w-full h-auto rounded-lg"
            />
          </div>
        )}
        
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        
        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link to="/blog" className="text-primary-600 hover:text-primary-800 font-medium">
            ← Back to all posts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;