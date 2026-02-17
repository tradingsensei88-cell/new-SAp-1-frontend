import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, GlowButton, Badge } from '@/components/common/GlassComponents';
import { mockAdminStats, mockCourses } from '@/data/mockData';
import { Users, BookOpen, DollarSign, TrendingUp, Ban, Check, X, Eye } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen pt-28 pb-12 px-4" data-testid="admin-dashboard">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-2">
            Admin <span className="text-gradient">Dashboard</span>
          </h1>
          <p className="text-white/70">Platform overview and management</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard data-testid="total-users-card">
              <Users className="w-8 h-8 text-blue-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">
                {mockAdminStats.totalUsers.toLocaleString()}
              </div>
              <p className="text-sm text-white/60">Total Users</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard data-testid="total-courses-card">
              <BookOpen className="w-8 h-8 text-purple-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">
                {mockAdminStats.totalCourses.toLocaleString()}
              </div>
              <p className="text-sm text-white/60">Total Courses</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="relative overflow-hidden" data-testid="total-revenue-card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
              <div className="relative">
                <DollarSign className="w-8 h-8 text-emerald-500 mb-4" />
                <div className="text-3xl font-heading font-bold text-white mb-1">
                  ${(mockAdminStats.totalRevenue / 1000).toFixed(0)}K
                </div>
                <p className="text-sm text-white/60">Platform Revenue</p>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard data-testid="ai-credits-card">
              <TrendingUp className="w-8 h-8 text-orange-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">
                {(mockAdminStats.aiUsageCredits / 1000).toFixed(0)}K
              </div>
              <p className="text-sm text-white/60">AI Credits Used</p>
            </GlassCard>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Platform Growth Chart */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                Platform Growth
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockAdminStats.platformGrowth}>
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
                    dataKey="users"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    dot={{ fill: '#3B82F6', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>

            {/* User Management */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-6">User Management</h3>
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="users-table">
                  <thead>
                    <tr className="text-left text-white/60 text-sm border-b border-white/10">
                      <th className="pb-3">User</th>
                      <th className="pb-3">Role</th>
                      <th className="pb-3">Joined</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Alex Johnson", email: "alex@example.com", role: "Student", joined: "2024-01-15", status: "Active" },
                      { name: "Dr. Sarah Chen", email: "sarah@example.com", role: "Instructor", joined: "2023-11-20", status: "Active" },
                      { name: "Mike Wilson", email: "mike@example.com", role: "Student", joined: "2024-02-10", status: "Active" }
                    ].map((user, idx) => (
                      <tr key={idx} className="text-white border-b border-white/5">
                        <td className="py-4">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-white/60">{user.email}</p>
                          </div>
                        </td>
                        <td className="py-4">
                          <Badge variant="default">{user.role}</Badge>
                        </td>
                        <td className="py-4 text-white/70">{user.joined}</td>
                        <td className="py-4">
                          <Badge variant="success">{user.status}</Badge>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" data-testid={`view-user-${idx}`}>
                              <Eye className="w-4 h-4 text-blue-500" />
                            </button>
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 transition-colors" data-testid={`ban-user-${idx}`}>
                              <Ban className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>

            {/* Course Approval */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-6">Pending Course Approvals</h3>
              <div className="space-y-4">
                {mockCourses.slice(0, 3).map((course) => (
                  <div key={course.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5" data-testid={`pending-course-${course.id}`}>
                    <img src={course.thumbnail} alt={course.title} className="w-20 h-20 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-heading font-bold text-white mb-1">{course.title}</h4>
                      <p className="text-sm text-white/60">by {course.instructor}</p>
                    </div>
                    <div className="flex gap-2">
                      <GlowButton variant="secondary" className="text-sm py-2 px-4" data-testid={`approve-course-${course.id}`}>
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </GlowButton>
                      <button className="px-4 py-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors" data-testid={`reject-course-${course.id}`}>
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Active Instructors */}
            <GlassCard>
              <h3 className="text-lg font-heading font-bold text-white mb-4">Active Instructors</h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-heading font-bold text-gradient mb-1">
                  {mockAdminStats.activeInstructors.toLocaleString()}
                </div>
                <p className="text-sm text-white/60">Total Instructors</p>
              </div>
              <GlowButton variant="secondary" className="w-full text-sm py-2">
                View All
              </GlowButton>
            </GlassCard>

            {/* Revenue Breakdown */}
            <GlassCard>
              <h3 className="text-lg font-heading font-bold text-white mb-4">Revenue Breakdown</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70 text-sm">Course Sales</span>
                    <span className="text-white font-medium">75%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: '75%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70 text-sm">Subscriptions</span>
                    <span className="text-white font-medium">20%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400" style={{ width: '20%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70 text-sm">AI Credits</span>
                    <span className="text-white font-medium">5%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-500 to-orange-400" style={{ width: '5%' }} />
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* System Status */}
            <GlassCard>
              <h3 className="text-lg font-heading font-bold text-white mb-4">System Status</h3>
              <div className="space-y-3">
                {[
                  { name: "API Server", status: "Operational", color: "emerald" },
                  { name: "Database", status: "Operational", color: "emerald" },
                  { name: "AI Service", status: "Operational", color: "emerald" },
                  { name: "CDN", status: "Operational", color: "emerald" }
                ].map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-white/80 text-sm">{service.name}</span>
                    <Badge variant="success">{service.status}</Badge>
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

export default AdminDashboard;
