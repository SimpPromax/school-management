import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Award, TrendingUp, Download, ChevronRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// eslint-disable-next-line no-unused-vars
const motionObject = motion; // Used for animations throughout the component

// Mobile Subject Card
const SubjectCard = ({ subject, index }) => {
  const getGradeColor = (grade) => {
    if (['A+', 'A', 'A-'].includes(grade)) return 'bg-green-100 text-green-700 border-green-200';
    if (['B+', 'B'].includes(grade)) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-red-100 text-red-700 border-red-200';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-green-600';
    if (percentage >= 80) return 'bg-blue-600';
    if (percentage >= 70) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 text-base">{subject.name}</h3>
          <p className="text-xs text-gray-600 mt-0.5">{subject.teacher}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getGradeColor(subject.grade)}`}>
          {subject.grade}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[10px] text-gray-500">Max Marks</p>
          <p className="text-sm font-bold text-gray-900">{subject.max}</p>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[10px] text-gray-500">Obtained</p>
          <p className="text-sm font-bold text-blue-600">{subject.obtained}</p>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-gray-600">Percentage</span>
          <span className="font-medium">{subject.percentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${getProgressColor(subject.percentage)}`}
            style={{ width: `${subject.percentage}%` }}
          ></div>
        </div>
      </div>
    </motion.div>
  );
};

// Desktop Subjects Table
const SubjectsTable = ({ subjects }) => {
  const getGradeColor = (grade) => {
    if (['A+', 'A', 'A-'].includes(grade)) return 'bg-green-100 text-green-700';
    if (['B+', 'B'].includes(grade)) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-green-600';
    if (percentage >= 80) return 'bg-blue-600';
    if (percentage >= 70) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Subject</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Max Marks</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Obtained</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Percentage</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Grade</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Teacher</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {subjects.map((subject, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-6 py-3 font-medium text-gray-900">{subject.name}</td>
              <td className="px-6 py-3">{subject.max}</td>
              <td className="px-6 py-3 font-semibold">{subject.obtained}</td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getProgressColor(subject.percentage)}`}
                      style={{ width: `${subject.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium">{subject.percentage}%</span>
                </div>
              </td>
              <td className="px-6 py-3">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getGradeColor(subject.grade)}`}>
                  {subject.grade}
                </span>
              </td>
              <td className="px-6 py-3">{subject.teacher}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Mobile Attendance Card
const AttendanceCard = ({ attendance }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">{attendance.present}</div>
          <div className="text-xs text-gray-600">Days Present</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-red-600">{attendance.absent}</div>
          <div className="text-xs text-gray-600">Days Absent</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{attendance.percentage}%</div>
          <div className="text-xs text-gray-600">Attendance Rate</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-gray-600">{attendance.total}</div>
          <div className="text-xs text-gray-600">Total Days</div>
        </div>
      </div>

      {/* Leave Details */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">Leave Details</h3>
        <div className="space-y-1.5">
          <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
            <span className="text-xs text-gray-600">Medical Leave</span>
            <span className="text-xs font-medium">{attendance.medical} days</span>
          </div>
          <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
            <span className="text-xs text-gray-600">Other Leave</span>
            <span className="text-xs font-medium">{attendance.other} days</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Desktop Attendance Summary
const AttendanceSummary = ({ attendance }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-green-600">{attendance.present}</div>
          <div className="text-sm text-gray-600">Days Present</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-red-600">{attendance.absent}</div>
          <div className="text-sm text-gray-600">Days Absent</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-blue-600">{attendance.percentage}%</div>
          <div className="text-sm text-gray-600">Attendance Rate</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-600">{attendance.total}</div>
          <div className="text-sm text-gray-600">Total Days</div>
        </div>
      </div>

      {/* Leave Details */}
      <div className="space-y-2">
        <h3 className="text-gray-700 font-medium">Leave Details</h3>
        <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
          <span className="text-sm text-gray-600">Medical Leave</span>
          <span className="font-medium">{attendance.medical} days</span>
        </div>
        <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
          <span className="text-sm text-gray-600">Other Leave</span>
          <span className="font-medium">{attendance.other} days</span>
        </div>
      </div>
    </div>
  );
};

// Mobile Activity Card
const ActivityCard = ({ activity, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-all"
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-gray-900 text-sm">{activity.activity}</h3>
          <p className="text-xs text-gray-600 mt-0.5">{activity.role}</p>
        </div>
        <span className="px-2 py-1 text-[10px] font-medium rounded-full bg-green-100 text-green-700">
          {activity.role}
        </span>
      </div>
      <p className="text-xs text-gray-600 mb-2">{activity.achievement}</p>
      <div className="flex justify-between items-center text-[10px] text-gray-500">
        <span>Active participation</span>
        <Link to="#" className="text-blue-600 hover:text-blue-800 flex items-center gap-0.5">
          Details <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </motion.div>
  );
};

// Desktop Activity List
const ActivityList = ({ extracurricular }) => {
  return (
    <div className="space-y-4">
      {extracurricular.map((activity, idx) => (
        <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-all">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-gray-900">{activity.activity}</h3>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
              {activity.role}
            </span>
          </div>
          <p className="text-gray-600 mb-2">{activity.achievement}</p>
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>Active participation throughout the year</span>
            <Link to="#" className="text-blue-600 hover:text-blue-800">View Details →</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

const AcademicRecords = () => {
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

  const subjects = [
    { name: 'Mathematics', max: 100, obtained: 85, grade: 'A', teacher: 'Ms. Sharma', percentage: 85 },
    { name: 'Science', max: 100, obtained: 88, grade: 'A', teacher: 'Mr. Patel', percentage: 88 },
    { name: 'English', max: 100, obtained: 78, grade: 'B+', teacher: 'Ms. Lee', percentage: 78 },
    { name: 'History', max: 100, obtained: 82, grade: 'A-', teacher: 'Mr. Brown', percentage: 82 },
    { name: 'Computer Science', max: 100, obtained: 92, grade: 'A+', teacher: 'Mr. Gupta', percentage: 92 },
    { name: 'Sanskrit', max: 100, obtained: 75, grade: 'B', teacher: 'Ms. Das', percentage: 75 },
  ];

  const attendance = {
    total: 90,
    present: 83,
    absent: 7,
    percentage: 92.2,
    medical: 3,
    other: 4
  };

  const extracurricular = [
    { activity: 'Football Team', role: 'Captain', achievement: 'Inter-school Champions 2023' },
    { activity: 'Science Club', role: 'Active Member', achievement: 'Participated in 5 events' },
    { activity: 'Debate Competition', role: 'Participant', achievement: '2nd Prize - District Level' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 space-y-4 sm:space-y-5 md:space-y-6">
      {/* Header - Mobile Optimized */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 md:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
              Academic Records
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">John Smith • Grade 10-A • Roll No: 25</p>
            
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3 text-gray-600 text-[10px] sm:text-xs">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
                Academic Year: 2024-2025
              </span>
            </div>
          </div>
          
          <button className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-all text-xs sm:text-sm w-full sm:w-auto">
            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
            Download Report
          </button>
        </div>
      </motion.div>

      {/* Term 1 Report */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 md:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            <h2 className="text-base sm:text-lg md:text-xl font-semibold">TERM 1 REPORT (Aug-Oct 2024)</h2>
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-6 text-right">
            <div>
              <div className="text-[10px] sm:text-xs text-gray-600">Term Total</div>
              <div className="text-sm sm:text-base md:text-lg font-bold text-blue-700">500/600 (83.3%)</div>
            </div>
            <div>
              <div className="text-[10px] sm:text-xs text-gray-600">Overall Grade</div>
              <div className="text-sm sm:text-base md:text-lg font-bold text-green-700">A-</div>
            </div>
          </div>
        </div>

        {/* Mobile swipe hint for table view */}
        {!isMobile && (
          <div className="xs:hidden flex justify-end mb-2">
            <span className="text-[10px] text-gray-400 flex items-center gap-1">
              ← Swipe for more →
            </span>
          </div>
        )}

        {/* Conditional rendering based on screen size */}
        {isMobile ? (
          // Mobile: Card View
          <div className="grid grid-cols-1 gap-3">
            {subjects.map((subject, idx) => (
              <SubjectCard key={idx} subject={subject} index={idx} />
            ))}
          </div>
        ) : (
          // Desktop: Table View
          <SubjectsTable subjects={subjects} />
        )}
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
        {/* Attendance Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 md:p-6 space-y-4 sm:space-y-6"
        >
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            <h2 className="text-base sm:text-lg md:text-xl font-semibold">ATTENDANCE SUMMARY</h2>
          </div>

          {isMobile ? (
            <AttendanceCard attendance={attendance} />
          ) : (
            <AttendanceSummary attendance={attendance} />
          )}

          {/* Attendance Trend - Mobile Optimized */}
          <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-xs sm:text-sm">Above School Average</p>
              <p className="text-[10px] sm:text-xs text-gray-600">
                Your attendance is 5% higher than school average (87.2%)
              </p>
            </div>
          </div>
        </motion.div>

        {/* Extra-Curricular Activities */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 md:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
            <h2 className="text-base sm:text-lg md:text-xl font-semibold">EXTRA-CURRICULAR ACTIVITIES</h2>
          </div>

          {isMobile ? (
            <div className="space-y-3">
              {extracurricular.map((activity, idx) => (
                <ActivityCard key={idx} activity={activity} index={idx} />
              ))}
            </div>
          ) : (
            <ActivityList extracurricular={extracurricular} />
          )}

          {/* Add Activity Button - Mobile Optimized */}
          <div className="text-center p-3 sm:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-all">
            <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium">
              + Add New Activity
            </button>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">Add your achievements and activities</p>
          </div>
        </motion.div>
      </div>

      {/* Performance Analysis */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 md:p-6 space-y-4"
      >
        <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-4">Performance Analysis</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          <div className="bg-blue-50 p-3 sm:p-4 rounded-lg flex items-center gap-3">
            <div className="bg-blue-100 p-1.5 sm:p-2 rounded-lg shrink-0">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            </div>
            <div>
              <div className="font-bold text-lg sm:text-xl md:text-2xl">↑ 8%</div>
              <div className="text-[10px] sm:text-xs text-gray-600">Improvement from Last Term</div>
            </div>
          </div>

          <div className="bg-green-50 p-3 sm:p-4 rounded-lg flex items-center gap-3">
            <div className="bg-green-100 p-1.5 sm:p-2 rounded-lg shrink-0">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            </div>
            <div>
              <div className="font-bold text-lg sm:text-xl md:text-2xl">Top 10%</div>
              <div className="text-[10px] sm:text-xs text-gray-600">Class Ranking</div>
            </div>
          </div>

          <div className="bg-purple-50 p-3 sm:p-4 rounded-lg flex items-center gap-3">
            <div className="bg-purple-100 p-1.5 sm:p-2 rounded-lg shrink-0">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
            </div>
            <div>
              <div className="font-bold text-lg sm:text-xl md:text-2xl">3/6</div>
              <div className="text-[10px] sm:text-xs text-gray-600">Subjects with A Grade</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Back to Dashboard */}
      <div className="text-center pt-2">
        <Link 
          to="/student" 
          className="inline-flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
          Back to Dashboard
        </Link>
      </div>

      {/* Mobile swipe hint for scrollable content */}
      <div className="xs:hidden flex justify-end mb-2 px-2">
        <span className="text-[10px] text-gray-400 flex items-center gap-1">
          ← Swipe for more →
        </span>
      </div>
    </div>
  );
};

export default AcademicRecords;