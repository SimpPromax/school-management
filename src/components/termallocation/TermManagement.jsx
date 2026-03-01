/* eslint-disable no-unused-vars */
import React, { useState, useMemo, useEffect, useCallback, useReducer } from 'react';
import {
  Calendar,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Save,
  X,
  Loader2,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  User,
  LogOut,
  School,
  History,
  Settings,
  FileText,
  Filter,
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';


const motionObject = motion; // Used for animations throughout the component

const MySwal = withReactContent(Swal);

// ============================================
// API SERVICE - Term Management
// ============================================

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const feeApi = axios.create({
  baseURL: `${API_BASE_URL}/v1/fee-management`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  }
});

feeApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

feeApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      handleUnauthorized();
    }
    return Promise.reject(error);
  }
);

const handleApiResponse = (response) => {
  const responseData = response.data;
  
  if (!responseData) {
    throw new Error('No response data received');
  }

  if (responseData.success === false) {
    const error = new Error(responseData.message || 'Request failed');
    error.response = response;
    throw error;
  }

  return responseData.data || responseData;
};

const handleApiError = (error, context = '') => {
  console.error(`API Error in ${context}:`, error.response?.data || error.message);

  if (error.response) {
    const errorData = error.response.data;
    
    let message = 'Request failed';
    
    if (typeof errorData === 'string') {
      message = errorData;
    } else if (errorData && typeof errorData === 'object') {
      message = errorData.message || errorData.error || errorData.exception || 
               errorData.errorMessage || 'Server error occurred';
    }
    
    switch (error.response.status) {
      case 400:
        return message || 'Bad request. Please check your input.';
      case 401:
        return 'Session expired. Please login again.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return message || 'The requested resource was not found.';
      case 409:
        return message || 'Conflict: Resource already exists.';
      case 500:
        return message || 'Server error. Please try again later.';
      default:
        return message || `Error: ${error.response.status}`;
    }
  } else if (error.request) {
    return 'Network error. Please check your connection.';
  } else {
    return error.message || 'An unexpected error occurred.';
  }
};

const handleUnauthorized = () => {
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
  localStorage.removeItem('user');
  
  MySwal.fire({
    title: <span className="text-amber-600">Session Expired</span>,
    html: <p className="text-gray-700">Your session has expired. Please login again.</p>,
    icon: 'warning',
    confirmButtonText: 'Login',
    confirmButtonColor: '#3b82f6',
    showCloseButton: true,
    customClass: {
      popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4',
      title: 'text-base sm:text-lg font-bold',
      confirmButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm'
    }
  }).then(() => {
    window.location.href = '/login';
  });
};

// ========== ALERT UTILITIES ==========

const showSuccessAlert = (title, message) => {
  MySwal.fire({
    title: <span className="text-emerald-600">{title}</span>,
    html: <p className="text-gray-700">{message}</p>,
    icon: 'success',
    confirmButtonText: 'OK',
    confirmButtonColor: '#10b981',
    showCloseButton: true,
    customClass: {
      popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4',
      title: 'text-base sm:text-lg font-bold',
      confirmButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm'
    }
  });
};

const showErrorAlert = (title, message) => {
  MySwal.fire({
    title: <span className="text-rose-600">{title}</span>,
    html: <p className="text-gray-700">{message}</p>,
    icon: 'error',
    confirmButtonText: 'OK',
    confirmButtonColor: '#ef4444',
    showCloseButton: true,
    customClass: {
      popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4',
      title: 'text-base sm:text-lg font-bold',
      confirmButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm'
    }
  });
};

const showConfirmDialog = (title, message, confirmText, cancelText) => {
  return MySwal.fire({
    title: <span className="text-gray-900">{title}</span>,
    html: <p className="text-gray-700">{message}</p>,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: '#3b82f6',
    cancelButtonColor: '#6b7280',
    reverseButtons: true,
    customClass: {
      popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4',
      title: 'text-base sm:text-lg font-bold',
      confirmButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm',
      cancelButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm'
    }
  });
};

// ========== COMPONENTS ==========

const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };
  
  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-32 sm:min-h-40">
      <Loader2 className={`${sizeClasses[size]} animate-spin text-blue-600 mb-2`} />
      <span className="text-xs sm:text-sm text-gray-600">{text}</span>
    </div>
  );
};

const RoleBadge = ({ role }) => {
  const roleColors = {
    admin: 'bg-red-100 text-red-800 border-red-200',
    accountant: 'bg-blue-100 text-blue-800 border-blue-200',
    teacher: 'bg-green-100 text-green-800 border-green-200',
    parent: 'bg-purple-100 text-purple-800 border-purple-200',
    student: 'bg-amber-100 text-amber-800 border-amber-200',
    staff: 'bg-indigo-100 text-indigo-800 border-indigo-200'
  };
  
  const normalizedRole = role?.toLowerCase() || 'user';
  const color = roleColors[normalizedRole] || 'bg-gray-100 text-gray-800 border-gray-200';
  
  return (
    <span className={`inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-medium border ${color}`}>
      <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
      {normalizedRole.charAt(0).toUpperCase() + normalizedRole.slice(1)}
    </span>
  );
};

// Mobile-optimized Quick Action Card
const QuickActionCard = ({ action, index, navigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={action.action || (() => navigate(action.link))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && (action.action ? action.action() : navigate(action.link))}
    >
      <div className="flex items-start gap-2 sm:gap-3">
        <div className={`p-2 sm:p-2.5 rounded-lg ${action.color} group-hover:scale-110 transition-transform duration-300 shrink-0`}>
          <action.icon className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-xs sm:text-sm mb-0.5 truncate">{action.title}</h3>
          <p className="text-[10px] sm:text-xs text-gray-600 truncate">{action.description}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors shrink-0" />
      </div>
    </motion.div>
  );
};

// Mobile-optimized Term Card (for list view on mobile)
const TermCard = ({ term, isAdmin, isAccountant, hasRole, onEdit, onDelete, onSetCurrent }) => {
  const canManage = isAdmin || isAccountant || hasRole('ADMIN') || hasRole('ACCOUNTANT');
  
  const getStatusColor = () => {
    if (term.isCurrent) return 'bg-green-100 text-green-800 border-green-200';
    if (term.isActive) return 'bg-blue-100 text-blue-800 border-blue-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusText = () => {
    if (term.isCurrent) return 'Current';
    if (term.isActive) return 'Active';
    return 'Inactive';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-3 sm:p-4 rounded-xl border ${term.isCurrent ? 'border-green-200 bg-green-50/30' : 'border-gray-200'} hover:shadow-md transition-shadow`}
    >
      {/* Header with term name and status */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          {term.isCurrent && (
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shrink-0"></div>
          )}
          <div className="min-w-0">
            <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">{term.termName}</h3>
            <p className="text-xs text-gray-600 truncate">{term.academicYear}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${getStatusColor()}`}>
            {getStatusText()}
          </span>
          {canManage && (
            <button
              onClick={() => onEdit(term)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit term"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Dates grid - 2x2 on mobile */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] text-gray-500">Start</p>
          <p className="text-xs font-medium">
            {term.startDate ? new Date(term.startDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric'
            }) : 'N/A'}
          </p>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="text-[8px] text-gray-500">End</p>
          <p className="text-xs font-medium">
            {term.endDate ? new Date(term.endDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric'
            }) : 'N/A'}
          </p>
        </div>
        <div className="col-span-2 bg-amber-50 p-2 rounded-lg border border-amber-100">
          <div className="flex items-center justify-between">
            <p className="text-[8px] text-gray-500">Fee Due</p>
            <p className="text-xs font-medium text-amber-700">
              {term.feeDueDate ? new Date(term.feeDueDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              }) : 'Not set'}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      {canManage && !term.isCurrent && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => onSetCurrent(term.id)}
            className="flex-1 flex items-center justify-center gap-1 bg-green-600 hover:bg-green-700 text-white py-1.5 px-3 rounded-lg text-xs font-medium transition-colors"
          >
            <CheckCircle className="w-3 h-3" />
            Set Current
          </button>
          <button
            onClick={() => onDelete(term.id)}
            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
            title="Delete term"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </motion.div>
  );
};

// ========== STATE MANAGEMENT ==========

const initialState = {
  terms: [],
  currentTerm: null,
  academicYearHistory: [],
  loadingStates: {
    terms: false,
    settingCurrent: false,
    savingTerm: false,
    deletingTerm: false,
    refreshing: false
  },
  errors: {
    terms: null,
    save: null,
    delete: null
  }
};

function termReducer(state, action) {
  switch (action.type) {
    case 'SET_TERMS':
      return {
        ...state,
        terms: action.payload,
        errors: { ...state.errors, terms: null }
      };
    case 'SET_CURRENT_TERM':
      return { ...state, currentTerm: action.payload };
    case 'SET_ACADEMIC_YEAR_HISTORY':
      return { ...state, academicYearHistory: action.payload };
    case 'SET_LOADING':
      return {
        ...state,
        loadingStates: { ...state.loadingStates, ...action.payload }
      };
    case 'SET_ERROR':
      return {
        ...state,
        errors: { ...state.errors, [action.payload.key]: action.payload.error }
      };
    case 'RESET_ERRORS':
      return {
        ...state,
        errors: initialState.errors
      };
    default:
      return state;
  }
}

// ========== FORM VALIDATION ==========

const validateTermForm = (formData) => {
  const errors = {};
  
  if (!formData.termName.trim()) {
    errors.termName = 'Term name is required';
  }
  
  if (!formData.startDate) {
    errors.startDate = 'Start date is required';
  }
  
  if (!formData.endDate) {
    errors.endDate = 'End date is required';
  }
  
  if (!formData.feeDueDate) {
    errors.feeDueDate = 'Fee due date is required';
  }
  
  if (formData.startDate && formData.endDate) {
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    
    if (end <= start) {
      errors.endDate = 'End date must be after start date';
    }
  }
  
  if (formData.feeDueDate && formData.endDate) {
    const due = new Date(formData.feeDueDate);
    const end = new Date(formData.endDate);
    
    if (due > end) {
      errors.feeDueDate = 'Fee due date cannot be after term end date';
    }
  }
  
  return errors;
};

// ========== MAIN COMPONENT ==========

const TermManagement = () => {
  const navigate = useNavigate();
  const { 
    user, 
    isAuthenticated, 
    isAdmin, 
    isAccountant, 
    hasRole, 
    hasAnyRole,
    logout
  } = useAuth();
  
  const [state, dispatch] = useReducer(termReducer, initialState);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards' for mobile

  // ========== DATA FETCHING ==========

  const setLoadingState = useCallback((key, value) => {
    dispatch({ type: 'SET_LOADING', payload: { [key]: value } });
  }, []);

  const setError = useCallback((key, error) => {
    dispatch({ type: 'SET_ERROR', payload: { key, error } });
  }, []);

  const fetchTerms = useCallback(async () => {
    setLoadingState('terms', true);
    try {
      const response = await feeApi.get('/terms');
      const responseData = handleApiResponse(response);
      
      let termsArray = [];
      let currentTerm = null;
      
      if (Array.isArray(responseData)) {
        termsArray = responseData;
        currentTerm = termsArray.find(term => term.isCurrent === true);
      } else if (responseData && typeof responseData === 'object') {
        if (Array.isArray(responseData.terms)) {
          termsArray = responseData.terms;
          currentTerm = responseData.currentTerm || termsArray.find(term => term.isCurrent === true);
        } else if (Array.isArray(responseData.data)) {
          termsArray = responseData.data;
          currentTerm = responseData.currentTerm || termsArray.find(term => term.isCurrent === true);
        } else if (Array.isArray(responseData.content)) {
          termsArray = responseData.content;
          currentTerm = responseData.currentTerm || termsArray.find(term => term.isCurrent === true);
        }
      }
      
      if (!Array.isArray(termsArray)) {
        termsArray = [];
      }
      
      termsArray = termsArray.map(term => ({
        id: term.id || term.termId,
        termName: term.termName || term.name || '',
        academicYear: term.academicYear || '',
        startDate: term.startDate,
        endDate: term.endDate,
        feeDueDate: term.feeDueDate,
        isCurrent: Boolean(term.isCurrent || term.current),
        isActive: term.isActive !== false,
        status: term.status || 'ACTIVE'
      }));
      
      dispatch({
        type: 'SET_TERMS',
        payload: termsArray
      });
      
      if (currentTerm) {
        const normalizedCurrentTerm = {
          id: currentTerm.id || currentTerm.termId,
          termName: currentTerm.termName || currentTerm.name || '',
          academicYear: currentTerm.academicYear || '',
          startDate: currentTerm.startDate,
          endDate: currentTerm.endDate,
          feeDueDate: currentTerm.feeDueDate,
          isCurrent: true,
          isActive: currentTerm.isActive !== false,
          status: currentTerm.status || 'ACTIVE'
        };
        
        dispatch({
          type: 'SET_CURRENT_TERM',
          payload: normalizedCurrentTerm
        });
      }
      
    } catch (error) {
      const errorMessage = handleApiError(error, 'fetching terms');
      setError('terms', errorMessage);
      console.error('Terms fetch error:', error);
    } finally {
      setLoadingState('terms', false);
    }
  }, [setLoadingState, setError]);

  const fetchAcademicYearHistory = useCallback(async () => {
    try {
      const response = await feeApi.get('/terms');
      const responseData = handleApiResponse(response);
      
      let allTerms = [];
      
      if (Array.isArray(responseData)) {
        allTerms = responseData;
      } else if (responseData && typeof responseData === 'object') {
        if (Array.isArray(responseData.terms)) {
          allTerms = responseData.terms;
        } else if (Array.isArray(responseData.data)) {
          allTerms = responseData.data;
        } else if (Array.isArray(responseData.content)) {
          allTerms = responseData.content;
        }
      }
      
      if (Array.isArray(allTerms)) {
        const years = {};
        allTerms.forEach(term => {
          const academicYear = term.academicYear || 'Unknown';
          if (!years[academicYear]) {
            years[academicYear] = {
              academicYear,
              terms: [],
              totalCollections: 0,
              collectionRate: 0,
              totalStudents: 0
            };
          }
          years[academicYear].terms.push(term);
        });
        
        const history = Object.values(years)
          .map(year => ({
            ...year,
            isCurrent: year.terms.some(t => t.isCurrent === true),
            totalStudents: year.terms.reduce((sum, term) => sum + (term.totalStudents || 0), 0),
            totalCollections: year.terms.reduce((sum, term) => sum + (term.collectedAmount || 0), 0),
            collectionRate: year.terms.length > 0 
              ? year.terms.reduce((sum, term) => sum + (term.collectionRate || 0), 0) / year.terms.length
              : 0
          }))
          .sort((a, b) => b.academicYear.localeCompare(a.academicYear));
        
        dispatch({
          type: 'SET_ACADEMIC_YEAR_HISTORY',
          payload: history
        });
      }
    } catch (error) {
      console.error('Academic year history error:', error);
    }
  }, []);

  // ========== REFRESH FUNCTION ==========

  const refreshAllData = useCallback(async () => {
    dispatch({ type: 'RESET_ERRORS' });
    setLoadingState('refreshing', true);
    
    try {
      await fetchTerms();
      showSuccessAlert(
        'Data Refreshed',
        'All term data has been refreshed successfully.'
      );
      return true;
    } catch (error) {
      console.error('Refresh error:', error);
      showErrorAlert('Refresh Failed', 'Failed to refresh term data');
      return false;
    } finally {
      setLoadingState('refreshing', false);
    }
  }, [fetchTerms, setLoadingState]);

  // ========== INITIAL LOAD ==========

  useEffect(() => {
    const loadInitialData = async () => {
      if (!isAuthenticated) {
        navigate('/login');
        return;
      }
      
      try {
        await fetchTerms();
      } catch (error) {
        console.error('Initial load error:', error);
      }
    };
    
    loadInitialData();
  }, [isAuthenticated, navigate, fetchTerms]);

  // Detect screen size and set view mode
  useEffect(() => {
    const checkScreenSize = () => {
      setViewMode(window.innerWidth < 768 ? 'cards' : 'table');
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // ========== SWEETALERT2 FORM HANDLING ==========

  const showTermForm = (term = null) => {
    const isEdit = !!term;
    const defaultFormData = {
      termName: term?.termName || '',
      academicYear: term?.academicYear || `${new Date().getFullYear()}`,
      startDate: term?.startDate?.split('T')[0] || '',
      endDate: term?.endDate?.split('T')[0] || '',
      feeDueDate: term?.feeDueDate?.split('T')[0] || '',
      isActive: term?.isActive !== false,
      isCurrent: term?.isCurrent || false
    };

    MySwal.fire({
      title: <span className="text-gray-900">{isEdit ? 'Edit Term' : 'Create New Term'}</span>,
      html: (
        <div className="text-left space-y-4 sm:space-y-6 max-h-[70vh] overflow-y-auto px-2 sm:px-4">
          {/* Term Name */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
              Term Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="termName"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-20 transition-all duration-200 text-sm"
              defaultValue={defaultFormData.termName}
              placeholder="e.g., Term 1 2026"
            />
          </div>

          {/* Academic Year */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
              Academic Year <span className="text-red-500">*</span>
            </label>
            <select
              id="academicYear"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-20 transition-all duration-200 bg-white text-sm"
              defaultValue={defaultFormData.academicYear}
            >
              <option value="">Select Year</option>
              {Array.from({length: 5}, (_, i) => new Date().getFullYear() + i).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Dates Grid - Stack on mobile, 3 columns on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="startDate"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-20 transition-all duration-200 text-sm"
                defaultValue={defaultFormData.startDate}
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                End Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="endDate"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-20 transition-all duration-200 text-sm"
                defaultValue={defaultFormData.endDate}
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                Fee Due Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="feeDueDate"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-20 transition-all duration-200 text-sm"
                defaultValue={defaultFormData.feeDueDate}
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="space-y-3 sm:space-y-4">
            <label className="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  id="isActive"
                  className="sr-only"
                  defaultChecked={defaultFormData.isActive}
                />
                <div className={`w-10 sm:w-12 h-5 sm:h-6 rounded-full transition-all duration-200 ${
                  defaultFormData.isActive ? 'bg-indigo-600' : 'bg-gray-300'
                }`}>
                  <div className={`absolute top-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white transition-all duration-200 ${
                    defaultFormData.isActive ? 'left-5 sm:left-6' : 'left-0.5'
                  }`}></div>
                </div>
              </div>
              <span className="text-xs sm:text-sm font-medium text-gray-700">Active Term</span>
            </label>
            
            {!isEdit && (
              <label className="flex items-center gap-2 sm:gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    id="isCurrent"
                    className="sr-only"
                    defaultChecked={defaultFormData.isCurrent}
                  />
                  <div className={`w-10 sm:w-12 h-5 sm:h-6 rounded-full transition-all duration-200 ${
                    defaultFormData.isCurrent ? 'bg-green-600' : 'bg-gray-300'
                  }`}>
                    <div className={`absolute top-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white transition-all duration-200 ${
                      defaultFormData.isCurrent ? 'left-5 sm:left-6' : 'left-0.5'
                    }`}></div>
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-700">Set as Current Term</span>
              </label>
            )}
          </div>
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: isEdit ? 'Update Term' : 'Create Term',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#6b7280',
      width: window.innerWidth < 640 ? '95%' : 600,
      customClass: {
        popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4',
        title: 'text-base sm:text-lg font-bold mb-4',
        confirmButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm',
        cancelButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm',
        htmlContainer: 'overflow-visible'
      },
      preConfirm: () => {
        const formData = {
          termName: document.getElementById('termName').value,
          academicYear: document.getElementById('academicYear').value,
          startDate: document.getElementById('startDate').value,
          endDate: document.getElementById('endDate').value,
          feeDueDate: document.getElementById('feeDueDate').value,
          isActive: document.getElementById('isActive').checked,
          isCurrent: document.getElementById('isCurrent')?.checked || false
        };

        const errors = validateTermForm(formData);
        
        if (Object.keys(errors).length > 0) {
          const errorMessages = Object.values(errors).join('<br>');
          MySwal.showValidationMessage(`Please fix the following errors:<br>${errorMessages}`);
          return false;
        }

        return formData;
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        await handleSaveTerm(result.value, term?.id);
      }
    });
  };

  // ========== ACTION HANDLERS ==========

  const handleSaveTerm = async (formData, termId = null) => {
    setLoadingState('savingTerm', true);
    
    MySwal.fire({
      title: termId ? 'Updating Term...' : 'Creating Term...',
      text: 'Please wait while we save your changes.',
      icon: 'info',
      showConfirmButton: false,
      allowOutsideClick: false,
      customClass: {
        popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4'
      },
      didOpen: () => {
        MySwal.showLoading();
      }
    });
    
    try {
      if (termId) {
        const response = await feeApi.put(`/terms/${termId}`, formData);
        handleApiResponse(response);
        showSuccessAlert('Term Updated', 'Term has been updated successfully!');
      } else {
        const response = await feeApi.post('/terms', formData);
        handleApiResponse(response);
        showSuccessAlert('Term Created', 'Term has been created successfully!');
      }
      
      await fetchTerms();
      
    } catch (error) {
      const errorMessage = handleApiError(error, 'saving term');
      showErrorAlert('Save Failed', errorMessage);
      console.error('Save term error:', error);
    } finally {
      setLoadingState('savingTerm', false);
    }
  };

  const handleDelete = async (termId) => {
    if (!isAdmin && !hasRole('ADMIN')) {
      showErrorAlert(
        'Access Denied',
        'Only administrators can delete terms'
      );
      return;
    }
    
    const result = await showConfirmDialog(
      'Delete Term',
      'Are you sure you want to delete this term? This action cannot be undone.',
      'Yes, delete it',
      'Cancel'
    );

    if (!result.isConfirmed) return;

    setLoadingState('deletingTerm', true);
    
    MySwal.fire({
      title: 'Deleting Term...',
      text: 'Please wait while we delete the term.',
      icon: 'info',
      showConfirmButton: false,
      allowOutsideClick: false,
      customClass: {
        popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4'
      },
      didOpen: () => {
        MySwal.showLoading();
      }
    });
    
    try {
      const response = await feeApi.delete(`/terms/${termId}`);
      handleApiResponse(response);
      
      MySwal.close();
      showSuccessAlert('Term Deleted', 'Term has been deleted successfully.');
      await fetchTerms();
      
    } catch (error) {
      MySwal.close();
      const errorMessage = handleApiError(error, 'deleting term');
      showErrorAlert('Delete Failed', errorMessage);
      console.error('Delete term error:', error);
    } finally {
      setLoadingState('deletingTerm', false);
    }
  };

  const handleSetCurrent = async (termId) => {
    if (!isAdmin && !isAccountant && !hasRole('ADMIN') && !hasRole('ACCOUNTANT')) {
      showErrorAlert(
        'Access Denied',
        'Only administrators or accountants can set current term'
      );
      return;
    }
    
    const result = await showConfirmDialog(
      'Set Current Term',
      'Are you sure you want to set this term as the current term?',
      'Yes, set as current',
      'Cancel'
    );

    if (!result.isConfirmed) return;

    setLoadingState('settingCurrent', true);
    
    MySwal.fire({
      title: 'Setting Current Term...',
      text: 'Please wait while we update the current term.',
      icon: 'info',
      showConfirmButton: false,
      allowOutsideClick: false,
      customClass: {
        popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4'
      },
      didOpen: () => {
        MySwal.showLoading();
      }
    });
    
    try {
      const response = await feeApi.post(`/terms/${termId}/set-current`);
      const updatedTerm = handleApiResponse(response);
      
      MySwal.close();
      
      dispatch({
        type: 'SET_CURRENT_TERM',
        payload: { ...updatedTerm, isCurrent: true }
      });
      
      const updatedTerms = state.terms.map(term => ({
        ...term,
        isCurrent: term.id === termId
      }));
      
      dispatch({
        type: 'SET_TERMS',
        payload: updatedTerms
      });
      
      showSuccessAlert(
        'Term Updated',
        `${updatedTerm.termName} is now the current term.`
      );
      
    } catch (error) {
      MySwal.close();
      const errorMessage = handleApiError(error, 'setting current term');
      
      if (error.response?.status === 409 || 
          errorMessage.includes('already') ||
          errorMessage.includes('current')) {
        
        MySwal.fire({
          title: <span className="text-amber-600">Term Already Current</span>,
          html: <p className="text-gray-700">This term is already set as the current term.</p>,
          icon: 'info',
          confirmButtonText: 'OK',
          confirmButtonColor: '#3b82f6',
          showCloseButton: true,
          customClass: {
            popup: 'rounded-2xl border border-gray-200 shadow-xl mx-2 sm:mx-4',
            title: 'text-base sm:text-lg font-bold',
            confirmButton: 'px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium text-xs sm:text-sm'
          }
        });
        
        const updatedTerms = state.terms.map(term => ({
          ...term,
          isCurrent: term.id === termId
        }));
        
        const currentTerm = updatedTerms.find(term => term.id === termId);
        
        if (currentTerm) {
          dispatch({
            type: 'SET_CURRENT_TERM',
            payload: { ...currentTerm, isCurrent: true }
          });
        }
        
        dispatch({
          type: 'SET_TERMS',
          payload: updatedTerms
        });
        
      } else {
        showErrorAlert('Failed to Set Current Term', errorMessage);
      }
      
    } finally {
      setLoadingState('settingCurrent', false);
    }
  };

  // ========== QUICK ACTIONS ==========

  const quickActions = useMemo(() => {
    const actions = [
      {
        title: 'Fee Structures',
        description: 'Manage grade-wise fee configurations',
        icon: FileText,
        color: 'bg-blue-100 text-blue-600',
        link: '/accountant/term-fees/structures',
        requiredRoles: ['ADMIN', 'ACCOUNTANT']
      },
      {
        title: 'Additional Fees',
        description: 'Add special or one-time fees',
        icon: Plus,
        color: 'bg-green-100 text-green-600',
        link: '/accountant/term-fees/additional-fees',
        requiredRoles: ['ADMIN', 'ACCOUNTANT']
      },
      {
        title: 'Academic History',
        description: 'View previous academic years',
        icon: History,
        color: 'bg-purple-100 text-purple-600',
        action: fetchAcademicYearHistory,
        requiredRoles: ['ADMIN', 'ACCOUNTANT', 'TEACHER']
      },
      {
        title: 'Term Fee Dashboard',
        description: 'View fee collection overview',
        icon: Settings,
        color: 'bg-amber-100 text-amber-600',
        link: '/accountant/term-fees/dashboard',
        requiredRoles: ['ADMIN', 'ACCOUNTANT', 'TEACHER']
      }
    ];
    
    return actions.filter(action => {
      if (!action.requiredRoles || action.requiredRoles.length === 0) return true;
      return hasAnyRole(action.requiredRoles) || isAdmin || isAccountant;
    });
  }, [isAdmin, isAccountant, hasAnyRole, fetchAcademicYearHistory]);

  // ========== RENDER LOGIC ==========

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const isLoading = state.loadingStates.refreshing || state.loadingStates.terms;
  const canManage = isAdmin || isAccountant || hasRole('ADMIN') || hasRole('ACCOUNTANT');

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6">
      {/* Header */}
      <div className="mb-4 sm:mb-6 md:mb-8">
        {/* Title and Actions */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4 sm:mb-6">
          <div className="w-full lg:w-auto">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 truncate">
                  Term Management
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 truncate">
                  Manage academic terms and their configurations
                </p>
              </div>
            </div>
            
            {/* User Info - Stack on mobile */}
            <div className="flex flex-col xs:flex-row xs:items-center gap-2 xs:gap-4 mt-2 sm:mt-3">
              <div className="flex items-center gap-1 sm:gap-2">
                <User className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
                <span className="text-[10px] sm:text-xs text-gray-700 truncate max-w-32 sm:max-w-none">
                  {user?.fullName || user?.username || user?.email || 'User'}
                </span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
                <div className="flex gap-1">
                  {user?.role && <RoleBadge role={user.role} />}
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons - Stack on mobile */}
          <div className="flex flex-col xs:flex-row w-full lg:w-auto gap-2">
            <button
              onClick={() => logout()}
              className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
            >
              <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Logout</span>
            </button>
            <button
              onClick={refreshAllData}
              disabled={isLoading}
              className="flex items-center justify-center gap-1 sm:gap-2 bg-white hover:bg-gray-50 text-gray-700 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-gray-200 shadow-sm disabled:opacity-50 transition-all text-xs sm:text-sm"
            >
              <RefreshCw className={`w-3 h-3 sm:w-4 sm:h-4 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Refreshing...' : 'Refresh'}
            </button>
            {canManage && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => showTermForm()}
                disabled={state.loadingStates.savingTerm}
                className="flex items-center justify-center gap-1 sm:gap-2 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg shadow-lg hover:shadow-xl transition-all text-xs sm:text-sm disabled:opacity-50"
              >
                {state.loadingStates.savingTerm ? (
                  <>
                    <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>New Term</span>
                  </>
                )}
              </motion.button>
            )}
          </div>
        </div>

        {/* Current Term Card - Mobile Optimized */}
        {state.currentTerm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 sm:mb-6 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <div>
                  <div className="flex items-center mb-1 sm:mb-2">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    <p className="text-[10px] sm:text-xs font-medium opacity-90">CURRENT TERM</p>
                  </div>
                  <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mt-1 mb-2 sm:mb-3">
                    {state.currentTerm.termName}
                  </h2>
                  
                  {/* 2x2 grid on mobile, 4 columns on desktop */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
                    <div className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 md:p-4 rounded-lg">
                      <p className="text-[8px] sm:text-xs opacity-90">Academic Year</p>
                      <p className="text-xs sm:text-sm md:text-base lg:text-xl font-semibold truncate">
                        {state.currentTerm.academicYear}
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 md:p-4 rounded-lg">
                      <p className="text-[8px] sm:text-xs opacity-90">Start</p>
                      <p className="text-xs sm:text-sm md:text-base lg:text-xl font-semibold truncate">
                        {state.currentTerm.startDate ? new Date(state.currentTerm.startDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        }) : 'N/A'}
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 md:p-4 rounded-lg">
                      <p className="text-[8px] sm:text-xs opacity-90">End</p>
                      <p className="text-xs sm:text-sm md:text-base lg:text-xl font-semibold truncate">
                        {state.currentTerm.endDate ? new Date(state.currentTerm.endDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        }) : 'N/A'}
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 md:p-4 rounded-lg">
                      <p className="text-[8px] sm:text-xs opacity-90">Fee Due</p>
                      <p className="text-xs sm:text-sm md:text-base lg:text-xl font-semibold truncate">
                        {state.currentTerm.feeDueDate ? new Date(state.currentTerm.feeDueDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        }) : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <div className="bg-white/20 backdrop-blur-sm px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium flex items-center">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></div>
                    ACTIVE
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Quick Actions */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4 px-1">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
            {quickActions.map((action, index) => (
              <QuickActionCard
                key={index}
                action={action}
                index={index}
                navigate={navigate}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Terms List Section */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-4 sm:p-5 md:p-6 border-b border-gray-100">
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">All Academic Terms</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Manage and configure academic terms</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600 bg-gray-100 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg">
                {state.terms.length} term{state.terms.length !== 1 ? 's' : ''}
              </span>
              
              {/* View toggle for mobile */}
              <select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value)}
                className="sm:hidden text-xs border border-gray-300 rounded-lg px-2 py-1.5"
              >
                <option value="cards">Card View</option>
                <option value="table">Table View</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="p-3 sm:p-4 md:p-6">
          {state.loadingStates.terms ? (
            <LoadingSpinner text="Loading terms..." />
          ) : state.errors.terms ? (
            <div className="text-center py-8 sm:py-12">
              <AlertCircle className="w-12 h-12 sm:w-16 sm:h-16 text-red-300 mx-auto mb-3 sm:mb-4" />
              <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">{state.errors.terms}</p>
              <button
                onClick={fetchTerms}
                className="px-3 sm:px-4 py-2 sm:py-2.5 bg-blue-600 text-white text-xs sm:text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : state.terms.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <Calendar className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1 sm:mb-2">No terms found</h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">Create your first academic term to get started</p>
              {canManage && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => showTermForm()}
                  className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2 sm:py-2.5 px-4 sm:px-5 rounded-lg flex items-center shadow-lg hover:shadow-xl transition-all duration-200 mx-auto text-xs sm:text-sm"
                >
                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Create New Term
                </motion.button>
              )}
            </div>
          ) : (
            <>
              {/* Mobile swipe hint */}
              {viewMode === 'table' && (
                <div className="xs:hidden flex justify-end mb-2 px-2">
                  <span className="text-[10px] text-gray-400 flex items-center gap-1">
                    ← Swipe for more →
                  </span>
                </div>
              )}
              
              {/* Conditional rendering based on view mode */}
              {viewMode === 'cards' ? (
                // Card view for mobile
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {state.terms.map((term) => (
                    <TermCard
                      key={term.id}
                      term={term}
                      isAdmin={isAdmin}
                      isAccountant={isAccountant}
                      hasRole={hasRole}
                      onEdit={() => showTermForm(term)}
                      onDelete={handleDelete}
                      onSetCurrent={handleSetCurrent}
                    />
                  ))}
                </div>
              ) : (
                // Table view for desktop (with horizontal scroll on mobile)
                <div className="overflow-x-auto -mx-1 px-1">
                  <table className="min-w-150 xs:min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Term
                        </th>
                        <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Academic Year
                        </th>
                        <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Duration
                        </th>
                        <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Fee Due Date
                        </th>
                        <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Status
                        </th>
                        {canManage && (
                          <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            Actions
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {state.terms.map((term) => (
                        <motion.tr
                          key={term.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`hover:bg-gray-50 transition-colors ${
                            term.isCurrent ? 'bg-blue-50' : ''
                          }`}
                        >
                          <td className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
                            <div className="flex items-center">
                              {term.isCurrent && (
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                              )}
                              <div>
                                <span className="text-xs sm:text-sm font-semibold text-gray-900">{term.termName}</span>
                                {term.isCurrent && (
                                  <span className="ml-2 text-[8px] sm:text-[10px] bg-green-100 text-green-800 px-1 sm:px-2 py-0.5 rounded-full">
                                    Current
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
                            <span className="text-xs sm:text-sm text-gray-900 font-medium">{term.academicYear}</span>
                          </td>
                          <td className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
                            <div className="text-[10px] sm:text-xs text-gray-900 whitespace-nowrap">
                              {term.startDate ? new Date(term.startDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric'
                              }) : 'N/A'}
                              <span className="mx-1">→</span>
                              {term.endDate ? new Date(term.endDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              }) : 'N/A'}
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
                            <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-medium bg-amber-100 text-amber-800">
                              <Calendar className="w-2 h-2 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                              {term.feeDueDate ? new Date(term.feeDueDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric'
                              }) : 'Not set'}
                            </span>
                          </td>
                          <td className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
                            <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-semibold ${
                              term.isCurrent
                                ? 'bg-green-100 text-green-800'
                                : term.isActive
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {term.isCurrent ? 'Current' : term.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          {canManage && (
                            <td className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
                              <div className="flex items-center gap-1 sm:gap-2">
                                <button
                                  onClick={() => showTermForm(term)}
                                  className="p-1 sm:p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                  title="Edit term"
                                >
                                  <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                                {!term.isCurrent && (
                                  <>
                                    <button
                                      onClick={() => handleSetCurrent(term.id)}
                                      className="p-1 sm:p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                      title="Set as current term"
                                    >
                                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleDelete(term.id)}
                                      className="p-1 sm:p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                      title="Delete term"
                                    >
                                      <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          )}
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TermManagement;