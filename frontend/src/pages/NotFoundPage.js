import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlowButton } from '@/components/common/GlassComponents';
import { Home, Search } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" data-testid="404-page">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        {/* 404 Animation */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-[150px] sm:text-[200px] font-heading font-bold text-gradient leading-none">
            404
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
            Oops! Page Not Found
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-md mx-auto">
            The page you're looking for seems to have wandered off into the digital void.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/">
              <GlowButton data-testid="404-home-button">
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </GlowButton>
            </Link>
            <Link to="/courses">
              <GlowButton variant="secondary" data-testid="404-courses-button">
                <Search className="w-5 h-5 mr-2" />
                Browse Courses
              </GlowButton>
            </Link>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mt-16 opacity-30"
        >
          <svg width="100" height="100" viewBox="0 0 100 100" className="mx-auto">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" className="text-orange-500" />
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="2" fill="none" className="text-red-500" />
            <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="2" fill="none" className="text-orange-500" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
