import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, GlowButton, Badge } from '@/components/common/GlassComponents';
import { mockCourses, mockModules } from '@/data/mockData';
import { Play, CheckCircle, Clock, FileText, Download, MessageSquare, Star, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const CourseViewPage = () => {
  const { id } = useParams();
  const course = mockCourses.find(c => c.id === parseInt(id));
  const [currentLesson, setCurrentLesson] = useState(mockModules[0].lessons[0]);
  const [note, setNote] = useState('');

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <p className="text-white text-xl">Course not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12" data-testid="course-view-page">
      <div className="max-w-[1800px] mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Video Player */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <GlassCard hover={false} className="p-0 overflow-hidden">
              <div className="relative bg-black aspect-video flex items-center justify-center group" data-testid="video-player">
                <img src={course.thumbnail} alt={course.title} className="absolute inset-0 w-full h-full object-cover opacity-40" />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center glow-orange group-hover:glow-orange-strong transition-all"
                  data-testid="play-button"
                >
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </motion.button>
                
                {/* Floating AI Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="absolute bottom-6 right-6 glass-card px-4 py-2 rounded-full flex items-center gap-2 hover:glass-card-hover"
                  data-testid="ai-help-button"
                >
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-white">Ask AI About This</span>
                </motion.button>
              </div>
              
              {/* Video Progress */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-heading font-bold text-white">{currentLesson.title}</h3>
                  <Badge variant="default">{currentLesson.duration}</Badge>
                </div>
                <Progress value={45} className="h-2" data-testid="video-progress" />
              </div>
            </GlassCard>

            {/* Course Info */}
            <GlassCard>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-2">{course.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-white/70">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                      <span>{course.rating} ({course.students.toLocaleString()} students)</span>
                    </div>
                    <span>{course.modules} modules</span>
                    <span>{course.duration}</span>
                  </div>
                </div>
                <GlowButton className="whitespace-nowrap" data-testid="mark-complete-button">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark Complete
                </GlowButton>
              </div>

              <p className="text-white/80 mb-6">{course.description}</p>

              <div className="flex items-center gap-4">
                <img src={course.instructorAvatar} alt={course.instructor} className="w-12 h-12 rounded-full ring-2 ring-orange-500" />
                <div>
                  <p className="font-medium text-white">{course.instructor}</p>
                  <p className="text-sm text-white/60">Course Instructor</p>
                </div>
              </div>
            </GlassCard>

            {/* Notes Section */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-orange-500" />
                My Notes
              </h3>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Take notes while learning..."
                className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                data-testid="notes-textarea"
              />
              <div className="flex justify-end mt-4">
                <GlowButton variant="secondary" data-testid="save-notes-button">
                  Save Note
                </GlowButton>
              </div>
            </GlassCard>

            {/* Resources */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-4 flex items-center gap-2">
                <Download className="w-5 h-5 text-orange-500" />
                Downloadable Resources
              </h3>
              <div className="space-y-3">
                {['Course Materials.pdf', 'Code Samples.zip', 'Cheat Sheet.pdf'].map((resource, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
                    data-testid={`resource-${idx}`}
                  >
                    <span className="text-white">{resource}</span>
                    <Download className="w-4 h-4 text-orange-500" />
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Discussion */}
            <GlassCard>
              <h3 className="text-xl font-heading font-bold text-white mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-orange-500" />
                Discussion
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" alt="User" className="w-10 h-10 rounded-full" />
                  <div className="flex-1 bg-white/5 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium text-white">John Doe</span>
                      <span className="text-xs text-white/60">2 hours ago</span>
                    </div>
                    <p className="text-white/80">Great explanation! This really helped me understand the concept better.</p>
                  </div>
                </div>
              </div>
              <textarea
                placeholder="Add your comment..."
                className="w-full h-24 mt-4 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                data-testid="comment-textarea"
              />
              <div className="flex justify-end mt-2">
                <GlowButton variant="secondary" data-testid="post-comment-button">
                  Post Comment
                </GlowButton>
              </div>
            </GlassCard>
          </div>

          {/* Sidebar - Course Modules */}
          <div className="lg:col-span-1">
            <GlassCard hover={false} className="sticky top-24">
              <div className="mb-6">
                <h3 className="text-xl font-heading font-bold text-white mb-2">Course Content</h3>
                <p className="text-sm text-white/60">{mockModules.length} modules • {course.progress || 0}% complete</p>
                <Progress value={course.progress || 0} className="h-2 mt-3" data-testid="course-progress" />
              </div>

              <Accordion type="single" collapsible className="space-y-3" data-testid="modules-accordion">
                {mockModules.map((module) => (
                  <AccordionItem key={module.id} value={`module-${module.id}`} className="border-none">
                    <AccordionTrigger className="glass-card hover:glass-card-hover px-4 py-3 rounded-xl border-none hover:no-underline" data-testid={`module-${module.id}-trigger`}>
                      <div className="flex items-center gap-3 text-left">
                        {module.completed ? (
                          <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-white/20 flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <p className="font-heading font-bold text-white text-sm">{module.title}</p>
                          <p className="text-xs text-white/60">{module.duration}</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-0 pt-2">
                      <div className="space-y-2">
                        {module.lessons.map((lesson) => (
                          <motion.button
                            key={lesson.id}
                            whileHover={{ x: 4 }}
                            onClick={() => setCurrentLesson(lesson)}
                            className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                              currentLesson.id === lesson.id
                                ? 'bg-orange-500/20 text-white'
                                : 'bg-white/5 hover:bg-white/10 text-white/80'
                            }`}
                            data-testid={`lesson-${lesson.id}`}
                          >
                            <Play className="w-3 h-3 flex-shrink-0" />
                            <span className="flex-1 text-sm">{lesson.title}</span>
                            <span className="text-xs text-white/60">{lesson.duration}</span>
                            {lesson.completed && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                          </motion.button>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseViewPage;
