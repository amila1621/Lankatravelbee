// src/services/blog.js
import api from './api';

export const BlogService = {
  // Get all blog posts
  getAllPosts: async () => {
    try {
      const response = await api.get('/blog');
      return response.data;
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      throw error;
    }
  },

  // Get blog post by slug
  getPostBySlug: async (slug) => {
    try {
      const response = await api.get(`/blog/${slug}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching blog post with slug ${slug}:`, error);
      throw error;
    }
  },

  // Get related posts
  getRelatedPosts: async (slug, limit = 3) => {
    try {
      const response = await api.get(`/blog/${slug}/related?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching related posts for ${slug}:`, error);
      throw error;
    }
  }
};

export default BlogService;