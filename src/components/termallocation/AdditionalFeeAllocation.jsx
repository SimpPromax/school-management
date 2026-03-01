/* eslint-disable no-unused-vars */
import React, { useState, useMemo, useEffect, useCallback, useReducer } from 'react';
import {
  Search,
  Plus,
  Trash2,
  Calendar,
  DollarSign,
  Users,
  CheckCircle,
  AlertTriangle,
  Clock,
  Loader2,
  AlertCircle,
  User,
  FilePlus,
  Shield,
  LogOut,
  RefreshCw,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Menu,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';


const motionObject = motion;

const MySwal = withReactContent(Swal);

// ============================================
// API SERVICE - Fee Allocation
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

const studentApi = axios.create({
  baseURL: `${API_BASE_URL}/v1`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  }
});

studentApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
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
    title: 'Session Expired',
    text: 'Your session has expired. Please login again.',
    icon: 'warning',
    confirmButtonText: 'Login',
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

// Student Card Component
const StudentCard = ({ student, isSelected, onSelect, showPending = true }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(student)}
      className={`p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'bg-linear-to-r from-blue-50 to-blue-100 border-2 border-blue-200 shadow-md'
          : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${
          isSelected
            ? 'bg-blue-600 text-white'
            : 'bg-blue-100 text-blue-600'
        }`}>
          <span className="font-bold text-sm sm:text-lg">
            {student.fullName?.charAt(0) || 'S'}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-gray-900 text-sm sm:text-base truncate">{student.fullName}</p>
            {isSelected && (
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0 ml-2" />
            )}
          </div>
          <p className="text-xs sm:text-sm text-gray-600 truncate">
            {student.studentId} • Grade {student.grade}
          </p>
          {showPending && (
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
              <span className="font-medium">Pending:</span> KES {student.pendingAmount?.toLocaleString() || 0}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

  // Fee History Card Component
  const FeeHistoryCard = ({ fee, onDelete, canDelete, isDeleting }) => {
    const getStatusConfig = () => {
      switch (fee.status) {
        case 'PAID':
          return {
            icon: CheckCircle,
            bgColor: 'bg-green-50',
            borderColor: 'border-green-200',
            textColor: 'text-green-700',
            iconColor: 'text-green-600',
            badgeColor: 'bg-green-100 text-green-800'
          };
        case 'PARTIAL':
          return {
            icon: AlertTriangle,
            bgColor: 'bg-yellow-50',
            borderColor: 'border-yellow-200',
            textColor: 'text-yellow-700',
            iconColor: 'text-yellow-600',
            badgeColor: 'bg-yellow-100 text-yellow-800'
          };
        default:
          return {
            icon: Clock,
            bgColor: 'bg-red-50',
            borderColor: 'border-red-200',
            textColor: 'text-red-700',
            iconColor: 'text-red-600',
            badgeColor: 'bg-red-100 text-red-800'
          };
      }
    };

    const config = getStatusConfig();
    const StatusIcon = config.icon;

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-4 rounded-xl border ${config.borderColor} ${config.bgColor} hover:shadow-md transition-shadow`}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 text-base">{fee.itemName}</h3>
            <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.badgeColor}`}>
              {fee.feeType.replace('_', ' ')}
            </span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.badgeColor}`}>
            {fee.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-white/60 p-2 rounded-lg">
            <p className="text-xs text-gray-600">Amount</p>
            <p className="text-lg font-bold text-indigo-600">
              KES {fee.amount?.toLocaleString()}
            </p>
          </div>
          <div className="bg-white/60 p-2 rounded-lg">
            <p className="text-xs text-gray-600">Due Date</p>
            <p className="text-sm font-medium flex items-center">
              <Calendar className="w-3 h-3 mr-1 text-gray-400" />
              {new Date(fee.dueDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-200/50">
          <div className="flex items-center gap-1">
            <StatusIcon className={`w-4 h-4 ${config.iconColor}`} />
            <span className="text-sm text-gray-600">{fee.status}</span>
          </div>
          {canDelete && !fee.isAutoGenerated && (
            <button
              onClick={() => onDelete(fee.id)}
              disabled={isDeleting}
              className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center gap-1 px-3 py-1.5 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              {isDeleting ? '...' : 'Delete'}
            </button>
          )}
        </div>
      </motion.div>
    );
  };

// ========== STATE MANAGEMENT ==========

const initialState = {
  activeTab: 'single',
  loadingStates: {
    initial: false,
    students: false,
    terms: false,
    feeHistory: false,
    submitting: false,
    deleting: false,
    refreshing: false
  },
  errors: {
    students: null,
    terms: null,
    submit: null,
    delete: null
  },
  students: [],
  selectedStudent: null,
  bulkSelectedStudents: [],
  terms: [],
  currentTerm: null,
  feeHistory: [],
  searchQuery: '',
  showForm: false
};

function feeReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload, selectedStudent: null, bulkSelectedStudents: [], showForm: false };
    
    case 'SET_STUDENTS':
      return {
        ...state,
        students: action.payload,
        errors: { ...state.errors, students: null }
      };
    
    case 'SET_SELECTED_STUDENT':
      return { ...state, selectedStudent: action.payload, showForm: true };
    
    case 'SET_BULK_SELECTED_STUDENTS':
      return { ...state, bulkSelectedStudents: action.payload, showForm: action.payload.length > 0 };
    
    case 'SET_TERMS':
      return {
        ...state,
        terms: action.payload.terms,
        currentTerm: action.payload.currentTerm,
        errors: { ...state.errors, terms: null }
      };
    
    case 'SET_FEE_HISTORY':
      return { ...state, feeHistory: action.payload };
    
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    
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
    
    case 'HIDE_FORM':
      return { ...state, showForm: false };
    
    default:
      return state;
  }
}

// ========== MAIN COMPONENT ==========

const AdditionalFeeAllocation = () => {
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
  
  const [state, dispatch] = useReducer(feeReducer, initialState);
  
  const [formData, setFormData] = useState({
    termId: '',
    itemName: '',
    feeType: 'OTHER',
    amount: '',
    dueDate: '',
    isMandatory: false,
    notes: '',
    itemType: 'ADDITIONAL'
  });
  
  const [formErrors, setFormErrors] = useState({});

  // ========== DATA FETCHING ==========

  const setLoading = useCallback((key, value) => {
    dispatch({ type: 'SET_LOADING', payload: { [key]: value } });
  }, []);

  const setError = useCallback((key, error) => {
    dispatch({ type: 'SET_ERROR', payload: { key, error } });
  }, []);

  const fetchStudents = useCallback(async () => {
    setLoading('students', true);
    try {
      const response = await studentApi.get('/students');
      const responseData = handleApiResponse(response);
      
      let studentsArray = [];
      
      if (Array.isArray(responseData)) {
        studentsArray = responseData;
      } else if (responseData && typeof responseData === 'object') {
        if (Array.isArray(responseData.students)) {
          studentsArray = responseData.students;
        } else if (Array.isArray(responseData.data)) {
          studentsArray = responseData.data;
        } else if (Array.isArray(responseData.content)) {
          studentsArray = responseData.content;
        }
      }
      
      dispatch({
        type: 'SET_STUDENTS',
        payload: studentsArray
      });
      
    } catch (error) {
      const errorMessage = handleApiError(error, 'fetching students');
      setError('students', errorMessage);
      console.error('Students fetch error:', error);
    } finally {
      setLoading('students', false);
    }
  }, [setLoading, setError]);

  const fetchTerms = useCallback(async () => {
    setLoading('terms', true);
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
        }
      }
      
      if (!Array.isArray(termsArray)) {
        console.warn('Terms data is not an array:', termsArray);
        termsArray = [];
      }
      
      dispatch({
        type: 'SET_TERMS',
        payload: {
          terms: termsArray,
          currentTerm: currentTerm
        }
      });
      
    } catch (error) {
      const errorMessage = handleApiError(error, 'fetching terms');
      setError('terms', errorMessage);
      console.error('Terms fetch error:', error);
    } finally {
      setLoading('terms', false);
    }
  }, [setLoading, setError]);

  const fetchFeeHistory = useCallback(async (studentId) => {
    if (!studentId) return;
    
    setLoading('feeHistory', true);
    try {
      const response = await feeApi.get(`/additional-fees/student/${studentId}`);
      const responseData = handleApiResponse(response);
      
      let historyArray = [];
      
      if (Array.isArray(responseData)) {
        historyArray = responseData;
      } else if (responseData && typeof responseData === 'object') {
        if (Array.isArray(responseData.data)) {
          historyArray = responseData.data;
        } else if (Array.isArray(responseData.fees)) {
          historyArray = responseData.fees;
        } else if (Array.isArray(responseData.content)) {
          historyArray = responseData.content;
        }
      }
      
      dispatch({
        type: 'SET_FEE_HISTORY',
        payload: historyArray
      });
      
    } catch (error) {
      console.error('Fee history fetch error:', error);
      dispatch({ type: 'SET_FEE_HISTORY', payload: [] });
    } finally {
      setLoading('feeHistory', false);
    }
  }, [setLoading]);

  const refreshAllData = useCallback(async () => {
    dispatch({ type: 'RESET_ERRORS' });
    setLoading('refreshing', true);
    
    try {
      await Promise.all([fetchStudents(), fetchTerms()]);
      
      if (state.selectedStudent) {
        await fetchFeeHistory(state.selectedStudent.id);
      }
      
      showSuccessAlert('Data Refreshed', 'All data has been refreshed successfully.');
      return true;
    } catch (error) {
      console.error('Refresh error:', error);
      showErrorAlert('Refresh Failed', 'Failed to refresh data');
      return false;
    } finally {
      setLoading('refreshing', false);
    }
  }, [fetchStudents, fetchTerms, fetchFeeHistory, state.selectedStudent, setLoading]);

  // ========== INITIAL LOAD ==========

  useEffect(() => {
    const loadInitialData = async () => {
      if (!isAuthenticated) {
        navigate('/login');
        return;
      }
      
      setLoading('initial', true);
      try {
        await Promise.all([fetchStudents(), fetchTerms()]);
      } catch (error) {
        console.error('Initial load error:', error);
      } finally {
        setLoading('initial', false);
      }
    };
    
    loadInitialData();
  }, [isAuthenticated, navigate, fetchStudents, fetchTerms, setLoading]);

  useEffect(() => {
    if (state.selectedStudent) {
      fetchFeeHistory(state.selectedStudent.id);
    }
  }, [state.selectedStudent, fetchFeeHistory]);

  // ========== FORM HANDLING ==========

  const validateForm = () => {
    const errors = {};
    
    if (!formData.itemName.trim()) {
      errors.itemName = 'Fee item name is required';
    }
    
    if (!formData.termId) {
      errors.termId = 'Please select a term';
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      errors.amount = 'Please enter a valid amount';
    }
    
    if (!formData.dueDate) {
      errors.dueDate = 'Due date is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
    
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading('submitting', true);
    
    try {
      if (state.activeTab === 'single') {
        const feeRequest = {
          ...formData,
          studentId: state.selectedStudent.id,
          amount: parseFloat(formData.amount),
        };

        const response = await feeApi.post('/additional-fees', feeRequest);
        const result = handleApiResponse(response);
        
        showSuccessAlert('Fee Added', 'Additional fee has been allocated successfully!');
        
        // Reset form
        setFormData({
          termId: state.currentTerm?.id || '',
          itemName: '',
          feeType: 'OTHER',
          amount: '',
          dueDate: '',
          isMandatory: false,
          notes: '',
          itemType: 'ADDITIONAL'
        });
        
        setFormErrors({});
        
        // Reload history
        if (state.selectedStudent) {
          await fetchFeeHistory(state.selectedStudent.id);
        }
      } else {
        // Bulk submission
        const bulkRequest = {
          ...formData,
          studentIds: state.bulkSelectedStudents.map(s => s.id),
          amount: parseFloat(formData.amount),
        };

        const response = await feeApi.post('/additional-fees/bulk', bulkRequest);
        const result = handleApiResponse(response);
        
        showSuccessAlert('Fees Allocated', 
          `Additional fees have been allocated to ${result.successCount || state.bulkSelectedStudents.length} students`
        );
        
        // Reset form
        setFormData({
          termId: state.currentTerm?.id || '',
          itemName: '',
          feeType: 'OTHER',
          amount: '',
          dueDate: '',
          isMandatory: false,
          notes: '',
          itemType: 'ADDITIONAL'
        });
        
        setFormErrors({});
      }
      
    } catch (error) {
      const errorMessage = handleApiError(error, 'allocating fees');
      showErrorAlert('Allocation Failed', errorMessage);
      console.error('Submit error:', error);
    } finally {
      setLoading('submitting', false);
    }
  };

  const handleDeleteFee = async (feeItemId) => {
    if (!isAdmin && !hasRole('ADMIN')) {
      showErrorAlert('Access Denied', 'Only administrators can delete fees');
      return;
    }
    
    const result = await showConfirmDialog(
      'Delete Fee Item',
      'Are you sure you want to delete this additional fee item?',
      'Yes, delete it',
      'Cancel'
    );

    if (!result.isConfirmed) return;

    setLoading('deleting', true);
    
    try {
      const response = await feeApi.delete(`/additional-fees/${feeItemId}`);
      handleApiResponse(response);
      
      showSuccessAlert('Fee Deleted', 'Additional fee item has been deleted.');
      
      if (state.selectedStudent) {
        await fetchFeeHistory(state.selectedStudent.id);
      }
      
    } catch (error) {
      const errorMessage = handleApiError(error, 'deleting fee');
      showErrorAlert('Delete Failed', errorMessage);
      console.error('Delete error:', error);
    } finally {
      setLoading('deleting', false);
    }
  };

  // ========== STUDENT SELECTION HANDLERS ==========

  const handleStudentSelect = (student) => {
    dispatch({ type: 'SET_SELECTED_STUDENT', payload: student });
    setFormData(prev => ({
      ...prev,
      termId: state.currentTerm?.id || prev.termId
    }));
  };

  const toggleBulkStudent = (student) => {
    const isSelected = state.bulkSelectedStudents.some(s => s.id === student.id);
    let newSelection;
    
    if (isSelected) {
      newSelection = state.bulkSelectedStudents.filter(s => s.id !== student.id);
    } else {
      newSelection = [...state.bulkSelectedStudents, student];
    }
    
    dispatch({ type: 'SET_BULK_SELECTED_STUDENTS', payload: newSelection });
    
    if (newSelection.length > 0) {
      setFormData(prev => ({
        ...prev,
        termId: state.currentTerm?.id || prev.termId
      }));
    }
  };

  const selectAllStudents = () => {
    if (state.bulkSelectedStudents.length === filteredStudentsForBulk.length) {
      dispatch({ type: 'SET_BULK_SELECTED_STUDENTS', payload: [] });
    } else {
      dispatch({
        type: 'SET_BULK_SELECTED_STUDENTS',
        payload: [...filteredStudentsForBulk]
      });
      setFormData(prev => ({
        ...prev,
        termId: state.currentTerm?.id || prev.termId
      }));
    }
  };

  const handleSearchChange = (e) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value });
  };

  const clearSelection = () => {
    if (state.activeTab === 'single') {
      dispatch({ type: 'SET_SELECTED_STUDENT', payload: null });
    } else {
      dispatch({ type: 'SET_BULK_SELECTED_STUDENTS', payload: [] });
    }
    dispatch({ type: 'HIDE_FORM' });
  };

  // ========== FILTERED STUDENTS ==========

  const filteredStudents = useMemo(() => {
    return state.students.filter(student => {
      const matchesSearch = state.searchQuery === '' || 
        [student.fullName, student.studentId, student.grade, student.email]
          .some(field => field?.toLowerCase().includes(state.searchQuery.toLowerCase()));
      return matchesSearch;
    });
  }, [state.searchQuery, state.students]);

  const filteredStudentsForBulk = useMemo(() => {
    return state.students.filter(student => {
      const matchesSearch = state.searchQuery === '' || 
        [student.fullName, student.studentId, student.grade]
          .some(field => field?.toLowerCase().includes(state.searchQuery.toLowerCase()));
      return matchesSearch;
    });
  }, [state.searchQuery, state.students]);

  // ========== RENDER LOGIC ==========

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const isLoading = state.loadingStates.refreshing || state.loadingStates.initial;
  const canManage = isAdmin || isAccountant || hasRole('ADMIN') || hasRole('ACCOUNTANT');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FilePlus className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-900">Additional Fee Allocation</h1>
                <p className="text-xs sm:text-sm text-gray-600">Add special or one-time fees to students</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 mr-2">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600 hidden sm:inline">
                  {user?.fullName || user?.username || 'User'}
                </span>
                {user?.role && <RoleBadge role={user.role} />}
              </div>
              <button
                onClick={() => logout()}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
              <button
                onClick={refreshAllData}
                disabled={isLoading}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                title="Refresh"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: 'single' })}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                state.activeTab === 'single'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <User className="w-4 h-4 inline mr-2" />
              Single Student
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: 'bulk' })}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                state.activeTab === 'bulk'
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Bulk Allocation
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Student Selection Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg ${
                  state.activeTab === 'single' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {state.activeTab === 'single' ? (
                    <User className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Users className="w-5 h-5 text-green-600" />
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {state.activeTab === 'single' ? 'Select a Student' : 'Select Students'}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {state.activeTab === 'single' 
                      ? 'Choose a student to allocate additional fees' 
                      : 'Choose multiple students for bulk allocation'}
                  </p>
                </div>
              </div>
              {state.showForm && (
                <button
                  onClick={clearSelection}
                  className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Change Student
                </button>
              )}
            </div>

            {/* Search Bar */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, ID, or grade..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 transition-all text-sm"
                  value={state.searchQuery}
                  onChange={handleSearchChange}
                />
              </div>
            </div>

            {/* Selected Student/Students Summary */}
            {state.showForm && (
              <div className={`mb-4 p-3 rounded-lg ${
                state.activeTab === 'single' ? 'bg-blue-50 border border-blue-200' : 'bg-green-50 border border-green-200'
              }`}>
                <p className="text-sm font-medium text-gray-700 mb-1">
                  {state.activeTab === 'single' ? 'Selected Student:' : 'Selected Students:'}
                </p>
                {state.activeTab === 'single' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="font-bold text-white text-sm">
                        {state.selectedStudent?.fullName?.charAt(0) || 'S'}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{state.selectedStudent?.fullName}</p>
                      <p className="text-xs text-gray-600">
                        {state.selectedStudent?.studentId} • Grade {state.selectedStudent?.grade}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="font-semibold text-gray-900">
                      {state.bulkSelectedStudents.length} students selected
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {state.bulkSelectedStudents.slice(0, 3).map(s => s.fullName).join(', ')}
                      {state.bulkSelectedStudents.length > 3 && ` and ${state.bulkSelectedStudents.length - 3} more`}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Student List - Only show if form is not visible */}
            {!state.showForm && (
              <>
                {state.loadingStates.students ? (
                  <LoadingSpinner text="Loading students..." />
                ) : state.errors.students ? (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-red-300 mx-auto mb-3" />
                    <p className="text-sm text-gray-700 mb-3">{state.errors.students}</p>
                    <button
                      onClick={fetchStudents}
                      className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                    >
                      Retry
                    </button>
                  </div>
                ) : (
                  <>
                    {state.activeTab === 'bulk' && (
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm text-gray-600">
                          {state.bulkSelectedStudents.length} of {filteredStudentsForBulk.length} selected
                        </span>
                        <button
                          onClick={selectAllStudents}
                          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                        >
                          {state.bulkSelectedStudents.length === filteredStudentsForBulk.length ? 'Deselect All' : 'Select All'}
                        </button>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-100 overflow-y-auto pr-1">
                      {(state.activeTab === 'single' ? filteredStudents : filteredStudentsForBulk).map((student) => (
                        <StudentCard
                          key={student.id}
                          student={student}
                          isSelected={
                            state.activeTab === 'single'
                              ? state.selectedStudent?.id === student.id
                              : state.bulkSelectedStudents.some(s => s.id === student.id)
                          }
                          onSelect={state.activeTab === 'single' ? handleStudentSelect : toggleBulkStudent}
                          showPending={state.activeTab === 'single'}
                        />
                      ))}
                      {(state.activeTab === 'single' ? filteredStudents : filteredStudentsForBulk).length === 0 && (
                        <p className="text-center text-gray-500 text-sm py-4 col-span-2">No students found</p>
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {/* Fee Allocation Form - Only visible when student(s) selected */}
        <AnimatePresence>
          {state.showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6"
            >
              <div className="p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <FilePlus className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Add Additional Fee</h2>
                    <p className="text-sm text-gray-600">
                      {state.activeTab === 'single' 
                        ? `Configure fee for ${state.selectedStudent?.fullName}`
                        : `Configure fee for ${state.bulkSelectedStudents.length} students`}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Fee Item Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="itemName"
                        required
                        disabled={state.loadingStates.submitting}
                        className={`w-full px-3 py-2 rounded-lg border ${
                          formErrors.itemName ? 'border-red-500' : 'border-gray-300'
                        } focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20 transition-all text-sm`}
                        value={formData.itemName}
                        onChange={handleInputChange}
                        placeholder="e.g., Sports Equipment"
                      />
                      {formErrors.itemName && (
                        <p className="text-xs text-red-600 mt-1 flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          {formErrors.itemName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Fee Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="feeType"
                        required
                        disabled={state.loadingStates.submitting}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20 transition-all text-sm bg-white"
                        value={formData.feeType}
                        onChange={handleInputChange}
                      >
                        <option value="TUITION">Tuition Fee</option>
                        <option value="BASIC">Basic Fee</option>
                        <option value="EXAMINATION">Examination Fee</option>
                        <option value="TRANSPORT">Transport Fee</option>
                        <option value="LIBRARY">Library Fee</option>
                        <option value="SPORTS">Sports Fee</option>
                        <option value="ACTIVITY">Activity Fee</option>
                        <option value="HOSTEL">Hostel Fee</option>
                        <option value="UNIFORM">Uniform Fee</option>
                        <option value="BOOKS">Book Fee</option>
                        <option value="OTHER">Other Fee</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Term <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="termId"
                        required
                        disabled={state.loadingStates.submitting}
                        className={`w-full px-3 py-2 rounded-lg border ${
                          formErrors.termId ? 'border-red-500' : 'border-gray-300'
                        } focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20 transition-all text-sm bg-white`}
                        value={formData.termId}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Term</option>
                        {state.terms.map((term) => (
                          <option key={term.id} value={term.id}>
                            {term.termName} ({term.academicYear})
                          </option>
                        ))}
                      </select>
                      {formErrors.termId && (
                        <p className="text-xs text-red-600 mt-1 flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          {formErrors.termId}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Amount (KES) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">KES</span>
                        <input
                          type="number"
                          name="amount"
                          required
                          step="0.01"
                          min="0"
                          disabled={state.loadingStates.submitting}
                          className={`w-full pl-12 pr-3 py-2 rounded-lg border ${
                            formErrors.amount ? 'border-red-500' : 'border-gray-300'
                          } focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20 transition-all text-sm`}
                          value={formData.amount}
                          onChange={handleInputChange}
                          placeholder="0.00"
                        />
                      </div>
                      {formErrors.amount && (
                        <p className="text-xs text-red-600 mt-1 flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          {formErrors.amount}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Due Date <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="date"
                          name="dueDate"
                          required
                          disabled={state.loadingStates.submitting}
                          className={`w-full pl-9 pr-3 py-2 rounded-lg border ${
                            formErrors.dueDate ? 'border-red-500' : 'border-gray-300'
                          } focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20 transition-all text-sm`}
                          value={formData.dueDate}
                          onChange={handleInputChange}
                        />
                      </div>
                      {formErrors.dueDate && (
                        <p className="text-xs text-red-600 mt-1 flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          {formErrors.dueDate}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Notes (Optional)
                      </label>
                      <textarea
                        name="notes"
                        disabled={state.loadingStates.submitting}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-20 transition-all text-sm"
                        rows="2"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Add any description or notes..."
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          name="isMandatory"
                          className="sr-only"
                          disabled={state.loadingStates.submitting}
                          checked={formData.isMandatory}
                          onChange={handleInputChange}
                        />
                        <div className={`w-10 h-5 rounded-full transition-all ${
                          formData.isMandatory ? 'bg-purple-600' : 'bg-gray-300'
                        }`}>
                          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                            formData.isMandatory ? 'left-5' : 'left-0.5'
                          }`}></div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-700">Mark as mandatory fee</span>
                    </label>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={state.loadingStates.submitting}
                      className="bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium px-6 py-2 rounded-lg text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                    >
                      {state.loadingStates.submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <FilePlus className="w-4 h-4" />
                          {state.activeTab === 'single' ? 'Allocate Fee' : 'Allocate to All'}
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fee History - Only visible for single student */}
        {state.activeTab === 'single' && state.selectedStudent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Fee History</h2>
                    <p className="text-sm text-gray-600">
                      Previously allocated fees for {state.selectedStudent.fullName}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  {state.feeHistory.length} items
                </span>
              </div>

              {state.loadingStates.feeHistory ? (
                <LoadingSpinner text="Loading history..." />
              ) : state.feeHistory.length > 0 ? (
                <div className="space-y-3">
                  {state.feeHistory.map((fee) => (
                    <FeeHistoryCard
                      key={fee.id}
                      fee={fee}
                      onDelete={handleDeleteFee}
                      canDelete={canManage}
                      isDeleting={state.loadingStates.deleting}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-base font-medium text-gray-900 mb-1">No fees found</h3>
                  <p className="text-sm text-gray-600">No additional fees have been allocated to this student yet.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdditionalFeeAllocation;