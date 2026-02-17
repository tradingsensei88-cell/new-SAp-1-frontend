import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, GlowButton, Badge } from '@/components/common/GlassComponents';
import { mockCourses, mockTestimonials, pricingPlans } from '@/data/mockData';
import { Sparkles, Brain, TrendingUp, Users, Star, ArrowRight, Zap, Award, Globe } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Learning",
      description: "Personalized learning paths powered by advanced AI algorithms"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Interactive Content",
      description: "Engage with hands-on projects and real-world applications"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Expert Instructors",
      description: "Learn from industry professionals and top educators"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "24/7 Access",
      description: "Learn at your own pace, anytime and anywhere"
    }
  ];

  const howItWorks = [
    { step: "01", title: "Choose Your Course", description: "Browse our extensive library of AI-powered courses" },
    { step: "02", title: "Learn & Practice", description: "Engage with interactive lessons and real projects" },
    { step: "03", title: "Get Certified", description: "Earn recognized certificates upon completion" }
  ];

  return (
    <div className="min-h-screen" data-testid="landing-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 px-4">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-[120px] animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="default" className="mb-6 animate-slide-in" data-testid="hero-badge">
              <Sparkles className="w-3 h-3 inline mr-2" />
              AI-Powered Learning Platform
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight" data-testid="hero-title">
              Master New Skills with
              <span className="block text-gradient">AI-Enhanced Education</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto mb-10" data-testid="hero-description">
              Transform your career with our premium courses powered by cutting-edge AI technology. 
              Learn from the best, at your own pace.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <Link to="/courses">
                <GlowButton className="group" data-testid="hero-cta-explore">
                  Explore Courses
                  <ArrowRight className="w-5 h-5 inline ml-2 group-hover:translate-x-1 transition-transform" />
                </GlowButton>
              </Link>
              <GlowButton variant="secondary" data-testid="hero-cta-demo">
                Watch Demo
              </GlowButton>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
              {[
                { label: "Active Students", value: "45K+" },
                { label: "Expert Instructors", value: "1.2K+" },
                { label: "Courses", value: "8.9K+" },
                { label: "Success Rate", value: "95%" }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 * idx }}
                  data-testid={`hero-stat-${idx}`}
                >
                  <GlassCard hover={false} className="text-center">
                    <div className="text-2xl sm:text-3xl font-heading font-bold text-gradient mb-1">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-white/60">{stat.label}</div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4" data-testid="features-section">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
              Why Choose <span className="text-gradient">SmartLearn</span>
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Experience the future of education with our advanced AI-powered platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-testid={`feature-card-${idx}`}
              >
                <GlassCard className="h-full">
                  <div className="text-orange-500 mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/70">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 bg-white/5" data-testid="how-it-works-section">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-white/70">Simple steps to start your learning journey</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative"
                data-testid={`how-it-works-${idx}`}
              >
                <GlassCard className="text-center relative z-10">
                  <div className="text-6xl font-heading font-bold text-gradient mb-4">{item.step}</div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/70">{item.description}</p>
                </GlassCard>
                {idx < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-orange-500 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="py-24 px-4" data-testid="featured-courses-section">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-2">Featured Courses</h2>
              <p className="text-white/70">Start learning with our most popular courses</p>
            </div>
            <Link to="/courses">
              <GlowButton variant="secondary" data-testid="view-all-courses-button">
                View All
              </GlowButton>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCourses.slice(0, 3).map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-testid={`featured-course-${idx}`}
              >
                <GlassCard className="h-full">
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500" />
                    <Badge variant="default" className="absolute top-3 right-3">{course.level}</Badge>
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white mb-2">{course.title}</h3>
                  <p className="text-sm text-white/70 mb-4">{course.instructor}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                      <span className="text-white">{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-white/60">
                      <Users className="w-4 h-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-white/5" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg text-white/70">Join thousands of satisfied learners</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {mockTestimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-testid={`testimonial-${idx}`}
              >
                <GlassCard>
                  <div className="flex items-center gap-4 mb-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full ring-2 ring-orange-500" />
                    <div>
                      <div className="font-heading font-bold text-white">{testimonial.name}</div>
                      <div className="text-sm text-white/60">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <p className="text-white/80">{testimonial.content}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 px-4" data-testid="pricing-preview-section">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-white/70">Choose the plan that works best for you</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-testid={`pricing-plan-${idx}`}
              >
                <GlassCard className={`h-full relative ${plan.popular ? 'ring-2 ring-orange-500' : ''}`}>
                  {plan.popular && (
                    <Badge variant="default" className="absolute -top-3 left-1/2 -translate-x-1/2">
                      Most Popular
                    </Badge>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-heading font-bold text-white mb-2">{plan.name}</h3>
                    <div className="text-4xl font-heading font-bold text-gradient mb-1">
                      ${plan.price}
                    </div>
                    <p className="text-sm text-white/60">{plan.credits} Credits</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/80">
                        <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                          <div className="w-2 h-2 rounded-full bg-orange-500" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/pricing">
                    <GlowButton variant={plan.popular ? 'primary' : 'secondary'} className="w-full">
                      Get Started
                    </GlowButton>
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10" data-testid="footer">
        <div className="max-w-7xl mx-auto text-center text-white/60">
          <p>&copy; 2024 SmartLearn. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
