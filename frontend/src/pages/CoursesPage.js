import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, GlowButton, Badge } from '@/components/common/GlassComponents';
import { mockCourses } from '@/data/mockData';
import { Star, Users, Clock, Filter, Search } from 'lucide-react';

const CoursesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'AI & Machine Learning', 'Data Science', 'Web Development', 'Cloud Computing', 'Design'];

  const filteredCourses = mockCourses.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-32 pb-20 px-4" data-testid="courses-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
            Explore <span className="text-gradient">Our Courses</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Discover world-class courses taught by industry experts
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full glass-card rounded-full pl-12 pr-6 py-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500"
              data-testid="course-search-input"
            />
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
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
                data-testid={`category-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-white/60 mb-6" data-testid="courses-count">
          Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
        </p>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              data-testid={`course-card-${course.id}`}
            >
              <Link to={`/courses/${course.id}`}>
                <GlassCard className="h-full group">
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <img 
                      src={course.thumbnail} 
                      alt={course.title} 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <Badge variant="default" className="absolute top-3 left-3">
                      {course.level}
                    </Badge>
                    {course.enrolled && (
                      <Badge variant="success" className="absolute top-3 right-3">
                        Enrolled
                      </Badge>
                    )}
                  </div>

                  <div className="mb-2">
                    <Badge variant="default" className="text-xs">{course.category}</Badge>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-gradient transition-all">
                    {course.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <img 
                      src={course.instructorAvatar} 
                      alt={course.instructor} 
                      className="w-8 h-8 rounded-full ring-2 ring-orange-500" 
                    />
                    <span className="text-sm text-white/70">{course.instructor}</span>
                  </div>

                  <p className="text-sm text-white/60 mb-4 line-clamp-2">{course.description}</p>

                  <div className="flex items-center justify-between text-sm mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                      <span className="text-white font-medium">{course.rating}</span>
                      <span className="text-white/60">({course.students.toLocaleString()})</span>
                    </div>
                    <div className="flex items-center gap-1 text-white/60">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-heading font-bold text-gradient">
                      ${course.price}
                    </div>
                    <GlowButton 
                      variant={course.enrolled ? "secondary" : "primary"}
                      className="text-sm py-2 px-6"
                      data-testid={`enroll-button-${course.id}`}
                    >
                      {course.enrolled ? "Continue" : "Enroll Now"}
                    </GlowButton>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-white/60 text-lg">No courses found matching your criteria.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
