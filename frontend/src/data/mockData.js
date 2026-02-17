// Mock data for the AI Course Platform

export const mockCourses = [
  {
    id: 1,
    title: "Machine Learning Fundamentals",
    instructor: "Dr. Sarah Chen",
    instructorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1753998943619-b9cd910887e5?crop=entropy&cs=srgb&fm=jpg&q=85",
    rating: 4.8,
    students: 12450,
    duration: "8 weeks",
    price: 49.99,
    description: "Master the fundamentals of machine learning with hands-on projects and real-world applications.",
    modules: 24,
    level: "Intermediate",
    category: "AI & Machine Learning",
    enrolled: false,
    progress: 0
  },
  {
    id: 2,
    title: "Data Analytics with Python",
    instructor: "John Martinez",
    instructorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85",
    rating: 4.9,
    students: 8920,
    duration: "6 weeks",
    price: 39.99,
    description: "Learn data analytics from scratch using Python, NumPy, Pandas, and Matplotlib.",
    modules: 18,
    level: "Beginner",
    category: "Data Science",
    enrolled: false,
    progress: 0
  },
  {
    id: 3,
    title: "Deep Learning & Neural Networks",
    instructor: "Dr. Emily Wang",
    instructorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1764336312138-14a5368a6cd3?crop=entropy&cs=srgb&fm=jpg&q=85",
    rating: 4.7,
    students: 15200,
    duration: "10 weeks",
    price: 59.99,
    description: "Dive deep into neural networks, CNNs, RNNs, and build state-of-the-art AI models.",
    modules: 32,
    level: "Advanced",
    category: "AI & Machine Learning",
    enrolled: false,
    progress: 0
  },
  {
    id: 4,
    title: "Web Development Bootcamp",
    instructor: "Alex Thompson",
    instructorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop",
    rating: 4.9,
    students: 20100,
    duration: "12 weeks",
    price: 69.99,
    description: "Complete web development course covering HTML, CSS, JavaScript, React, and Node.js.",
    modules: 40,
    level: "Beginner",
    category: "Web Development",
    enrolled: true,
    progress: 65
  },
  {
    id: 5,
    title: "Cloud Computing with AWS",
    instructor: "Michael Brown",
    instructorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop",
    rating: 4.6,
    students: 9500,
    duration: "7 weeks",
    price: 54.99,
    description: "Master AWS services including EC2, S3, Lambda, and deploy scalable cloud applications.",
    modules: 28,
    level: "Intermediate",
    category: "Cloud Computing",
    enrolled: true,
    progress: 30
  },
  {
    id: 6,
    title: "UI/UX Design Masterclass",
    instructor: "Sofia Rodriguez",
    instructorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop",
    rating: 4.8,
    students: 11300,
    duration: "5 weeks",
    price: 44.99,
    description: "Learn professional UI/UX design principles, Figma, prototyping, and user research.",
    modules: 20,
    level: "Beginner",
    category: "Design",
    enrolled: false,
    progress: 0
  }
];

export const mockUser = {
  id: 1,
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  avatar: "https://images.unsplash.com/photo-1562034475-0292da13283a?w=100&h=100&fit=crop",
  role: "student",
  credits: 45,
  joinedDate: "2024-01-15",
  enrolledCourses: [4, 5],
  completedCourses: [1, 2]
};

export const mockInstructor = {
  id: 2,
  name: "Dr. Sarah Chen",
  email: "sarah.chen@example.com",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  role: "instructor",
  totalStudents: 25680,
  totalRevenue: 125840.50,
  courses: [1],
  rating: 4.8
};

export const mockAdmin = {
  id: 3,
  name: "Admin User",
  email: "admin@smartlearn.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  role: "admin"
};

export const mockModules = [
  {
    id: 1,
    title: "Introduction to Machine Learning",
    duration: "45 min",
    completed: true,
    lessons: [
      { id: 1, title: "What is Machine Learning?", duration: "10 min", completed: true },
      { id: 2, title: "Types of ML Algorithms", duration: "15 min", completed: true },
      { id: 3, title: "ML Workflow Overview", duration: "20 min", completed: true }
    ]
  },
  {
    id: 2,
    title: "Supervised Learning",
    duration: "2 hours",
    completed: false,
    lessons: [
      { id: 4, title: "Linear Regression", duration: "30 min", completed: false },
      { id: 5, title: "Logistic Regression", duration: "30 min", completed: false },
      { id: 6, title: "Decision Trees", duration: "30 min", completed: false },
      { id: 7, title: "Random Forests", duration: "30 min", completed: false }
    ]
  },
  {
    id: 3,
    title: "Unsupervised Learning",
    duration: "1.5 hours",
    completed: false,
    lessons: [
      { id: 8, title: "K-Means Clustering", duration: "25 min", completed: false },
      { id: 9, title: "Hierarchical Clustering", duration: "25 min", completed: false },
      { id: 10, title: "PCA and Dimensionality Reduction", duration: "40 min", completed: false }
    ]
  }
];

export const mockPurchaseHistory = [
  {
    id: 1,
    courseName: "Web Development Bootcamp",
    date: "2024-11-15",
    amount: 69.99,
    status: "completed"
  },
  {
    id: 2,
    courseName: "Cloud Computing with AWS",
    date: "2024-12-01",
    amount: 54.99,
    status: "completed"
  }
];

export const mockNotifications = [
  {
    id: 1,
    type: "credit",
    message: "Your credit balance is running low (45 credits remaining)",
    time: "2 hours ago",
    read: false,
    priority: "high"
  },
  {
    id: 2,
    type: "course",
    message: "New module available in Web Development Bootcamp",
    time: "5 hours ago",
    read: false,
    priority: "medium"
  },
  {
    id: 3,
    type: "achievement",
    message: "Congratulations! You've completed 65% of your course",
    time: "1 day ago",
    read: true,
    priority: "low"
  },
  {
    id: 4,
    type: "announcement",
    message: "Platform maintenance scheduled for tonight",
    time: "2 days ago",
    read: true,
    priority: "medium"
  }
];

export const mockStudentAnalytics = {
  totalCourses: 2,
  completedCourses: 0,
  totalHours: 45.5,
  averageProgress: 47.5,
  weeklyActivity: [
    { day: "Mon", hours: 2.5 },
    { day: "Tue", hours: 3.2 },
    { day: "Wed", hours: 1.8 },
    { day: "Thu", hours: 4.1 },
    { day: "Fri", hours: 2.9 },
    { day: "Sat", hours: 5.5 },
    { day: "Sun", hours: 3.2 }
  ]
};

export const mockInstructorAnalytics = {
  totalRevenue: 125840.50,
  totalStudents: 25680,
  averageRating: 4.8,
  totalCourses: 5,
  monthlyRevenue: [
    { month: "Jan", revenue: 12500 },
    { month: "Feb", revenue: 15800 },
    { month: "Mar", revenue: 18200 },
    { month: "Apr", revenue: 21500 },
    { month: "May", revenue: 19800 },
    { month: "Jun", revenue: 22400 }
  ],
  studentEnrollments: [
    { month: "Jan", students: 2100 },
    { month: "Feb", students: 2800 },
    { month: "Mar", students: 3200 },
    { month: "Apr", students: 4100 },
    { month: "May", students: 3800 },
    { month: "Jun", students: 4500 }
  ]
};

export const mockAdminStats = {
  totalUsers: 45780,
  activeInstructors: 1250,
  totalCourses: 8920,
  totalRevenue: 1285440.50,
  aiUsageCredits: 1250000,
  platformGrowth: [
    { month: "Jan", users: 35000 },
    { month: "Feb", users: 37500 },
    { month: "Mar", users: 39800 },
    { month: "Apr", users: 42100 },
    { month: "May", users: 43900 },
    { month: "Jun", users: 45780 }
  ]
};

export const mockBlogPosts = [
  {
    id: 1,
    title: "10 AI Trends Shaping Education in 2025",
    excerpt: "Discover how artificial intelligence is revolutionizing the way we learn and teach...",
    author: "Dr. Sarah Chen",
    date: "2024-12-10",
    readTime: "5 min",
    category: "AI Trends",
    thumbnail: "https://images.unsplash.com/photo-1764336312138-14a5368a6cd3?w=800&auto=format&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "Getting Started with Machine Learning",
    excerpt: "A comprehensive beginner's guide to understanding ML concepts and applications...",
    author: "John Martinez",
    date: "2024-12-08",
    readTime: "8 min",
    category: "Tutorial",
    thumbnail: "https://images.unsplash.com/photo-1753998943619-b9cd910887e5?w=800&auto=format&fit=crop",
    featured: false
  },
  {
    id: 3,
    title: "The Future of Online Learning Platforms",
    excerpt: "Exploring how technology is transforming education and creating new opportunities...",
    author: "Emily Wang",
    date: "2024-12-05",
    readTime: "6 min",
    category: "Industry Insights",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    featured: false
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: "Michael Roberts",
    role: "Software Engineer at Google",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    content: "SmartLearn transformed my career. The AI-powered courses are incredibly effective and the platform is beautiful to use.",
    rating: 5
  },
  {
    id: 2,
    name: "Lisa Anderson",
    role: "Data Scientist at Meta",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    content: "Best online learning platform I've ever used. The instructors are top-notch and the content is always up-to-date.",
    rating: 5
  },
  {
    id: 3,
    name: "James Wilson",
    role: "ML Engineer at Amazon",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    content: "The AI assistant feature is a game-changer. It's like having a personal tutor available 24/7.",
    rating: 5
  }
];

export const pricingPlans = [
  {
    id: 1,
    name: "Free",
    credits: 30,
    price: 0,
    features: [
      "30 AI Credits",
      "Access to free courses",
      "Basic support",
      "Community access"
    ],
    popular: false
  },
  {
    id: 2,
    name: "Pro",
    credits: 50,
    price: 0.22,
    features: [
      "50 AI Credits",
      "Access to all courses",
      "Priority support",
      "Offline downloads",
      "Certificates"
    ],
    popular: true
  },
  {
    id: 3,
    name: "Unlimited",
    credits: "∞",
    price: 0.55,
    features: [
      "Unlimited AI Credits",
      "Access to all courses",
      "24/7 Premium support",
      "Offline downloads",
      "Certificates",
      "1-on-1 mentorship"
    ],
    popular: false
  }
];
