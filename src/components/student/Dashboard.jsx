import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  CheckCircle, 
  Clock,
  Bell,
  TrendingUp,
  BookOpen,
  CreditCard,
  FileText,
  User,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// eslint-disable-next-line no-unused-vars
const motionObject = motion; // Used for animations throughout the component

// Mobile-optimized Stat Card
const StatCard = ({ stat, index }) => {
  const Icon = stat.icon;
  
  // Get background color from the stat's color class
  const bgColor = stat.color.replace('text', 'bg');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -2 }}
      className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between">
        <div className={`p-2 sm:p-3 rounded-lg ${bgColor} bg-opacity-10 shrink-0`}>
          <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
        </div>
        {index === 0 && (
          <span className="text-[10px] sm:text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
            ↑ +2%
          </span>
        )}
      </div>
      
      <div className="mt-3 sm:mt-4">
        <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 truncate">{stat.value}</p>
        <p className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">{stat.label}</p>
        <p className="text-[10px] sm:text-xs text-gray-500 mt-1 sm:mt-2 truncate">{stat.change}</p>
      </div>
    </motion.div>
  );
};

// Mobile-optimized Quick Link
const QuickLink = ({ link, index }) => {
  const Icon = link.icon;
  const [bgColor, textColor] = link.color.split(' ');
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 + index * 0.05 }}
      whileHover={{ y: -2 }}
    >
      <Link
        to={link.path}
        className="flex flex-col items-center p-3 sm:p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all group"
      >
        <div className={`p-2 sm:p-3 rounded-lg mb-2 sm:mb-3 ${bgColor} group-hover:scale-110 transition-transform`}>
          <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${textColor}`} />
        </div>
        <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-blue-600 text-center">
          {link.label}
        </span>
      </Link>
    </motion.div>
  );
};

// Mobile Schedule Card (for mobile view)
const ScheduleCard = ({ item }) => {
  const statusColors = {
    completed: 'bg-green-100 text-green-700 border-green-200',
    'in-progress': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    upcoming: 'bg-gray-100 text-gray-700 border-gray-200'
  };

  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-gray-900">{item.subject}</span>
            <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full border ${statusColors[item.status]}`}>
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </span>
          </div>
          <p className="text-xs text-gray-600">{item.teacher}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span>{item.time}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          <span>Room {item.room}</span>
        </div>
      </div>
    </div>
  );
};

// Desktop Schedule Table (original style)
const ScheduleTable = ({ schedule }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Time</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Subject</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Teacher</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Room</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {schedule.map((item, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-6 py-3 font-medium">{item.time}</td>
              <td className="px-6 py-3 font-semibold">{item.subject}</td>
              <td className="px-6 py-3">{item.teacher}</td>
              <td className="px-6 py-3">{item.room}</td>
              <td className="px-6 py-3">
                <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                  item.status === 'completed' ? 'bg-green-100 text-green-700' :
                  item.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-200 text-gray-700'
                }`}>
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Mobile-optimized Deadline Item
const DeadlineItem = ({ deadline, color, delay }) => {
  const colorClasses = {
    red: 'bg-red-50 border-red-200 text-red-600',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-600',
    gray: 'bg-gray-50 border-gray-200 text-gray-600'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className={`p-3 sm:p-4 ${colorClasses[color]} rounded-lg border`}
    >
      <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start gap-2">
        <div>
          <p className="font-medium text-gray-900 text-sm sm:text-base">{deadline.title}</p>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{deadline.description}</p>
          {deadline.details && (
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">{deadline.details}</p>
          )}
        </div>
        <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">{deadline.due}</span>
      </div>
    </motion.div>
  );
};

// Mobile-optimized Grade Item
const GradeItem = ({ grade, delay }) => {
  const getGradeColor = (grade) => {
    if (grade.percentage >= 90) return 'green';
    if (grade.percentage >= 80) return 'blue';
    if (grade.percentage >= 70) return 'yellow';
    return 'orange';
  };

  const color = getGradeColor(grade);
  const colorClasses = {
    green: 'bg-green-50 border-green-200 text-green-700',
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className={`p-3 sm:p-4 rounded-lg border ${colorClasses[color]}`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="font-medium text-gray-900 text-sm sm:text-base">{grade.title}</p>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{grade.description}</p>
        </div>
        <div className="text-right">
          <span className="text-base sm:text-lg font-bold">{grade.score}</span>
          <div className="text-xs sm:text-sm font-medium">{grade.letter} ({grade.percentage}%)</div>
        </div>
      </div>
    </motion.div>
  );
};

// Mobile-optimized Announcement Item
const AnnouncementItem = ({ announcement, delay }) => {
  const colorClasses = {
    blue: 'border-blue-500 bg-blue-50',
    green: 'border-green-500 bg-green-50',
    yellow: 'border-yellow-500 bg-yellow-50'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`p-3 sm:p-4 ${colorClasses[announcement.color]} border-l-4 rounded-r-lg`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-medium text-gray-900 text-sm sm:text-base">{announcement.title}</p>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{announcement.description}</p>
          <p className="text-[10px] sm:text-xs text-gray-500 mt-1">{announcement.posted}</p>
        </div>
        {announcement.isNew && (
          <span className="px-1.5 py-0.5 bg-red-100 text-red-800 text-[8px] sm:text-[10px] font-medium rounded-full whitespace-nowrap">
            NEW
          </span>
        )}
      </div>
    </motion.div>
  );
};

const StudentDashboard = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size for responsive rendering
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const stats = [
    { 
      label: 'Attendance', 
      value: '92%', 
      icon: CheckCircle, 
      color: 'text-green-600',
      change: '+2% from last month'
    },
    { 
      label: 'Overall Grade', 
      value: 'A- (85%)', 
      icon: TrendingUp, 
      color: 'text-blue-600',
      change: '↑ 5% improvement'
    },
    { 
      label: 'Fee Status', 
      value: 'PAID ✅', 
      icon: CheckCircle, 
      color: 'text-green-600',
      change: 'Next due: Jan 15, 2025'
    },
  ];

  const schedule = [
    { time: '8:30 AM', subject: 'Mathematics', teacher: 'Ms. Sharma', room: '205', status: 'completed' },
    { time: '9:30 AM', subject: 'Science', teacher: 'Mr. Patel', room: 'Lab 3', status: 'completed' },
    { time: '10:30 AM', subject: 'English', teacher: 'Ms. Lee', room: '210', status: 'in-progress' },
    { time: '11:30 AM', subject: 'History', teacher: 'Mr. Brown', room: '215', status: 'upcoming' },
    { time: '12:30 PM', subject: 'Lunch Break', teacher: '-', room: 'Cafeteria', status: 'upcoming' },
    { time: '1:30 PM', subject: 'Physical Education', teacher: 'Mr. Johnson', room: 'Gym', status: 'upcoming' },
  ];

  const quickLinks = [
    { icon: BookOpen, label: 'Academic Records', path: '/student/academic', color: 'bg-blue-100 text-blue-600' },
    { icon: CreditCard, label: 'Fee Payments', path: '/student/fees', color: 'bg-green-100 text-green-600' },
    { icon: FileText, label: 'Assignments', path: '/student/assignments', color: 'bg-purple-100 text-purple-600' },
    { icon: User, label: 'Profile', path: '/student/profile', color: 'bg-yellow-100 text-yellow-600' },
  ];

  const deadlines = [
    {
      title: 'Math Assignment',
      description: 'Trigonometry Problems Set',
      due: 'Tomorrow',
      details: 'Due: Mar 16, 5:00 PM | Max Marks: 20',
      color: 'red'
    },
    {
      title: 'Science Project',
      description: 'Solar System Model',
      due: 'Friday',
      details: 'Due: Mar 20 | Max Marks: 50',
      color: 'yellow'
    },
    {
      title: 'History Test',
      description: 'Chapter 5: World War I',
      due: 'Next Monday',
      color: 'gray'
    }
  ];

  const recentGrades = [
    {
      title: 'Math Quiz',
      description: 'Algebra Fundamentals',
      score: '18/20',
      letter: 'A',
      percentage: 90
    },
    {
      title: 'Science Lab',
      description: 'Chemistry Experiment',
      score: '15/15',
      letter: 'A+',
      percentage: 100
    },
    {
      title: 'English Essay',
      description: '"Importance of Reading"',
      score: '42/50',
      letter: 'B+',
      percentage: 84
    }
  ];

  const announcements = [
    {
      title: 'Parent-Teacher Meetings',
      description: 'Schedule your meetings for March 20-25 through the portal',
      posted: 'Posted: Today',
      color: 'blue',
      isNew: true
    },
    {
      title: 'Sports Day 2025',
      description: 'Annual Sports Day on March 30. Registrations open for all events',
      posted: 'Posted: Yesterday',
      color: 'green',
      isNew: true
    },
    {
      title: 'Library Early Closure',
      description: 'Library will close early (3:00 PM) this Friday for maintenance',
      posted: 'Posted: Mar 13',
      color: 'yellow',
      isNew: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 space-y-4 sm:space-y-5 md:space-y-6">
      {/* Header - Mobile Optimized */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 mb-2">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
            Student Portal
          </h1>
          <span className="text-[10px] sm:text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full w-fit">
            Grade 10-A • Roll No: 25
          </span>
        </div>
        
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Welcome, John Smith
        </p>
        
        <div className="flex flex-wrap gap-2 sm:gap-4 mt-3 sm:mt-4">
          <span className="text-[10px] sm:text-xs bg-blue-100 text-blue-800 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
            Academic Year: 2024-2025
          </span>
          <span className="text-[10px] sm:text-xs bg-green-100 text-green-800 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
            Class Teacher: Ms. Sharma
          </span>
        </div>
      </motion.div>

      {/* Quick Stats - 2 columns on mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <StatCard key={idx} stat={stat} index={idx} />
        ))}
      </div>

      {/* Quick Links - 2 columns on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-3 sm:mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {quickLinks.map((link, idx) => (
            <QuickLink key={idx} link={link} index={idx} />
          ))}
        </div>
      </motion.div>

      {/* Today's Schedule - Cards on Mobile, Table on Desktop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 mb-4">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
            <span>Today's Schedule</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">Monday, March 15</p>
        </div>

        {/* Conditional rendering based on screen size */}
        {isMobile ? (
          // Mobile: Card View
          <div className="space-y-3">
            {schedule.map((item, idx) => (
              <ScheduleCard key={idx} item={item} />
            ))}
          </div>
        ) : (
          // Desktop: Original Table View
          <ScheduleTable schedule={schedule} />
        )}

        <div className="mt-4 text-right">
          <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 ml-auto">
            View Full Schedule
            <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </motion.div>

      {/* Two Column Layout - Stack on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
        {/* Upcoming Deadlines */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              <span>Upcoming Deadlines</span>
            </h2>
            <span className="inline-flex px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-red-100 text-red-700 rounded-full">
              3 pending
            </span>
          </div>
          
          <div className="space-y-2 sm:space-y-3">
            {deadlines.map((deadline, idx) => (
              <DeadlineItem 
                key={idx} 
                deadline={deadline} 
                color={deadline.color}
                delay={0.35 + idx * 0.05}
              />
            ))}
          </div>
        </motion.div>

        {/* Recent Grades */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              <span>Recent Grades</span>
            </h2>
            <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
              View All
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>
          
          <div className="space-y-2 sm:space-y-3">
            {recentGrades.map((grade, idx) => (
              <GradeItem 
                key={idx} 
                grade={grade} 
                delay={0.4 + idx * 0.05}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* School Announcements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
            <span>School Announcements</span>
          </h2>
          <span className="inline-flex px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-gray-200 text-gray-700 rounded-full">
            3 new
          </span>
        </div>
        
        <div className="space-y-2 sm:space-y-3">
          {announcements.map((announcement, idx) => (
            <AnnouncementItem 
              key={idx} 
              announcement={announcement} 
              delay={0.45 + idx * 0.05}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default StudentDashboard;