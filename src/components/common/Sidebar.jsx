import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  User, 
  BookOpen, 
  CreditCard, 
  FileText, 
  Users,
  BarChart3,
  Settings,
  LogOut,
  School,
  X,
  Calendar,
  DollarSign,
  PieChart,
  TrendingUp,
  Layers,
  FileSpreadsheet,
  Menu,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
const _motion = motion;

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const currentPath = location.pathname;
  
  let role = 'student';
  if (currentPath.includes('/teacher')) role = 'teacher';
  else if (currentPath.includes('/accountant')) role = 'accountant';

  const studentNav = [
    { name: 'Dashboard', icon: Home, path: '/student' },
    { name: 'Academic Records', icon: BookOpen, path: '/student/academic' },
    { name: 'Fee Payments', icon: CreditCard, path: '/student/fees' },
    { name: 'Assignments', icon: FileText, path: '/student/assignments' },
    { name: 'Profile', icon: User, path: '/student/profile' },
  ];

  const teacherNav = [
    { name: 'Dashboard', icon: Home, path: '/teacher' },
    { name: 'Gradebook', icon: BookOpen, path: '/teacher/gradebook' },
    { name: 'Assignments', icon: FileText, path: '/teacher/assignments' },
    { name: 'My Classes', icon: Users, path: '/teacher/classes' },
    { name: 'Profile', icon: User, path: '/teacher/profile' },
  ];

  const accountantNav = [
    { name: 'Dashboard', icon: Home, path: '/accountant' },
    { name: 'Salary Processing', icon: CreditCard, path: '/accountant/salary' },
    { name: 'Expense Management', icon: BarChart3, path: '/accountant/expenses' },
    { name: 'Fee Collection', icon: Users, path: '/accountant/fees' },
    { name: 'Transactions', icon: FileSpreadsheet, path: '/accountant/transactions' },
  ];

  const termAllocationNav = [
    { name: 'Term Fee Dashboard', icon: BarChart3, path: '/accountant/term-fees', exact: true },
    { name: 'Term Management', icon: Calendar, path: '/accountant/term-fees/management' },
    { name: 'Fee Structures', icon: Layers, path: '/accountant/term-fees/structures' },
    { name: 'Additional Fees', icon: TrendingUp, path: '/accountant/term-fees/additional-fees' },
    { name: 'Fee Reports', icon: PieChart, path: '/accountant/term-fees/reports' },
  ];

  const navItems = role === 'student' ? studentNav : role === 'teacher' ? teacherNav : accountantNav;

  const getUserInfo = () => {
    if (!user) return { name: 'User', id: 'N/A' };
    
    switch(role) {
      case 'student': 
        return { 
          name: user.fullName || 'Student', 
          id: user.id ? `STU${user.id.substring(0, 8).toUpperCase()}` : 'STU000000' 
        };
      case 'teacher': 
        return { 
          name: user.fullName || 'Teacher', 
          id: user.id ? `TCH${user.id.substring(0, 8).toUpperCase()}` : 'TCH000000' 
        };
      case 'accountant': 
        return { 
          name: user.fullName || 'Accountant', 
          id: user.id ? `ACC${user.id.substring(0, 8).toUpperCase()}` : 'ACC000000' 
        };
      default: 
        return { 
          name: user.fullName || user.username || 'User', 
          id: user.id ? user.id.substring(0, 8).toUpperCase() : 'N/A' 
        };
    }
  };

  const userInfo = getUserInfo();

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) onClose();
  };

  const handleLogout = async () => {
    await logout();
  };

  const handleHomeClick = () => {
    window.location.href = '/';
    if (window.innerWidth < 1024) onClose();
  };

  // Animation variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.2 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  const sidebarVariants = {
    hidden: { x: '-100%' },
    visible: { 
      x: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 200,
        duration: 0.3
      }
    },
    exit: {
      x: '-100%',
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 200,
        duration: 0.3
      }
    }
  };



  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  return (
    <>
      {/* Mobile Overlay with Framer Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar with Framer Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="sidebar"
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="lg:hidden fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] z-50 bg-white shadow-2xl flex flex-col"
          >
            {/* Mobile Header */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <motion.div 
                  className="flex items-center gap-2.5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <motion.div 
                    className="p-2 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <School className="w-5 h-5 text-white" />
                  </motion.div>
                  <div>
                    <h2 className="font-bold text-gray-900 text-sm">Springfield High</h2>
                    <p className="text-[10px] text-gray-500 capitalize">{role} Portal</p>
                  </div>
                </motion.div>
                <motion.button
                  onClick={onClose}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors touch-manipulation"
                  aria-label="Close menu"
                  whileHover={{ scale: 1.1, backgroundColor: '#f3f4f6', rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* User Info Card - Mobile Optimized */}
              <motion.div 
                className="bg-linear-to-r from-gray-50 to-gray-100/50 p-3 rounded-xl border border-gray-200"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.02, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              >
                <div className="flex items-center gap-2">
                  <motion.div 
                    className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0"
                    whileHover={{ scale: 1.1, backgroundColor: '#bfdbfe' }}
                  >
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{userInfo.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <p className="text-[9px] text-gray-500 font-mono">{userInfo.id}</p>
                      <motion.span 
                        className="text-[8px] px-1.5 py-0.5 bg-gray-200 text-gray-700 rounded-full"
                        whileHover={{ scale: 1.1, backgroundColor: '#e5e7eb' }}
                      >
                        {user?.role || role}
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Navigation - Scrollable Area */}
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              {/* Home Button */}
              <motion.button
                onClick={handleHomeClick}
                className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors mb-1 touch-manipulation"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.25 }}
                whileHover={{ backgroundColor: '#f3f4f6', x: 8 }}
                whileTap={{ scale: 0.98 }}
              >
                <Home className="w-5 h-5 shrink-0" />
                <span className="text-sm">Home</span>
              </motion.button>

              {/* Main Navigation Items */}
              <div className="space-y-0.5">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.3 + index * 0.05 }}
                    whileHover={{ x: 4 }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === `/${role}`}
                      className={({ isActive }) =>
                        `flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm font-medium transition-colors touch-manipulation ${
                          isActive 
                            ? 'bg-linear-to-r from-blue-50 to-blue-100/50 text-blue-700' 
                            : 'text-gray-700 hover:bg-gray-100'
                        }`
                      }
                      onClick={handleLinkClick}
                    >
                      <item.icon className="w-5 h-5 shrink-0" />
                      <span className="text-sm">{item.name}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              {/* Term Allocation Section for Accountant */}
              {role === 'accountant' && (
                <motion.div 
                  className="mt-6 pt-4 border-t border-gray-200"
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.5 }}
                >
                  <motion.div 
                    className="flex items-center gap-2 px-3 mb-2"
                    whileHover={{ x: 4 }}
                  >
                    <DollarSign className="w-4 h-4 text-indigo-500" />
                    <h3 className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      Term Allocations
                    </h3>
                  </motion.div>
                  <div className="space-y-0.5">
                    {termAllocationNav.map((item, index) => (
                      <motion.div
                        key={item.name}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 0.55 + index * 0.05 }}
                        whileHover={{ x: 4 }}
                      >
                        <NavLink
                          to={item.path}
                          end={item.exact}
                          className={({ isActive }) =>
                            `flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm font-medium transition-colors touch-manipulation ${
                              isActive 
                                ? 'bg-linear-to-r from-indigo-50 to-indigo-100/50 text-indigo-700' 
                                : 'text-gray-700 hover:bg-gray-100'
                            }`
                          }
                          onClick={handleLinkClick}
                        >
                          <item.icon className="w-5 h-5 shrink-0" />
                          <span className="text-sm">{item.name}</span>
                        </NavLink>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </nav>

            {/* Bottom Actions */}
            <motion.div 
              className="px-3 py-4 border-t border-gray-200 bg-white"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.7 }}
            >
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.75 }}
                whileHover={{ x: 4 }}
              >
                <NavLink
                  to="/settings"
                  className={({ isActive }) =>
                    `flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm font-medium transition-colors touch-manipulation ${
                      isActive 
                        ? 'bg-linear-to-r from-gray-100 to-gray-200/50 text-gray-900' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`
                  }
                  onClick={handleLinkClick}
                >
                  <Settings className="w-5 h-5 shrink-0" />
                  <span className="text-sm">Settings</span>
                </NavLink>
              </motion.div>
              
              <motion.button 
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors touch-manipulation mt-1"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.8 }}
                whileHover={{ backgroundColor: '#fee2e2', x: 8 }}
                whileTap={{ scale: 0.98 }}
              >
                <LogOut className="w-5 h-5 shrink-0" />
                <span className="text-sm">Logout</span>
              </motion.button>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside 
        className="hidden lg:flex flex-col w-72 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 shadow-sm shrink-0 mt-16"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col h-full">
          {/* Desktop Header */}
          <motion.div 
            className="p-5 border-b border-gray-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <motion.div 
              className="flex items-center gap-3 mb-5"
              whileHover={{ x: 4 }}
            >
              <motion.div 
                className="p-2.5 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm"
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <School className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Springfield High</h1>
                <p className="text-xs text-gray-500 capitalize mt-0.5">{role} Portal</p>
              </div>
            </motion.div>

            {/* Home Button */}
            <motion.button
              onClick={handleHomeClick}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              whileHover={{ x: 4, backgroundColor: '#f3f4f6' }}
              whileTap={{ scale: 0.98 }}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </motion.button>

            {/* User Info */}
            <motion.div 
              className="mt-4 p-3 bg-linear-to-r from-gray-50 to-gray-100/50 rounded-lg border border-gray-200"
              whileHover={{ scale: 1.02, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            >
              <p className="font-medium text-gray-900 text-sm">{userInfo.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-xs text-gray-500 font-mono">{userInfo.id}</p>
                <motion.span 
                  className="text-[10px] px-1.5 py-0.5 bg-gray-200 text-gray-700 rounded-full"
                  whileHover={{ scale: 1.1, backgroundColor: '#e5e7eb' }}
                >
                  {user?.role || role}
                </motion.span>
              </div>
            </motion.div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-0.5">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  whileHover={{ x: 4 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === `/${role}`}
                    className={({ isActive }) =>
                      `flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive 
                          ? 'bg-linear-to-r from-blue-50 to-blue-100/50 text-blue-700' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`
                    }
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </NavLink>
                </motion.div>
              ))}
            </div>

            {/* Desktop Term Allocation */}
            {role === 'accountant' && (
              <motion.div 
                className="mt-6 pt-4 border-t border-gray-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <motion.div 
                  className="flex items-center gap-2 px-3 mb-2"
                  whileHover={{ x: 4 }}
                >
                  <DollarSign className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Term Allocations
                  </h3>
                </motion.div>
                <div className="space-y-0.5">
                  {termAllocationNav.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + index * 0.05 }}
                      whileHover={{ x: 4 }}
                    >
                      <NavLink
                        to={item.path}
                        end={item.exact}
                        className={({ isActive }) =>
                          `flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                            isActive 
                              ? 'bg-linear-to-r from-indigo-50 to-indigo-100/50 text-indigo-700' 
                              : 'text-gray-700 hover:bg-gray-100'
                          }`
                        }
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.name}</span>
                      </NavLink>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </nav>

          {/* Desktop Bottom Actions */}
          <motion.div 
            className="p-4 border-t border-gray-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              whileHover={{ x: 4 }}
            >
              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  `flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-linear-to-r from-gray-100 to-gray-200/50 text-gray-900' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </NavLink>
            </motion.div>

            <motion.button 
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors mt-1"
              whileHover={{ x: 4, backgroundColor: '#fee2e2' }}
              whileTap={{ scale: 0.98 }}
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.aside>


    </>
  );
};

export default Sidebar;