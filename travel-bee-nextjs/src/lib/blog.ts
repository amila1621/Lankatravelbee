// src/services/blog.js
import api from './api';

export const BlogService = {
  // Get all blog posts
  getAllPosts: async (page = 1, perPage = 10) => {
    try {
      const response = await api.get(`/blogs?page=${page}&per_page=${perPage}`);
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
      // Since the API doesn't have a dedicated endpoint for related posts yet,
      // we'll retrieve recent posts as a fallback
      const response = await api.get(`/blogs?page=1&per_page=${limit}`);
      // Filter out the current post if it exists in the results
      const filteredPosts = response.data.items.filter(post => post.slug !== slug);
      // Return only the number requested
      return filteredPosts.slice(0, limit);
    } catch (error) {
      console.error(`Error fetching related posts for ${slug}:`, error);
      throw error;
    }
  }
};

export default BlogService;