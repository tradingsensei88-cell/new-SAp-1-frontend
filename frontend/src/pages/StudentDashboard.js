import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, GlowButton, Badge } from '@/components/common/GlassComponents';
import { mockUser, mockCourses, mockPurchaseHistory, mockStudentAnalytics } from '@/data/mockData';
import { Coins, BookOpen, Trophy, TrendingUp, Clock, Star, Download } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StudentDashboard = () => {
  const enrolledCourses = mockCourses.filter(c => mockUser.enrolledCourses.includes(c.id));

  return (
    <div className="min-h-screen pt-28 pb-12 px-4" data-testid="student-dashboard">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-2">
            Welcome back, <span className="text-gradient">{mockUser.name.split(' ')[0]}</span>
          </h1>
          <p className="text-white/70">Continue your learning journey</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Credits Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="relative overflow-hidden ring-2 ring-orange-500/50" data-testid="credits-card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <Coins className="w-8 h-8 text-orange-500" />
                  <Badge variant="warning">Low Balance</Badge>
                </div>
                <div className="text-3xl font-heading font-bold text-gradient mb-1">{mockUser.credits}</div>
                <p className="text-sm text-white/60">AI Credits Remaining</p>
                <Link to="/pricing">
                  <GlowButton variant="secondary" className="w-full mt-4 text-sm py-2">
                    Add Credits
                  </GlowButton>
                </Link>
              </div>
            </GlassCard>
          </motion.div>

          {/* Active Courses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard data-testid="active-courses-card">
              <BookOpen className="w-8 h-8 text-blue-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">{enrolledCourses.length}</div>
              <p className="text-sm text-white/60">Active Courses</p>
            </GlassCard>
          </motion.div>

          {/* Completed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard data-testid="completed-courses-card">
              <Trophy className="w-8 h-8 text-emerald-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">{mockUser.completedCourses.length}</div>
              <p className="text-sm text-white/60">Completed Courses</p>
            </GlassCard>
          </motion.div>

          {/* Learning Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard data-testid="learning-hours-card">
              <Clock className="w-8 h-8 text-purple-500 mb-4" />
              <div className="text-3xl font-heading font-bold text-white mb-1">{mockStudentAnalytics.totalHours}h</div>
              <p className="text-sm text-white/60">Total Learning Time</p>
            </GlassCard>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly Activity Chart */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                Weekly Activity
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={mockStudentAnalytics.weeklyActivity}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF8C42" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FF8C42" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    stroke="#FF8C42"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorHours)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </GlassCard>

            {/* Enrolled Courses */}
            <GlassCard>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-heading font-bold text-white">My Courses</h3>
                <Link to="/courses">
                  <GlowButton variant="secondary" className="text-sm py-2 px-4">
                    Browse More
                  </GlowButton>
                </Link>
              </div>
              <div className="space-y-4">
                {enrolledCourses.map((course) => (
                  <Link key={course.id} to={`/courses/${course.id}`}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                      data-testid={`enrolled-course-${course.id}`}
                    >
                      <img src={course.thumbnail} alt={course.title} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h4 className="font-heading font-bold text-white mb-1">{course.title}</h4>
                        <p className="text-sm text-white/60 mb-2">{course.instructor}</p>
                        <div className="flex items-center gap-4">
                          <Progress value={course.progress} className="h-2 flex-1" />
                          <span className="text-sm text-white/80 font-medium">{course.progress}%</span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </GlassCard>

            {/* Purchase History */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-6">Purchase History</h3>
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="purchase-history-table">
                  <thead>
                    <tr className="text-left text-white/60 text-sm border-b border-white/10">
                      <th className="pb-3">Course</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Amount</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockPurchaseHistory.map((purchase) => (
                      <tr key={purchase.id} className="text-white border-b border-white/5">
                        <td className="py-4">{purchase.courseName}</td>
                        <td className="py-4 text-white/60">{purchase.date}</td>
                        <td className="py-4 font-medium">${purchase.amount}</td>
                        <td className="py-4">
                          <Badge variant="success">Completed</Badge>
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
            {/* Profile Card */}
            <GlassCard data-testid="profile-card">
              <div className="text-center">
                <img
                  src={mockUser.avatar}
                  alt={mockUser.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 ring-4 ring-orange-500"
                />
                <h3 className="text-xl font-heading font-bold text-white mb-1">{mockUser.name}</h3>
                <p className="text-sm text-white/60 mb-4">{mockUser.email}</p>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                  <span className="text-sm text-white/80">Premium Member</span>
                </div>
                <Link to="/settings">
                  <GlowButton variant="secondary" className="w-full">
                    Edit Profile
                  </GlowButton>
                </Link>
              </div>
            </GlassCard>

            {/* Achievements */}
            <GlassCard>
              <h3 className="text-lg font-heading font-bold text-white mb-4">Recent Achievements</h3>
              <div className="space-y-3">
                {[
                  { icon: Trophy, title: "First Course", desc: "Completed your first course" },
                  { icon: Star, title: "Week Streak", desc: "7 days of continuous learning" },
                  { icon: BookOpen, title: "Course Explorer", desc: "Enrolled in 5+ courses" }
                ].map((achievement, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10"
                    data-testid={`achievement-${idx}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                      <achievement.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{achievement.title}</p>
                      <p className="text-xs text-white/60">{achievement.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard>
              <h3 className="text-lg font-heading font-bold text-white mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/courses">
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 text-white text-left"
                    data-testid="quick-action-browse"
                  >
                    <BookOpen className="w-5 h-5 text-orange-500" />
                    <span>Browse Courses</span>
                  </motion.button>
                </Link>
                <Link to="/pricing">
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 text-white text-left"
                    data-testid="quick-action-credits"
                  >
                    <Coins className="w-5 h-5 text-orange-500" />
                    <span>Buy Credits</span>
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ x: 4 }}
                  className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 text-white text-left"
                  data-testid="quick-action-certificates"
                >
                  <Download className="w-5 h-5 text-orange-500" />
                  <span>My Certificates</span>
                </motion.button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
