import React from 'react';
import { Calendar, Clock, CheckCircle, AlertTriangle, Upload, FileText, BookOpen, ChevronRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// eslint-disable-next-line no-unused-vars
const motionObject = motion;

// Stat Card component (keep as is)
const StatCard = ({ stat, index, color }) => {
  const colorClasses = {
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    blue: 'bg-blue-50 text-blue-600',
    yellow: 'bg-yellow-50 text-yellow-600'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`p-3 sm:p-4 ${colorClasses[color]} rounded-lg text-center`}
    >
      <div className="text-xl sm:text-2xl md:text-3xl font-bold">{stat.value}</div>
      <div className="text-xs sm:text-sm text-gray-600 mt-1">{stat.label}</div>
      <p className="text-[8px] sm:text-xs text-gray-500 mt-1 sm:mt-2">{stat.detail}</p>
    </motion.div>
  );
};

// Pending Assignment Card (keep as is)
const PendingAssignmentCard = ({ assignment, index }) => {
  const getSubjectColor = (subject) => {
    switch(subject) {
      case 'Mathematics': return 'bg-blue-100 text-blue-600';
      case 'Science': return 'bg-green-100 text-green-600';
      case 'English': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const subjectColor = getSubjectColor(assignment.subject);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="p-4 border border-gray-200 rounded-lg hover:border-red-300 transition-all bg-white"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className={`p-2 sm:p-2.5 rounded-lg ${subjectColor} shrink-0`}>
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm sm:text-base">{assignment.subject}</h3>
            <p className="text-xs sm:text-sm text-gray-600">{assignment.title}</p>
          </div>
        </div>
        <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-full whitespace-nowrap ${
          assignment.status === 'not-started' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {assignment.status === 'not-started' ? 'NOT STARTED' : 'IN PROGRESS'}
        </span>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3">
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] sm:text-[10px] text-gray-500">Assigned</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Calendar className="w-3 h-3 text-gray-400" />
            <span className="text-xs sm:text-sm">{assignment.assigned}</span>
          </div>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] sm:text-[10px] text-gray-500">Due</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3 text-red-400" />
            <span className="text-xs sm:text-sm font-medium text-red-600">{assignment.due}</span>
          </div>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] sm:text-[10px] text-gray-500">Max Marks</p>
          <p className="text-xs sm:text-sm font-medium">{assignment.maxMarks}</p>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] sm:text-[10px] text-gray-500">Status</p>
          <p className={`text-xs sm:text-sm font-medium ${
            assignment.status === 'not-started' ? 'text-red-600' : 'text-yellow-600'
          }`}>
            {assignment.status === 'not-started' ? 'Not Started' : `${assignment.progress}%`}
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mb-3 p-2 bg-blue-50 rounded-lg">
        <p className="text-[10px] sm:text-xs text-gray-700">{assignment.instructions}</p>
      </div>

      {/* Attachment */}
      {assignment.attachment && (
        <div className="mb-3 p-2 bg-gray-50 rounded-lg flex items-center gap-2">
          <FileText className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
          <span className="text-[10px] sm:text-xs text-blue-600 truncate flex-1">{assignment.attachment}</span>
          <button className="text-[8px] sm:text-[10px] text-gray-500 hover:text-gray-700">Download</button>
        </div>
      )}

      {/* Progress Bar for in-progress */}
      {assignment.status === 'in-progress' && (
        <div className="mb-3">
          <div className="flex justify-between text-[10px] sm:text-xs mb-1">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium">{assignment.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
            <div className="bg-yellow-600 h-1.5 sm:h-2 rounded-full" style={{ width: `${assignment.progress}%` }}></div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col xs:flex-row gap-2">
        <button className="flex-1 flex items-center justify-center gap-1 sm:gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg text-xs sm:text-sm transition-colors">
          <Upload className="w-3 h-3 sm:w-4 sm:h-4" />
          Submit
        </button>
        <button className="flex-1 flex items-center justify-center gap-1 sm:gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg text-xs sm:text-sm transition-colors">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          Extension
        </button>
      </div>
    </motion.div>
  );
};

// Submitted Assignment Card (keep as is)
const SubmittedAssignmentCard = ({ assignment, index }) => {
  const getGradeColor = (grade) => {
    if (grade === 'A+' || grade === 'A') return 'bg-green-100 text-green-700 border-green-200';
    if (grade === 'B+') return 'bg-blue-100 text-blue-700 border-blue-200';
    return 'bg-yellow-100 text-yellow-700 border-yellow-200';
  };

  const gradeColor = getGradeColor(assignment.grade);
  const percentage = Math.round((assignment.marks / assignment.maxMarks) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1 }}
      className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-all bg-white"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-gray-900 text-sm sm:text-base">{assignment.subject}</h3>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{assignment.title}</p>
        </div>
        <div className="text-right">
          <div className="text-base sm:text-lg font-bold text-green-700">{assignment.marks}/{assignment.maxMarks}</div>
          <span className={`inline-flex px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-full border ${gradeColor}`}>
            {assignment.grade} ({percentage}%)
          </span>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] sm:text-[10px] text-gray-500">Submitted</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Calendar className="w-3 h-3 text-gray-400" />
            <span className="text-xs sm:text-sm">{assignment.submitted}</span>
          </div>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] sm:text-[10px] text-gray-500">Grade</p>
          <p className="text-xs sm:text-sm font-medium">{assignment.grade}</p>
        </div>
      </div>

      {/* Feedback */}
      <div className="mb-3 p-2 bg-gray-50 rounded-lg">
        <p className="text-[10px] sm:text-xs text-gray-700 italic">"{assignment.feedback}"</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button className="flex-1 flex items-center justify-center gap-1 text-xs sm:text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 py-1.5 rounded-lg transition-colors">
          View Submission
        </button>
        <button className="flex-1 flex items-center justify-center gap-1 text-xs sm:text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-50 py-1.5 rounded-lg transition-colors">
          <Download className="w-3 h-3 sm:w-4 sm:h-4" />
          Feedback
        </button>
      </div>
    </motion.div>
  );
};

const Assignments = () => {
  const pendingAssignments = [
    {
      subject: 'Mathematics',
      title: 'Trigonometry Problems',
      assigned: 'Mar 14',
      due: 'Tomorrow',
      maxMarks: 20,
      status: 'not-started',
      instructions: 'Solve problems 1-10 from Chapter 8',
      attachment: 'trigonometry_problems.pdf'
    },
    {
      subject: 'Science',
      title: 'Solar System Model',
      assigned: 'Mar 1',
      due: 'Mar 20',
      maxMarks: 50,
      status: 'in-progress',
      progress: 60,
      instructions: 'Upload photos of your model',
      attachment: null
    }
  ];

  const submittedAssignments = [
    {
      subject: 'English',
      title: '"Importance of Reading" Essay',
      submitted: 'Mar 13',
      marks: 42,
      maxMarks: 50,
      grade: 'B+',
      feedback: 'Good arguments, needs better conclusion'
    },
    {
      subject: 'Computer Science',
      title: 'HTML Website Project',
      submitted: 'Mar 10',
      marks: 48,
      maxMarks: 50,
      grade: 'A+',
      feedback: 'Excellent design and code quality'
    },
    {
      subject: 'History',
      title: 'World War I Timeline',
      submitted: 'Mar 5',
      marks: 45,
      maxMarks: 50,
      grade: 'A',
      feedback: 'Well researched, good chronology'
    }
  ];

  const stats = [
    { value: '12', label: 'Submitted', detail: 'This semester', color: 'green' },
    { value: '2', label: 'Pending', detail: '1 due tomorrow', color: 'red' },
    { value: '88%', label: 'Avg Score', detail: 'Across all subjects', color: 'blue' },
    { value: '3', label: 'Late', detail: 'This academic year', color: 'yellow' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 space-y-4 sm:space-y-5 md:space-y-6">
      {/* Header - Simplified without filter */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Homework & Assignments</h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">John Smith • Grade 10-A</p>
          </div>
          <span className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-gray-200 text-gray-800 rounded-full w-fit">
            {pendingAssignments.length} Pending
          </span>
        </div>
      </motion.div>

      {/* Statistics - 2x2 grid on mobile */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
        {stats.map((stat, idx) => (
          <StatCard key={idx} stat={stat} index={idx} color={stat.color} />
        ))}
      </div>

      {/* Pending Assignments */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
            <span>Pending Assignments</span>
          </h2>
          <span className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-red-100 text-red-700 rounded-full">
            {pendingAssignments.length} pending
          </span>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {pendingAssignments.map((assignment, index) => (
            <PendingAssignmentCard key={index} assignment={assignment} index={index} />
          ))}
        </div>
      </motion.div>

      {/* Recently Submitted */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
            <span>Recently Submitted</span>
          </h2>
          <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
            View All
            <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {submittedAssignments.map((assignment, index) => (
            <SubmittedAssignmentCard key={index} assignment={assignment} index={index} />
          ))}
        </div>
      </motion.div>

      {/* Back Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        
      </motion.div>

      
    </div>
  );
};

export default Assignments;