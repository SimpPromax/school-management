import React from 'react';
import { Bell, Search, Menu, Home, User, X } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

// eslint-disable-next-line no-unused-vars
const motionObject = motion; // Used for animations throughout the component

const Header = ({ onToggleSidebar, sidebarOpen, isSearchOpen, onToggleSearch }) => {
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const getPageTitle = () => {
    const path = location.pathname;
    const titles = {
      '/': 'Home',
      '/student': 'Student Dashboard',
      '/student/academic': 'Academic Records',
      '/student/fees': 'Fee Management',
      '/student/assignments': 'Assignments',
      '/student/profile': 'Student Profile',
      '/teacher': 'Teacher Dashboard',
      '/teacher/gradebook': 'Gradebook',
      '/teacher/assignments': 'Assignment Manager',
      '/teacher/profile': 'Teacher Profile',
      '/accountant': 'Finance Dashboard',
      '/accountant/salary': 'Salary Processing',
      '/accountant/expenses': 'Expense Management',
      '/accountant/term-fees': 'Term Fee Dashboard',
      '/accountant/term-fees/management': 'Term Management',
      '/accountant/term-fees/structures': 'Fee Structures',
      '/accountant/term-fees/additional-fees': 'Additional Fees',
      '/accountant/term-fees/reports': 'Fee Reports',
    };
    return titles[path] || 'Springfield High';
  };

  const getUserInitials = () => {
    if (!user || !user.fullName) return 'U';
    
    const nameParts = user.fullName.trim().split(' ');
    if (nameParts.length === 1) {
      return nameParts[0].charAt(0).toUpperCase();
    }
    return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase();
  };

  const getUserRole = () => {
    if (!user || !user.role) {
      const path = location.pathname;
      if (path.includes('/student')) return 'Student';
      if (path.includes('/teacher')) return 'Teacher';
      if (path.includes('/accountant')) return 'Accountant';
      return 'User';
    }
    return user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase();
  };

  const getUserName = () => {
    if (user?.fullName) return user.fullName;
    if (user?.username) return user.username;
    if (user?.email) return user.email.split('@')[0];
    return 'User';
  };

  // Animation variants
  const headerVariants = {
    initial: { y: -20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.3 }
  };

  const searchVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: -10 }
  };

  const buttonVariants = {
    initial: { scale: 1 },
    tap: { scale: 0.95 },
    hover: { scale: 1.05 }
  };

  return (
    <motion.header 
      variants={headerVariants}
      initial="initial"
      animate="animate"
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-sm transition-all duration-300 ${
        sidebarOpen ? 'lg:translate-x-0' : ''
      }`}
    >
      <div className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 flex items-center justify-between">
        {/* Left: Hamburger + Title */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0 flex-1">
          {/* Hamburger (visible only on mobile) */}
          <motion.button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 sm:p-2.5 rounded-xl text-gray-700 hover:bg-gray-100/80 backdrop-blur-sm transition-colors touch-manipulation shrink-0"
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>

          {/* Home Button (always visible) */}
          <motion.div
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            className="shrink-0"
          >
            <Link
              to="/"
              className="flex items-center gap-1 sm:gap-2 text-gray-900 hover:text-blue-600 transition-colors font-medium group"
            >
              <Home className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
              <span className="text-sm sm:text-base font-semibold hidden xs:inline">Home</span>
            </Link>
          </motion.div>

          {/* Page Title - Truncated on mobile */}
          <h1 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 truncate min-w-0 flex-1">
            <span className="hidden xs:inline">/ </span>
            {getPageTitle()}
          </h1>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-4 shrink-0">
          {/* Mobile Search Toggle */}
          <motion.button
            onClick={onToggleSearch}
            className="md:hidden p-2 sm:p-2.5 text-gray-600 hover:bg-gray-100/80 rounded-xl transition-colors touch-manipulation"
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            aria-label="Toggle search"
          >
            {isSearchOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Search className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </motion.button>

          {/* Desktop Search */}
          <div className="hidden md:block relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 w-48 lg:w-64 border border-gray-300/70 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/30 text-sm bg-gray-50/50 backdrop-blur-sm placeholder-gray-500 transition-all duration-200"
            />
          </div>

          {/* Mobile Search Bar - Full Width Overlay */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                variants={searchVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="md:hidden fixed left-0 right-0 top-15 sm:top-18 p-3 bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-lg z-40"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search transactions, students..."
                    className="w-full pl-9 pr-4 py-3 border border-gray-300/70 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/30 text-sm bg-gray-50/80"
                    autoFocus
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Notifications */}
          <motion.button 
            className="relative p-2 sm:p-2.5 text-gray-600 hover:bg-gray-100/80 rounded-xl transition-colors touch-manipulation"
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </motion.button>

          {/* User Profile */}
          {isAuthenticated && user ? (
            <motion.div 
              className="flex items-center gap-2 sm:gap-3"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-linear-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center backdrop-blur-sm shadow-sm shrink-0">
                <span className="font-semibold text-white text-xs sm:text-sm md:text-base">
                  {getUserInitials()}
                </span>
              </div>
              <div className="hidden sm:block min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-900 truncate max-w-24 md:max-w-32">
                  {getUserName()}
                </p>
                <p className="text-[10px] sm:text-xs text-gray-500/80 truncate">
                  {getUserRole()}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              className="flex items-center gap-2 sm:gap-3"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-linear-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center backdrop-blur-sm shadow-sm shrink-0">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="hidden sm:block min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">Guest</p>
                <p className="text-[10px] sm:text-xs text-gray-500/80 truncate">Not logged in</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header;