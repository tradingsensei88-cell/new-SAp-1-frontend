import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, GlowButton, Badge } from '@/components/common/GlassComponents';
import { mockInstructor, mockInstructorAnalytics, mockCourses } from '@/data/mockData';
import { DollarSign, Users, Star, TrendingUp, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const InstructorDashboard = () => {
  const instructorCourses = mockCourses.filter(c => mockInstructor.courses.includes(c.id));

  return (
    <div className="min-h-screen pt-28 pb-12 px-4" data-testid="instructor-dashboard">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-2">
              Instructor <span className="text-gradient">Dashboard</span>
            </h1>
            <p className="text-white/70">Manage your courses and track your performance</p>
          </div>
          <GlowButton data-testid="create-course-button">
            <Plus className="w-5 h-5 mr-2" />
            Create Course
          </GlowButton>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="relative overflow-hidden" data-testid="revenue-card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
              <div className="relative">
                <DollarSign className="w-8 h-8 text-emerald-500 mb-4" />
                <div className="text-3xl font-heading font-bold text-white mb-1">
                  ${mockInstructor.totalRevenue.toLocaleString()}
                </div>
                <p className="text-sm text-white/60">Total Revenue</p>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard data-testid="students-card">
              <Users className="w-8 h-8 text-blue-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">
                {mockInstructor.totalStudents.toLocaleString()}
              </div>
              <p className="text-sm text-white/60">Total Students</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard data-testid="courses-card">
              <TrendingUp className="w-8 h-8 text-purple-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">
                {mockInstructor.courses.length}
              </div>
              <p className="text-sm text-white/60">Active Courses</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard data-testid="rating-card">
              <Star className="w-8 h-8 text-orange-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">
                {mockInstructor.rating}
              </div>
              <p className="text-sm text-white/60">Average Rating</p>
            </GlassCard>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Revenue Chart */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-500" />
                Monthly Revenue
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockInstructorAnalytics.monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: '#10B981', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>

            {/* Student Enrollments Chart */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Student Enrollments
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockInstructorAnalytics.studentEnrollments}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff'
                    }}
                  />
                  <Bar dataKey="students" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>

            {/* Course Management */}
            <GlassCard>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-heading font-bold text-white">My Courses</h3>
                <GlowButton variant="secondary" className="text-sm py-2 px-4">
                  <Plus className="w-4 h-4 mr-1" />
                  New Course
                </GlowButton>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="courses-table">
                  <thead>
                    <tr className="text-left text-white/60 text-sm border-b border-white/10">
                      <th className="pb-3">Course</th>
                      <th className="pb-3">Students</th>
                      <th className="pb-3">Rating</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {instructorCourses.map((course) => (
                      <tr key={course.id} className="text-white border-b border-white/5">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <img src={course.thumbnail} alt={course.title} className="w-12 h-12 rounded-lg object-cover" />
                            <div>
                              <p className="font-medium">{course.title}</p>
                              <p className="text-sm text-white/60">{course.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 text-white/80">{course.students.toLocaleString()}</td>
                        <td className="py-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                            <span>{course.rating}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <Badge variant="success">Published</Badge>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" data-testid={`view-course-${course.id}`}>
                              <Eye className="w-4 h-4 text-blue-500" />
                            </button>
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" data-testid={`edit-course-${course.id}`}>
                              <Edit className="w-4 h-4 text-orange-500" />
                            </button>
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 transition-colors" data-testid={`delete-course-${course.id}`}>
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile */}
            <GlassCard data-testid="instructor-profile-card">
              <div className="text-center">
                <img
                  src={mockInstructor.avatar}
                  alt={mockInstructor.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 ring-4 ring-orange-500"
                />
                <h3 className="text-xl font-heading font-bold text-white mb-1">{mockInstructor.name}</h3>
                <p className="text-sm text-white/60 mb-4">Verified Instructor</p>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                  <span className="text-sm font-medium text-white">{mockInstructor.rating} Rating</span>
                </div>
                <Link to="/settings">
                  <GlowButton variant="secondary" className="w-full">
                    Edit Profile
                  </GlowButton>
                </Link>
              </div>
            </GlassCard>

            {/* Quick Stats */}
            <GlassCard>
              <h3 className="text-lg font-heading font-bold text-white mb-4">This Month</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">New Students</span>
                  <span className="text-white font-medium">+1,245</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Revenue</span>
                  <span className="text-emerald-400 font-medium">+$15,800</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Course Views</span>
                  <span className="text-white font-medium">12,450</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Avg. Rating</span>
                  <span className="text-orange-400 font-medium">4.9 ⭐</span>
                </div>
              </div>
            </GlassCard>

            {/* Recent Activity */}
            <GlassCard>
              <h3 className="text-lg font-heading font-bold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: "New student enrolled", course: "ML Fundamentals", time: "2h ago" },
                  { action: "Course review received", course: "ML Fundamentals", time: "5h ago" },
                  { action: "Revenue milestone reached", course: "$100K total", time: "1d ago" }
                ].map((activity, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-white/5" data-testid={`activity-${idx}`}>
                    <p className="text-sm text-white font-medium">{activity.action}</p>
                    <p className="text-xs text-white/60">{activity.course} • {activity.time}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
