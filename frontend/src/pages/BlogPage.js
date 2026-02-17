import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, Badge } from '@/components/common/GlassComponents';
import { mockBlogPosts } from '@/data/mockData';
import { Clock, User, Calendar, ArrowRight } from 'lucide-react';

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'AI Trends', 'Tutorial', 'Industry Insights'];

  const filteredPosts = selectedCategory === 'All' 
    ? mockBlogPosts 
    : mockBlogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = mockBlogPosts.find(post => post.featured);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4" data-testid="blog-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
            Our <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Insights, tutorials, and the latest trends in AI-powered education
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white glow-orange'
                  : 'glass-card text-white/70 hover:text-white hover:glass-card-hover'
              }`}
              data-testid={`blog-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Featured Post */}
        {featuredPost && selectedCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <GlassCard className="overflow-hidden p-0" data-testid="featured-post">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <img 
                    src={featuredPost.thumbnail} 
                    alt={featuredPost.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <Badge variant="default" className="absolute top-4 left-4">
                    Featured
                  </Badge>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <Badge variant="default" className="w-fit mb-4">{featuredPost.category}</Badge>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4 hover:text-gradient cursor-pointer transition-all">
                    {featuredPost.title}
                  </h2>
                  <p className="text-white/70 mb-6">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-6 text-sm text-white/60 mb-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-2 text-orange-500 hover:text-orange-400 font-medium"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.filter(post => !post.featured || selectedCategory !== 'All').map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              data-testid={`blog-post-${post.id}`}
            >
              <GlassCard className="h-full group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img 
                    src={post.thumbnail} 
                    alt={post.title} 
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <Badge variant="default" className="absolute top-3 left-3">{post.category}</Badge>
                </div>
                
                <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-gradient transition-all">
                  {post.title}
                </h3>
                
                <p className="text-white/70 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                
                <div className="flex items-center gap-4 text-xs text-white/60 mb-4">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-sm text-white/60">{post.date}</span>
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="text-orange-500 hover:text-orange-400 text-sm font-medium flex items-center gap-1"
                  >
                    Read More
                    <ArrowRight className="w-3 h-3" />
                  </motion.button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-white/60 text-lg">No posts found in this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
