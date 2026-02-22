/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Search,
  Filter,
  Download,
  Mail,
  MessageSquare,
  Bell,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Eye,
  Send,
  CreditCard,
  BarChart3,
  RefreshCw,
  Printer,
  FileText,
  Percent,
  Clock,
  UserCheck,
  Zap,
  Phone,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  BarChart2,
  PieChart as PieChartIcon,
  TrendingDown,
  CalendarDays,
  FileSpreadsheet,
  Receipt,
  Shield,
  Lock,
  User,
  Home,
  PhoneCall,
  MessageCircle,
  Smartphone,
  CheckSquare,
  Square,
  Activity,
  Target,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  ChevronRight,
  CreditCard as Card,
  Wallet,
  Banknote,
  QrCode,
  Maximize2,
  Plus,
  History,
  Layers,
  Receipt as ReceiptIcon,
  ExternalLink,
  Loader2,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  Info,
  AlertOctagon,
  ShieldCheck,
  BarChart
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, ScatterChart, Scatter, ZAxis
} from 'recharts';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const MySwal = withReactContent(Swal);

// ============================================
// API SERVICE - Fee Collection
// ============================================

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL 

// Create axios instance with the same pattern as Transactions
const feeApi = axios.create({
  baseURL: `${API_BASE_URL}/fee-collection`,
  timeout: 10000,
});

// Add request interceptor for auth token
feeApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response handler - consistent with Transactions component
const handleResponse = (response) => {
  const responseData = response.data;
  if (responseData && typeof responseData === 'object') {
    if (responseData.success === false) {
      throw new Error(responseData.message || 'Request failed');
    }
    return responseData.data || responseData;
  }
  return responseData;
};

// Error handler - consistent with Transactions component
const handleError = (error) => {
  console.error('Error details:', error);
  
  if (error.response) {
    const errorData = error.response.data;
    console.log('Backend error response:', errorData);
    
    let errorMessage = 'Request failed';
    
    if (typeof errorData === 'string') {
      errorMessage = errorData;
    } else if (errorData && typeof errorData === 'object') {
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.error) {
        errorMessage = errorData.error;
      } else if (errorData.exception) {
        errorMessage = errorData.exception;
      } else if (errorData.timestamp) {
        errorMessage = errorData.message || errorData.error || 'Server error occurred';
      }
    }
    
    console.error('Backend error details:', {
      status: error.response.status,
      statusText: error.response.statusText,
      data: errorData,
      headers: error.response.headers
    });
    
    throw new Error(errorMessage);
  } else if (error.request) {
    throw new Error('No response from server. Please check your connection.');
  } else {
    throw new Error(error.message || 'Request failed');
  }
};

// SweetAlert2 configuration
const showSuccessAlert = (title, message) => {
  MySwal.fire({
    title: <span className="text-emerald-600 text-sm sm:text-base">{title}</span>,
    html: <p className="text-gray-700 text-xs sm:text-sm">{message}</p>,
    icon: 'success',
    confirmButtonText: 'OK',
    confirmButtonColor: '#10b981',
    showCloseButton: true,
    customClass: {
      popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
      title: 'text-sm sm:text-base font-bold',
      confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
    }
  });
};

const showErrorAlert = (title, message) => {
  MySwal.fire({
    title: <span className="text-rose-600 text-sm sm:text-base">{title}</span>,
    html: <p className="text-gray-700 text-xs sm:text-sm">{message}</p>,
    icon: 'error',
    confirmButtonText: 'Try Again',
    confirmButtonColor: '#ef4444',
    showCloseButton: true,
    customClass: {
      popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
      title: 'text-sm sm:text-base font-bold',
      confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
    }
  });
};

const showWarningAlert = (title, message) => {
  MySwal.fire({
    title: <span className="text-amber-600 text-sm sm:text-base">{title}</span>,
    html: <p className="text-gray-700 text-xs sm:text-sm">{message}</p>,
    icon: 'warning',
    confirmButtonText: 'Continue',
    confirmButtonColor: '#f59e0b',
    showCloseButton: true,
    customClass: {
      popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
      title: 'text-sm sm:text-base font-bold',
      confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
    }
  });
};

const showConfirmDialog = (title, message, confirmText, cancelText) => {
  return MySwal.fire({
    title: <span className="text-gray-900 text-sm sm:text-base">{title}</span>,
    html: <p className="text-gray-700 text-xs sm:text-sm">{message}</p>,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: '#3b82f6',
    cancelButtonColor: '#6b7280',
    reverseButtons: true,
    customClass: {
      popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
      title: 'text-sm sm:text-base font-bold',
      confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium',
      cancelButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
    }
  });
};

// Loading Spinner Component - Mobile Optimized
const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-3 h-3 sm:w-4 sm:h-4',
    md: 'w-5 h-5 sm:w-6 sm:h-6',
    lg: 'w-7 h-7 sm:w-8 sm:h-8',
    xl: 'w-10 h-10 sm:w-12 sm:h-12'
  };
  
  return (
    <div className="flex flex-col items-center justify-center p-3 sm:p-4">
      <Loader2 className={`${sizeClasses[size]} animate-spin text-blue-600 mb-1.5 sm:mb-2`} />
      <span className="text-xs sm:text-sm text-gray-600">{text}</span>
    </div>
  );
};

// Loading Overlay Component - Mobile Optimized
const LoadingOverlay = ({ isLoading, message = 'Loading...' }) => {
  if (!isLoading) return null;
  
  return (
    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg sm:rounded-xl">
      <div className="text-center">
        <Loader2 className="w-6 h-6 sm:w-8 sm:h-8 animate-spin text-blue-600 mx-auto mb-1.5 sm:mb-2" />
        <p className="text-xs sm:text-sm text-gray-700">{message}</p>
      </div>
    </div>
  );
};

// Payment Transaction Card Component - Mobile Optimized
const PaymentTransactionCard = ({ payment, student }) => (
  <div className="p-2 sm:p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors group">
    <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1.5 mb-1.5 sm:mb-2">
      <div className="flex items-center gap-1.5">
        <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-500" />
        <span className="text-xs sm:text-sm font-medium text-gray-900">
          {new Date(payment.paymentDate).toLocaleDateString('en-KE', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </span>
      </div>
      <span className="text-[10px] sm:text-xs bg-blue-100 text-blue-800 px-1.5 sm:px-2 py-0.5 rounded font-mono">
        {payment.receiptNumber}
      </span>
    </div>
    
    <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1.5 mb-1.5 sm:mb-2">
      <div className="flex items-center gap-1.5 flex-wrap">
        <PaymentMethodBadge method={payment.paymentMethod} />
        {payment.installmentNumber && (
          <span className="text-[10px] sm:text-xs text-gray-600 bg-gray-100 px-1.5 sm:px-2 py-0.5 rounded">
            Inst {payment.installmentNumber}
          </span>
        )}
      </div>
      <span className="text-sm sm:text-base font-bold text-emerald-600">
        KSh {payment.amount?.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
      </span>
    </div>
    
    {payment.notes && (
      <div className="mt-1.5 sm:mt-2 pt-1.5 border-t border-gray-200">
        <p className="text-[10px] sm:text-xs text-gray-600 flex items-start gap-1">
          <span className="mt-0.5">📝</span>
          <span>{payment.notes}</span>
        </p>
      </div>
    )}
    
    <div className="flex items-center justify-between mt-1.5 sm:mt-2 pt-1.5 border-t border-gray-200">
      <div className="text-[10px] sm:text-xs text-gray-500">
        <span className="font-medium">Verified:</span> {payment.verifiedBy || 'System'}
      </div>
      {payment.verified && (
        <span className="text-[10px] sm:text-xs bg-emerald-100 text-emerald-800 px-1.5 sm:px-2 py-0.5 rounded flex items-center gap-1">
          <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Verified
        </span>
      )}
    </div>
  </div>
);

// Custom components - Mobile Optimized
const FeeStatusBadge = ({ status }) => {
  const config = {
    PAID: { label: 'Paid', color: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: CheckCircle },
    PENDING: { label: 'Pending', color: 'bg-amber-100 text-amber-800 border-amber-200', icon: Clock },
    OVERDUE: { label: 'Overdue', color: 'bg-rose-100 text-rose-800 border-rose-200', icon: AlertTriangle },
    partial: { label: 'Partial', color: 'bg-blue-100 text-blue-800 border-blue-200', icon: Percent }
  };

  const { label, color, icon: Icon } = config[status] || config.PENDING;

  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold border ${color}`}
    >
      <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
      {label}
    </motion.span>
  );
};

const PaymentMethodBadge = ({ method }) => {
  const config = {
    ONLINE_BANKING: { label: 'Online', color: 'bg-blue-100 text-blue-800', icon: CreditCard },
    CREDIT_CARD: { label: 'Credit', color: 'bg-emerald-100 text-emerald-800', icon: Card },
    DEBIT_CARD: { label: 'Debit', color: 'bg-emerald-100 text-emerald-800', icon: Card },
    UPI: { label: 'UPI', color: 'bg-purple-100 text-purple-800', icon: QrCode },
    CASH: { label: 'Cash', color: 'bg-amber-100 text-amber-800', icon: Banknote },
    CHEQUE: { label: 'Cheque', color: 'bg-gray-100 text-gray-800', icon: FileText },
    BANK_TRANSFER: { label: 'Bank', color: 'bg-indigo-100 text-indigo-800', icon: FileSpreadsheet },
    NEFT: { label: 'NEFT', color: 'bg-indigo-100 text-indigo-800', icon: FileSpreadsheet },
    RTGS: { label: 'RTGS', color: 'bg-indigo-100 text-indigo-800', icon: FileSpreadsheet },
    IMPS: { label: 'IMPS', color: 'bg-indigo-100 text-indigo-800', icon: FileSpreadsheet }
  };
  
  const { label, color, icon: Icon } = config[method] || { label: method, color: 'bg-gray-100 text-gray-800', icon: CreditCard };
  
  return (
    <span className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${color}`}>
      <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
      {label}
    </span>
  );
};

const StatCard = ({ label, value, icon: Icon, color, trend, change, isLoading = false }) => {
  const trendColor = change >= 0 ? 'text-emerald-600' : 'text-rose-600';
  const trendIcon = change >= 0 ? <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" /> : <ArrowDownRight className="w-3 h-3 sm:w-4 sm:h-4" />;
  
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative"
    >
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg sm:rounded-xl">
          <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-blue-600" />
        </div>
      )}
      <div className="flex items-center justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] sm:text-xs md:text-sm font-medium text-gray-600 truncate">{label}</p>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900 mt-0.5 sm:mt-1 truncate">
            {isLoading ? '...' : value}
          </p>
          {trend && !isLoading && (
            <div className="flex items-center gap-1 mt-1 sm:mt-2">
              <span className={`text-[10px] sm:text-xs font-medium ${trendColor} flex items-center gap-0.5`}>
                {trendIcon}
                {Math.abs(change)}%
              </span>
              <span className="text-[8px] sm:text-[10px] text-gray-500 hidden xs:inline">vs last month</span>
            </div>
          )}
        </div>
        <div className={`p-1.5 sm:p-2 md:p-3 rounded-lg ml-2 shrink-0 ${color}`}>
          <Icon className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

const NotificationToast = ({ type, message, onAction }) => {
  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertTriangle,
    info: Bell
  };
  
  const Icon = icons[type] || Bell;
  
  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 100, opacity: 0 }}
      className="flex items-center gap-2 sm:gap-3 bg-white p-3 sm:p-4 rounded-lg shadow-lg border border-gray-200"
    >
      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${
        type === 'success' ? 'text-emerald-500' :
        type === 'error' ? 'text-rose-500' :
        type === 'warning' ? 'text-amber-500' : 'text-blue-500'
      }`} />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-xs sm:text-sm truncate">{message}</p>
      </div>
      {onAction && (
        <button
          onClick={onAction}
          className="text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
        >
          View
        </button>
      )}
    </motion.div>
  );
};

// Helper function to calculate payment percentage
const calculatePaymentPercentage = (totalFee, paidAmount) => {
  if (!totalFee || totalFee <= 0) return 0;
  if (!paidAmount) return 0;
  const percentage = (paidAmount / totalFee) * 100;
  return Math.min(100, Math.max(0, percentage));
};

// Report Type and Format enums matching backend
const ReportType = {
  STUDENT_FEE_SUMMARY: 'STUDENT_FEE_SUMMARY',
  COLLECTION_TREND: 'COLLECTION_TREND',
  PAYMENT_METHOD_ANALYSIS: 'PAYMENT_METHOD_ANALYSIS',
  OVERDUE_ANALYSIS: 'OVERDUE_ANALYSIS',
  CLASS_WISE_PERFORMANCE: 'CLASS_WISE_PERFORMANCE',
  CUSTOM_REPORT: 'CUSTOM_REPORT'
};

const ReportFormat = {
  PDF: 'PDF',
  EXCEL: 'EXCEL',
  CSV: 'CSV',
  HTML: 'HTML'
};

// Map frontend report names to backend enum values
const reportTypeMapping = {
  'Monthly Collection Summary': ReportType.COLLECTION_TREND,
  'Student Detailed Report': ReportType.STUDENT_FEE_SUMMARY,
  'Overdue Analysis Report': ReportType.OVERDUE_ANALYSIS,
  'Payment Methods Report': ReportType.PAYMENT_METHOD_ANALYSIS,
  'Class-wise Performance': ReportType.CLASS_WISE_PERFORMANCE
};

const FeeCollection = () => {
  const navigate = useNavigate();
  const { showAlert } = useAuth();
  
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedTerm, setSelectedTerm] = useState('MONTHLY');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState('overview');
  const [expandedStudent, setExpandedStudent] = useState(null);
  const [activeTab, setActiveTab] = useState('students');
  const [dateRange, setDateRange] = useState('this_month');
  const [filterStatus, setFilterStatus] = useState('all');

  // State for API data with loading states
  const [dashboardStats, setDashboardStats] = useState(null);
  const [collectionTrend, setCollectionTrend] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [overdueDistribution, setOverdueDistribution] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [classAnalytics, setClassAnalytics] = useState([]);
  
  // Individual loading states
  const [statsLoading, setStatsLoading] = useState(true);
  const [trendLoading, setTrendLoading] = useState(true);
  const [paymentMethodsLoading, setPaymentMethodsLoading] = useState(true);
  const [overdueLoading, setOverdueLoading] = useState(true);
  const [recentPaymentsLoading, setRecentPaymentsLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(true);
  const [classAnalyticsLoading, setClassAnalyticsLoading] = useState(true);

  // Cache for student recent payments
  const [studentRecentPaymentsCache, setStudentRecentPaymentsCache] = useState({});
  const [loadingStudentPayments, setLoadingStudentPayments] = useState({});

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setIsLoading(true);
    try {
      await Promise.all([
        loadDashboardStats(),
        loadCollectionTrend('MONTHLY'),
        loadPaymentMethods(),
        loadOverdueDistribution(),
        loadRecentPayments(5),
        loadStudents(),
        loadClassAnalytics()
      ]);
    } catch (error) {
      console.error('Error loading data:', error);
      showErrorAlert('Data Load Failed', 'Failed to load fee collection data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadDashboardStats = async () => {
    setStatsLoading(true);
    try {
      const response = await feeApi.get('/dashboard/stats');
      const statsData = handleResponse(response);
      setDashboardStats(statsData);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
      handleError(error);
    } finally {
      setStatsLoading(false);
    }
  };

  const loadCollectionTrend = async (period) => {
    setTrendLoading(true);
    try {
      const response = await feeApi.get(`/dashboard/trend?period=${period}`);
      const trendData = handleResponse(response);
      setCollectionTrend(trendData.dataPoints || []);
    } catch (error) {
      console.error('Error loading collection trend:', error);
      handleError(error);
    } finally {
      setTrendLoading(false);
    }
  };

  const loadPaymentMethods = async () => {
    setPaymentMethodsLoading(true);
    try {
      const response = await feeApi.get('/dashboard/payment-methods');
      const paymentData = handleResponse(response);
      setPaymentMethods(paymentData.paymentMethods || []);
    } catch (error) {
      console.error('Error loading payment methods:', error);
      handleError(error);
    } finally {
      setPaymentMethodsLoading(false);
    }
  };

  const loadOverdueDistribution = async () => {
    setOverdueLoading(true);
    try {
      const response = await feeApi.get('/dashboard/overdue-distribution');
      const overdueData = handleResponse(response);
      setOverdueDistribution(overdueData.overdueRanges || []);
    } catch (error) {
      console.error('Error loading overdue distribution:', error);
      handleError(error);
    } finally {
      setOverdueLoading(false);
    }
  };

  const loadRecentPayments = async (limit) => {
    setRecentPaymentsLoading(true);
    try {
      const response = await feeApi.get(`/dashboard/recent-payments?limit=${limit}`);
      const paymentsData = handleResponse(response);
      setRecentPayments(paymentsData || []);
    } catch (error) {
      console.error('Error loading recent payments:', error);
      handleError(error);
    } finally {
      setRecentPaymentsLoading(false);
    }
  };

  const loadStudents = async () => {
    setStudentsLoading(true);
    try {
      const filterRequest = {
        page: 0,
        size: 50,
        sortBy: 'createdAt',
        sortDirection: 'DESC'
      };
      const response = await feeApi.post('/students/filter', filterRequest);
      const studentsData = handleResponse(response);
      setStudents(studentsData || []);
    } catch (error) {
      console.error('Error loading students:', error);
      handleError(error);
    } finally {
      setStudentsLoading(false);
    }
  };

  const loadClassAnalytics = async () => {
    setClassAnalyticsLoading(true);
    try {
      // Since the backend endpoint returns empty, we'll calculate from student data
      const gradeGroups = {};
      students.forEach(student => {
        if (student.grade) {
          if (!gradeGroups[student.grade]) {
            gradeGroups[student.grade] = {
              grade: student.grade,
              totalFee: 0,
              collected: 0,
              pending: 0,
              studentCount: 0
            };
          }
          gradeGroups[student.grade].totalFee += student.totalFee || 0;
          gradeGroups[student.grade].collected += student.paidAmount || 0;
          gradeGroups[student.grade].pending += student.pendingAmount || 0;
          gradeGroups[student.grade].studentCount += 1;
        }
      });
      
      setClassAnalytics(Object.values(gradeGroups));
    } catch (error) {
      console.error('Error loading class analytics:', error);
    } finally {
      setClassAnalyticsLoading(false);
    }
  };

  // NEW: Load recent payments for a specific student
  const loadStudentRecentPayments = async (studentId, limit = 5) => {
    setLoadingStudentPayments(prev => ({ ...prev, [studentId]: true }));
    
    try {
      const response = await feeApi.get(`/students/${studentId}/recent-payments?limit=${limit}`);
      const paymentsData = handleResponse(response);
      
      // Cache the results
      setStudentRecentPaymentsCache(prev => ({
        ...prev,
        [studentId]: {
          data: paymentsData,
          timestamp: Date.now()
        }
      }));
      
      return paymentsData;
    } catch (error) {
      console.error(`Error loading recent payments for student ${studentId}:`, error);
      handleError(error);
      throw error;
    } finally {
      setLoadingStudentPayments(prev => ({ ...prev, [studentId]: false }));
    }
  };

  const handleRefresh = async () => {
    setIsLoading(true);
    setStatsLoading(true);
    setTrendLoading(true);
    setPaymentMethodsLoading(true);
    setOverdueLoading(true);
    setRecentPaymentsLoading(true);
    setStudentsLoading(true);
    setClassAnalyticsLoading(true);
    
    try {
      await Promise.all([
        loadDashboardStats(),
        loadCollectionTrend(selectedTerm),
        loadPaymentMethods(),
        loadOverdueDistribution(),
        loadRecentPayments(5),
        loadStudents(),
        loadClassAnalytics()
      ]);
      showSuccessAlert('Data Refreshed', 'All fee collection data has been refreshed.');
    } catch (error) {
      showErrorAlert('Refresh Failed', 'Failed to refresh data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Enhanced notification system
  const addNotification = (type, message, action) => {
    const id = Date.now();
    const newNotification = { id, type, message, action };
    setNotifications(prev => [newNotification, ...prev].slice(0, 5));
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  // Handle viewing all transactions for a student - Mobile Optimized
  const handleViewAllTransactions = async (student) => {
    setIsLoading(true);
    try {
      const response = await feeApi.get(`/students/${student.studentId}/payment-history`);
      const history = handleResponse(response);
      
      MySwal.fire({
        title: <span className="text-gray-900 text-sm sm:text-base">Complete Payment History - {student.studentName}</span>,
        html: (
          <div className="text-left space-y-4 max-h-[70vh] overflow-y-auto px-1">
            {/* Student Summary */}
            <div className="p-3 sm:p-4 bg-linear-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-gray-900">{student.studentName}</h3>
                  <p className="text-xs text-gray-600">{student.grade} • {student.guardianName}</p>
                </div>
                <FeeStatusBadge status={student.feeStatus} />
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className="text-center">
                  <p className="text-[10px] text-gray-500">Total</p>
                  <p className="text-xs sm:text-sm font-bold">KSh {student.totalFee?.toLocaleString('en-KE') || '0'}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-500">Paid</p>
                  <p className="text-xs sm:text-sm font-bold text-emerald-600">KSh {history.totalPaid?.toLocaleString('en-KE') || '0'}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-500">Pending</p>
                  <p className="text-xs sm:text-sm font-bold text-rose-600">KSh {history.totalPending?.toLocaleString('en-KE') || '0'}</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex justify-between text-[10px] text-gray-600">
                  <span>Progress</span>
                  <span className="font-medium text-emerald-600">
                    {history.paymentProgress || `${calculatePaymentPercentage(student.totalFee, student.paidAmount).toFixed(0)}%`}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                  <div 
                    className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
                    style={{ 
                      width: history.paymentProgress || 
                      `${calculatePaymentPercentage(student.totalFee, student.paidAmount)}%` 
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Transaction List */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-sm text-gray-900">
                  Transactions ({history.transactions?.length || 0})
                </h4>
              </div>
              
              {history.transactions && history.transactions.length > 0 ? (
                <div className="space-y-2">
                  {history.transactions.map((transaction) => (
                    <div 
                      key={transaction.id} 
                      className="p-2 sm:p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg shrink-0 ${
                            transaction.paymentMethod === 'ONLINE_BANKING' ? 'bg-blue-100' :
                            transaction.paymentMethod === 'CREDIT_CARD' || transaction.paymentMethod === 'DEBIT_CARD' ? 'bg-emerald-100' :
                            transaction.paymentMethod === 'UPI' ? 'bg-purple-100' :
                            transaction.paymentMethod === 'CASH' ? 'bg-amber-100' : 'bg-gray-100'
                          }`}>
                            {transaction.paymentMethod === 'ONLINE_BANKING' ? <CreditCard className="w-3 h-3 text-blue-600" /> :
                             transaction.paymentMethod === 'CREDIT_CARD' || transaction.paymentMethod === 'DEBIT_CARD' ? <Card className="w-3 h-3 text-emerald-600" /> :
                             transaction.paymentMethod === 'UPI' ? <QrCode className="w-3 h-3 text-purple-600" /> :
                             transaction.paymentMethod === 'CASH' ? <Banknote className="w-3 h-3 text-amber-600" /> :
                             <FileText className="w-3 h-3 text-gray-600" />}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 flex-wrap">
                              <p className="font-medium text-xs sm:text-sm text-gray-900 truncate">{transaction.receiptNumber}</p>
                              {transaction.installmentNumber && (
                                <span className="text-[8px] sm:text-[10px] bg-blue-100 text-blue-800 px-1 py-0.5 rounded">
                                  Inst {transaction.installmentNumber}
                                </span>
                              )}
                            </div>
                            <p className="text-[8px] sm:text-[10px] text-gray-500">
                              {new Date(transaction.paymentDate).toLocaleDateString('en-KE', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="text-right xs:ml-auto">
                          <p className="font-bold text-xs sm:text-sm text-gray-900">KSh {transaction.amount?.toLocaleString('en-KE') || '0'}</p>
                          <PaymentMethodBadge method={transaction.paymentMethod} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 bg-gray-50 rounded-lg">
                  <CreditCard className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-900 font-medium text-xs sm:text-sm">No transactions found</p>
                  <p className="text-[10px] sm:text-xs text-gray-600 mt-1">No payments recorded for this student yet</p>
                </div>
              )}
            </div>
          </div>
        ),
        width: window.innerWidth < 640 ? '95%' : 700,
        showConfirmButton: false,
        showCloseButton: true,
        customClass: {
          popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
          title: 'text-sm sm:text-base font-bold mb-3'
        }
      });
    } catch (error) {
      console.error('Error loading payment history:', error);
      handleError(error);
      showErrorAlert('Error', 'Failed to load payment history. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Enhanced Recent Payments Function with NEW endpoint - Mobile Optimized
  const handleShowRecentPayments = async (student) => {
    const studentId = student.studentId;
    
    // Check if already loading
    if (loadingStudentPayments[studentId]) {
      return;
    }
    
    // Check cache first (5 minute cache)
    const cachedData = studentRecentPaymentsCache[studentId];
    const cacheAge = cachedData ? Date.now() - cachedData.timestamp : Infinity;
    const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
    
    let payments;
    
    if (cachedData && cacheAge < CACHE_DURATION) {
      // Use cached data
      payments = cachedData.data;
    } else {
      // Load fresh data
      try {
        payments = await loadStudentRecentPayments(studentId, 5);
      } catch (error) {
        // Handle error - show appropriate message
        if (student.paymentCount > 0) {
          showErrorAlert(
            'Could not load recent payments',
            `This student has ${student.paymentCount} payment${student.paymentCount > 1 ? 's' : ''} but we couldn't load the recent transactions.`
          );
        } else {
          showNoPaymentsModal(student);
        }
        return;
      }
    }
    
    // Show the modal
    if (!payments || payments.length === 0) {
      showNoPaymentsModal(student);
    } else {
      showRecentPaymentsModal(student, payments);
    }
  };

  // Show recent payments modal - Mobile Optimized
  const showRecentPaymentsModal = (student, payments) => {
    const isLoading = loadingStudentPayments[student.studentId];

    MySwal.fire({
      title: <span className="text-gray-900 text-sm sm:text-base">Recent Payments - {student.studentName}</span>,
      html: (
        <div className="text-left space-y-3 max-h-[60vh] overflow-y-auto px-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin text-blue-600" />
              <span className="ml-2 text-xs sm:text-sm text-gray-600">Loading payments...</span>
            </div>
          ) : (
            <>
              <div className="text-[10px] sm:text-xs text-gray-600 mb-2">
                Showing {payments.length} recent transaction{payments.length > 1 ? 's' : ''} 
                {student.paymentCount > payments.length && (
                  <span> of {student.paymentCount} total</span>
                )}
              </div>
              
              {payments.map((payment) => (
                <PaymentTransactionCard 
                  key={payment.id} 
                  payment={payment} 
                  student={student}
                />
              ))}
              
              {student.paymentCount > 5 && (
                <div className="text-center pt-2 border-t border-gray-200">
                  <button
                    onClick={() => {
                      MySwal.close();
                      handleViewAllTransactions(student);
                    }}
                    className="text-[10px] sm:text-xs text-blue-600 hover:text-blue-800 font-medium mt-2 flex items-center justify-center gap-1 w-full"
                  >
                    <span>View complete history ({student.paymentCount} transactions)</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      ),
      width: window.innerWidth < 640 ? '95%' : 500,
      showConfirmButton: false,
      showCloseButton: true,
      customClass: {
        popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
        title: 'text-sm sm:text-base font-bold mb-2'
      }
    });
  };

  // Show no payments modal - Mobile Optimized
  const showNoPaymentsModal = (student) => {
    MySwal.fire({
      title: <span className="text-gray-900 text-sm sm:text-base">No Recent Payments</span>,
      html: (
        <div className="text-center py-4">
          <CreditCard className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-900 font-medium text-xs sm:text-sm">No recent payments found</p>
          <p className="text-[10px] sm:text-xs text-gray-600 mt-1">
            {student.paymentCount > 0 
              ? `This student has ${student.paymentCount} payment${student.paymentCount > 1 ? 's' : ''}, but none in the recent period.`
              : 'No payments recorded for this student yet.'}
          </p>
          {student.paymentCount > 0 && (
            <button
              onClick={() => {
                MySwal.close();
                handleViewAllTransactions(student);
              }}
              className="mt-3 text-[10px] sm:text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center gap-1 mx-auto"
            >
              <span>View all {student.paymentCount} transaction{student.paymentCount > 1 ? 's' : ''}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      ),
      width: window.innerWidth < 640 ? '90%' : 400,
      showConfirmButton: false,
      showCloseButton: true,
      customClass: {
        popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
        title: 'text-sm sm:text-base font-bold mb-2'
      }
    });
  };

  // Enhanced Email Reminder Function - Mobile Optimized
  const handleEmailReminder = async (student) => {
    const { value: formValues } = await MySwal.fire({
      title: <span className="text-gray-900 text-sm sm:text-base">Send Email Reminder</span>,
      html: (
        <div className="text-left space-y-4 max-h-[70vh] overflow-y-auto px-1">
          {/* Student Information */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm text-gray-900">{student.studentName}</h3>
                <p className="text-xs text-gray-600">{student.grade} • {student.guardianName}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-rose-600">
                  Pending: KSh {student.pendingAmount?.toLocaleString('en-KE') || '0'}
                </p>
                <p className="text-[10px] text-gray-500">Due: {student.dueDate || 'N/A'}</p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="min-w-0">
                <p className="text-[10px] text-gray-500">Email</p>
                <p className="text-xs font-medium truncate">{student.email}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Reminders Sent</p>
                <p className="text-xs font-medium">{student.remindersSent || 0}</p>
              </div>
            </div>
          </div>

          {/* Email Template Selection */}
          <div>
            <h4 className="text-xs font-medium text-gray-900 mb-2">Select Email Template</h4>
            <div className="space-y-2">
              {[
                {
                  id: 'GENTLE',
                  title: 'Gentle Reminder',
                  description: 'Polite reminder about pending fee',
                },
                {
                  id: 'DUE_DATE',
                  title: 'Due Date Reminder',
                  description: 'Urgent reminder about approaching due date',
                },
                {
                  id: 'OVERDUE',
                  title: 'Overdue Notice',
                  description: 'Formal notice for overdue payment',
                },
                {
                  id: 'FINAL_NOTICE',
                  title: 'Final Notice',
                  description: 'Final warning before further action',
                },
              ].map((template) => (
                <label
                  key={template.id}
                  className="flex items-start space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="emailTemplate"
                    value={template.id}
                    defaultChecked={template.id === 'GENTLE'}
                    className="mt-1 text-blue-600 w-3 h-3 sm:w-4 sm:h-4"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-xs">{template.title}</p>
                    <p className="text-[10px] text-gray-500 truncate">{template.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Email Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-medium text-gray-900">Email Content</h4>
              <button
                type="button"
                className="text-[10px] text-blue-600 hover:text-blue-800"
              >
                Reset
              </button>
            </div>
            
            <div className="space-y-2">
              <div>
                <label className="block text-[10px] font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs"
                  defaultValue={`Gentle Reminder: School Fee Pending for ${student.studentName}`}
                />
              </div>
              
              <div>
                <label className="block text-[10px] font-medium text-gray-700 mb-1">
                  Message Body
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs min-h-24 sm:min-h-32"
                  defaultValue={`Dear ${student.guardianName},

This is a gentle reminder that the school fee for ${student.studentName} (${student.grade}) is pending.

Payment Details:
• Total Fee: KSh ${student.totalFee?.toLocaleString('en-KE') || '0'}
• Amount Paid: KSh ${student.paidAmount?.toLocaleString('en-KE') || '0'}
• Amount Due: KSh ${student.pendingAmount?.toLocaleString('en-KE') || '0'}
• Due Date: ${student.dueDate || 'N/A'}

Please complete the payment at your earliest convenience.

School Accounts Department`}
                />
              </div>
            </div>
          </div>

          {/* Additional Options */}
          <div>
            <h4 className="text-xs font-medium text-gray-900 mb-2">Additional Options</h4>
            <div className="space-y-1.5">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded text-blue-600 w-3 h-3"
                />
                <span className="text-xs text-gray-700">Attach invoice as PDF</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded text-blue-600 w-3 h-3"
                />
                <span className="text-xs text-gray-700">Send copy to accounts</span>
              </label>
            </div>
          </div>
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: 'Send Email',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#6b7280',
      showCloseButton: true,
      width: window.innerWidth < 640 ? '95%' : 700,
      customClass: {
        popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
        title: 'text-sm sm:text-base font-bold mb-2',
        confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium',
        cancelButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
      },
      preConfirm: () => {
        const subject = document.querySelector('input[type="text"]').value;
        const content = document.querySelector('textarea').value;
        const template = document.querySelector('input[name="emailTemplate"]:checked').value;
        
        return {
          studentId: student.studentId,
          channel: 'EMAIL',
          template: template,
          customContent: content,
          attachInvoice: true,
          sendCopyToAccounts: true
        };
      },
    });

    if (formValues) {
      setIsLoading(true);
      try {
        const response = await feeApi.post('/reminders/email', formValues);
        const result = handleResponse(response);
        
        showSuccessAlert(
          'Email Sent Successfully!',
          `Email reminder has been sent to ${student.guardianName} (${student.email}).`
        );
        
        addNotification('success', `Email sent to ${student.guardianName}`);
        
        // Refresh student data
        await loadStudents();
        
      } catch (error) {
        handleError(error);
        showErrorAlert('Failed to Send', 'There was an error sending the email. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Enhanced SMS Reminder Function - Mobile Optimized
  const handleSMSReminder = async (student) => {
    const { value: formValues } = await MySwal.fire({
      title: <span className="text-gray-900 text-sm sm:text-base">Send SMS Reminder</span>,
      html: (
        <div className="text-left space-y-4 max-h-[70vh] overflow-y-auto px-1">
          {/* Student Information */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm text-gray-900">{student.studentName}</h3>
                <p className="text-xs text-gray-600">{student.grade} • {student.guardianName}</p>
              </div>
              <div className="text-right">
                <Phone className="w-3 h-3 text-gray-400 inline mr-1" />
                <span className="text-xs font-medium">{student.contact}</span>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-[10px] text-gray-500">Reminders Sent</p>
              <p className="text-xs font-medium">{student.remindersSent || 0}</p>
            </div>
          </div>

          {/* SMS Template Selection */}
          <div>
            <h4 className="text-xs font-medium text-gray-900 mb-2">Select SMS Template</h4>
            <div className="space-y-2">
              {[
                {
                  id: 'GENTLE',
                  title: 'Gentle SMS',
                  content: `Dear parent, fee for ${student.studentName} is pending. Amount: KSh ${student.pendingAmount}. Due: ${student.dueDate}. School Accounts`,
                  charCount: 120,
                },
                {
                  id: 'OVERDUE',
                  title: 'Urgent SMS',
                  content: `URGENT: Fee for ${student.studentName} overdue. Pay KSh ${student.pendingAmount} immediately. Contact school office.`,
                  charCount: 110,
                },
                {
                  id: 'FINAL_NOTICE',
                  title: 'Final Notice',
                  content: `FINAL NOTICE: School fee overdue for ${student.studentName}. Pay KSh ${student.pendingAmount} now.`,
                  charCount: 90,
                },
              ].map((template) => (
                <label
                  key={template.id}
                  className="flex items-start space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="smsTemplate"
                    value={template.id}
                    defaultChecked={template.id === 'GENTLE'}
                    className="mt-1 text-blue-600 w-3 h-3"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p className="font-medium text-xs">{template.title}</p>
                      <span className="text-[10px] text-gray-500">{template.charCount} chars</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1 truncate">{template.content}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* SMS Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-medium text-gray-900">SMS Content</h4>
              <span className="text-[10px] text-gray-500">
                <span id="charCount">120</span>/160
              </span>
            </div>
            
            <textarea
              className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs min-h-20 font-mono"
              defaultValue={`Dear ${student.guardianName}, fee for ${student.studentName} (${student.grade}) is pending. Amount due: KSh ${student.pendingAmount}. Due date: ${student.dueDate}. Pay online or visit school office. School Accounts`}
              onChange={(e) => {
                const charCount = e.target.value.length;
                document.getElementById('charCount').textContent = charCount;
              }}
            />
            
            <div className="mt-1 text-[10px] text-gray-500">
              Keep SMS under 160 characters.
            </div>
          </div>
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: 'Send SMS',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#6b7280',
      showCloseButton: true,
      width: window.innerWidth < 640 ? '95%' : 600,
      customClass: {
        popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
        title: 'text-sm sm:text-base font-bold mb-2',
        confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium',
        cancelButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
      },
      preConfirm: () => {
        const smsContent = document.querySelector('textarea').value;
        if (smsContent.length === 0) {
          MySwal.showValidationMessage('Please enter SMS content');
          return false;
        }
        const template = document.querySelector('input[name="smsTemplate"]:checked').value;
        
        return {
          studentId: student.studentId,
          channel: 'SMS',
          template: template,
          customContent: smsContent,
          attachInvoice: false
        };
      },
    });

    if (formValues) {
      setIsLoading(true);
      try {
        const response = await feeApi.post('/reminders/sms', formValues);
        const result = handleResponse(response);
        
        showSuccessAlert(
          'SMS Sent Successfully!',
          `SMS reminder has been sent to ${student.guardianName} (${student.contact}).`
        );
        
        addNotification('success', `SMS sent to ${student.guardianName}`);
        
        // Refresh student data
        await loadStudents();
        
      } catch (error) {
        handleError(error);
        showErrorAlert('Failed to Send', 'There was an error sending the SMS. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const sendBulkReminders = async () => {
    const selected = filteredStudents.filter(s => selectedStudents.includes(s.studentId));
    if (selected.length === 0) {
      showWarningAlert(
        'No Students Selected',
        'Please select at least one student to send reminders.'
      );
      return;
    }

    const { value: formValues } = await MySwal.fire({
      title: <span className="text-gray-900 text-sm sm:text-base">Send Bulk Reminders</span>,
      html: (
        <div className="text-left space-y-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <p className="text-xs font-medium text-blue-900">
              {selected.length} student{selected.length > 1 ? 's' : ''} selected
            </p>
            <p className="text-[10px] text-blue-700 mt-1">
              Total pending: KSh {selected.reduce((sum, s) => sum + (s.pendingAmount || 0), 0).toLocaleString('en-KE')}
            </p>
          </div>
          
          <div className="space-y-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Communication Channels
              </label>
              <div className="space-y-1.5">
                {[
                  { id: 'EMAIL', label: 'Email', icon: Mail },
                  { id: 'SMS', label: 'SMS', icon: MessageSquare },
                  { id: 'WHATSAPP', label: 'WhatsApp', icon: MessageCircle },
                ].map(channel => (
                  <label key={channel.id} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <input 
                      type="radio" 
                      name="bulkChannel" 
                      value={channel.id} 
                      defaultChecked={channel.id === 'EMAIL'} 
                      className="text-blue-600 rounded w-3 h-3" 
                    />
                    <channel.icon className="w-3 h-3 text-gray-600" />
                    <span className="text-xs text-gray-700">{channel.label}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Reminder Template
              </label>
              <select className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs">
                <option value="GENTLE">Gentle Reminder</option>
                <option value="DUE_DATE">Due Date Reminder</option>
                <option value="OVERDUE">Overdue Notice</option>
                <option value="FINAL_NOTICE">Final Notice</option>
              </select>
            </div>
          </div>
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: 'Send Reminders',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#6b7280',
      showCloseButton: true,
      width: window.innerWidth < 640 ? '95%' : 450,
      customClass: {
        popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
        title: 'text-sm sm:text-base font-bold mb-2',
        confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium',
        cancelButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
      },
      preConfirm: () => {
        const channel = document.querySelector('input[name="bulkChannel"]:checked').value;
        const template = document.querySelector('select').value;
        
        return {
          studentIds: selected.map(s => s.studentId),
          channel: channel,
          template: template,
          attachInvoice: true
        };
      },
    });

    if (formValues) {
      setIsLoading(true);
      try {
        const response = await feeApi.post('/reminders/bulk', formValues);
        const result = handleResponse(response);
        
        if (result) {
          showSuccessAlert(
            'Bulk Reminders Sent!',
            `Successfully sent ${result.successfullySent} reminders. ${result.failed > 0 ? `${result.failed} failed.` : ''}`
          );
          addNotification('success', `Bulk reminders sent to ${result.successfullySent} parents`);
          setSelectedStudents([]);
        }
      } catch (error) {
        handleError(error);
        showErrorAlert('Operation Failed', 'There was an error sending bulk reminders.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleExportData = async (format) => {
    const result = await showConfirmDialog(
      'Export Data',
      `Export fee collection data to ${format} format?`,
      `Export to ${format}`,
      'Cancel'
    );
    
    if (result.isConfirmed) {
      setIsLoading(true);
      try {
        // Create filter request based on current filters
        const filterRequest = {
          grade: selectedClass !== 'All' ? selectedClass : null,
          feeStatus: filterStatus !== 'all' ? filterStatus.toUpperCase() : null,
          searchQuery: searchQuery || null,
          page: 0,
          size: 1000,
          sortBy: 'createdAt',
          sortDirection: 'DESC'
        };

        const response = await feeApi.post('/bulk/export', filterRequest);
        const exportInfo = handleResponse(response);
        
        if (exportInfo.message === "Export functionality not yet implemented") {
          showWarningAlert(
            'Feature Not Available',
            'Export functionality is not yet implemented in the backend. Please check back later.'
          );
        } else {
          showSuccessAlert(
            'Export Initiated!',
            `Export job has been queued. Download will be available at: ${exportInfo.downloadUrl}`
          );
        }
      } catch (error) {
        handleError(error);
        showErrorAlert('Export Failed', 'There was an error initiating the export.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleGenerateReport = async (type) => {
    const { value: formValues } = await MySwal.fire({
      title: <span className="text-gray-900 text-sm sm:text-base">Generate {type} Report</span>,
      html: (
        <div className="text-left space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input 
                type="date" 
                className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs"
                defaultValue={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input 
                type="date" 
                className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs"
                defaultValue={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Report Format
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-xs">
              <option value="PDF">PDF</option>
              <option value="EXCEL">Excel</option>
              <option value="CSV">CSV</option>
              <option value="HTML">HTML</option>
            </select>
          </div>
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: 'Generate',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#6b7280',
      showCloseButton: true,
      width: window.innerWidth < 640 ? '95%' : 450,
      customClass: {
        popup: 'rounded-xl sm:rounded-2xl border border-gray-200 shadow-xl p-3 sm:p-4',
        title: 'text-sm sm:text-base font-bold mb-2',
        confirmButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium',
        cancelButton: 'px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium'
      },
      preConfirm: () => {
        const startDate = document.querySelector('input[type="date"]:first-of-type').value;
        const endDate = document.querySelector('input[type="date"]:last-of-type').value;
        const format = document.querySelector('select').value;
        
        if (!startDate || !endDate) {
          MySwal.showValidationMessage('Please select both start and end dates');
          return false;
        }

        // Use the proper enum mapping
        const reportType = reportTypeMapping[type] || ReportType.CUSTOM_REPORT;
        
        // Validate format is valid enum value
        if (!Object.values(ReportFormat).includes(format)) {
          MySwal.showValidationMessage(`Invalid format: ${format}. Must be one of: ${Object.values(ReportFormat).join(', ')}`);
          return false;
        }

        return {
          reportType: reportType,
          format: format,  // Now using proper enum value
          startDate: startDate,
          endDate: endDate,
          includeCharts: true
        };
      },
    });

    if (formValues) {
      setIsLoading(true);
      try {
        console.log('Sending report request:', formValues);
        const response = await feeApi.post('/reports/generate', formValues);
        const report = handleResponse(response);
        
        showSuccessAlert(
          'Report Generated!',
          `Your ${type} report has been generated successfully. You can download it from the reports section.`
        );
      } catch (error) {
        console.error('Report generation error:', error);
        handleError(error);
        showErrorAlert('Generation Failed', 'There was an error generating the report. Please check the format and try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Filter students
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch = searchQuery === '' || 
        [student.studentName, student.guardianName, student.grade, student.email, student.contact]
          .some(field => field?.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesClass = selectedClass === 'All' || student.grade === selectedClass;
      
      const matchesStatus = filterStatus === 'all' || student.feeStatus === filterStatus.toUpperCase();
      
      return matchesSearch && matchesClass && matchesStatus;
    });
  }, [searchQuery, selectedClass, filterStatus, students]);

  // Statistics from API data
  const stats = useMemo(() => {
    if (!dashboardStats) {
      return {
        totalCollected: 'KSh 0',
        totalPending: 'KSh 0',
        totalFee: 'KSh 0',
        collectionRate: '0%',
        paidCount: 0,
        overdueCount: 0,
        partialCount: 0,
        collectionTrend: '+0%',
        pendingTrend: '-0%',
        remindersSent: 0,
        multiplePayments: 0,
        avgPayments: '0'
      };
    }

    return {
      totalCollected: `KSh ${(dashboardStats.totalCollected || 0).toLocaleString('en-KE')}`,
      totalPending: `KSh ${(dashboardStats.totalPending || 0).toLocaleString('en-KE')}`,
      totalFee: `KSh ${(dashboardStats.totalFee || 0).toLocaleString('en-KE')}`,
      collectionRate: `${dashboardStats.collectionRate?.toFixed(1) || '0'}%`,
      paidCount: dashboardStats.paidStudents || 0,
      overdueCount: dashboardStats.overdueStudents || 0,
      partialCount: dashboardStats.partialPaidStudents || 0,
      collectionTrend: dashboardStats.targetAchievementRate ? `+${dashboardStats.targetAchievementRate.toFixed(1)}%` : '+0%',
      pendingTrend: dashboardStats.remainingTarget ? `-${((dashboardStats.remainingTarget / (dashboardStats.totalPending || 1)) * 100).toFixed(1)}%` : '-0%',
      remindersSent: dashboardStats.remindersSentToday || 0,
      multiplePayments: dashboardStats.multiplePaymentStudents || 0,
      avgPayments: dashboardStats.averagePaymentsPerStudent?.toFixed(1) || '0'
    };
  }, [dashboardStats]);

  // Chart data from API
  const collectionTrendData = useMemo(() => {
    return collectionTrend.map(point => ({
      month: new Date(point.date).toLocaleDateString('en-US', { month: 'short' }),
      collected: point.collectedAmount || 0,
      target: point.targetAmount || 0,
      overdue: point.overdueAmount || 0
    }));
  }, [collectionTrend]);

  const paymentMethodsData = useMemo(() => {
    return paymentMethods.map(method => ({
      name: method.displayName,
      value: method.percentage || 0,
      color: method.color || '#6b7280',
      transactions: method.transactionCount || 0,
      amount: method.totalAmount || 0
    }));
  }, [paymentMethods]);

  const overdueDistributionData = useMemo(() => {
    return overdueDistribution.map(range => ({
      range: range.range,
      count: range.studentCount || 0,
      amount: range.totalAmount || 0
    }));
  }, [overdueDistribution]);

  // Quick actions
  const quickActions = [
    { 
      icon: Send, 
      label: 'Batch Reminders', 
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      action: sendBulkReminders 
    },
    { 
      icon: FileText, 
      label: 'Generate Report', 
      color: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
      action: () => handleGenerateReport('Monthly Collection Summary')
    },
    { 
      icon: RefreshCw, 
      label: 'Refresh Data', 
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      action: handleRefresh 
    },
    { 
      icon: Download, 
      label: 'Export Excel', 
      color: 'bg-gradient-to-br from-amber-500 to-amber-600',
      action: () => handleExportData('EXCEL')
    },
    {
      icon: ArrowRight,
      label: 'View Transactions',
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
      action: () => navigate('/accountant/transactions')
    }
  ];

  // Toggle student selection
  const toggleStudentSelection = (studentId) => {
    setSelectedStudents(prev =>
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  // Toggle select all
  const toggleSelectAll = () => {
    if (selectedStudents.length === filteredStudents.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(filteredStudents.map(s => s.studentId));
    }
  };

  // Handle period change for trend chart
  const handleTrendPeriodChange = async (period) => {
    setSelectedTerm(period);
    setTrendLoading(true);
    try {
      await loadCollectionTrend(period);
    } catch (error) {
      console.error('Error changing trend period:', error);
      handleError(error);
    } finally {
      setTrendLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-blue-50/30 p-3 sm:p-4 md:p-6">
      {/* Notifications Panel - Mobile Optimized */}
      <AnimatePresence>
        {notifications.length > 0 && (
          <div className="fixed top-2 sm:top-4 right-2 sm:right-4 z-50 space-y-2 w-72 sm:w-96">
            {notifications.map(notification => (
              <NotificationToast
                key={notification.id}
                {...notification}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Header - Mobile Optimized */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-4 sm:mb-6 md:mb-8"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 md:gap-6">
          <div className="w-full sm:w-auto">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg sm:rounded-xl">
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 truncate">
                  Fee Collection
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5 truncate">
                  Track payments, send reminders
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-row items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center justify-center gap-1.5 bg-white hover:bg-gray-50 text-gray-700 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 shadow-sm disabled:opacity-50 transition-all text-xs sm:text-sm flex-1 sm:flex-initial"
            >
              <RefreshCw className={`w-3 h-3 sm:w-4 sm:h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden xs:inline">{isLoading ? 'Processing...' : 'Refresh'}</span>
              <span className="xs:hidden">{isLoading ? '...' : 'Refresh'}</span>
            </button>
            <Link
              to="/accountant"
              className="flex items-center justify-center gap-1.5 text-gray-600 hover:text-gray-900 px-3 sm:px-4 py-2 sm:py-2.5 hover:bg-white rounded-lg sm:rounded-xl border border-gray-200 transition-all text-xs sm:text-sm flex-1 sm:flex-initial"
            >
              ← <span className="hidden xs:inline">Back</span>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Quick Stats - Mobile Optimized */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4 lg:gap-5 mb-4 sm:mb-6 md:mb-8"
      >
        <StatCard
          label="Total Collected"
          value={statsLoading ? '...' : stats.totalCollected}
          icon={DollarSign}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
          trend={stats.collectionTrend}
          change={parseFloat(stats.collectionTrend)}
          isLoading={statsLoading}
        />
        <StatCard
          label="Collection Rate"
          value={statsLoading ? '...' : stats.collectionRate}
          icon={Percent}
          color="bg-gradient-to-br from-emerald-500 to-emerald-600"
          trend="+2.3%"
          change={2.3}
          isLoading={statsLoading}
        />
        <StatCard
          label="Paid Students"
          value={statsLoading ? '...' : `${stats.paidCount}/${students.length}`}
          icon={UserCheck}
          color="bg-gradient-to-br from-green-500 to-green-600"
          trend={students.length > 0 ? `${(stats.paidCount/students.length * 100).toFixed(0)}%` : '0%'}
          change={students.length > 0 ? (stats.paidCount/students.length * 100) : 0}
          isLoading={statsLoading || studentsLoading}
        />
        <StatCard
          label="Multiple Payments"
          value={statsLoading ? '...' : `${stats.multiplePayments}/${students.length}`}
          icon={Layers}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
          trend="+5.2%"
          change={5.2}
          isLoading={statsLoading || studentsLoading}
        />
      </motion.div>

      {/* Main Content Grid - Mobile Optimized */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-5 md:mb-6">
        {/* Collection Trend Chart - Mobile Optimized */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-lg border border-gray-100 relative"
        >
          <LoadingOverlay isLoading={trendLoading} message="Loading trend data..." />
          
          <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-2 mb-3 sm:mb-4 md:mb-6">
            <div>
              <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">Collection Trend</h2>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">Monthly performance vs targets</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedTerm}
                onChange={(e) => handleTrendPeriodChange(e.target.value)}
                className="border border-gray-200 rounded-lg px-2 py-1.5 text-[10px] sm:text-xs bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={trendLoading}
              >
                <option value="MONTHLY">6 Months</option>
                <option value="QUARTERLY">Quarterly</option>
                <option value="DAILY">Daily</option>
                <option value="WEEKLY">Weekly</option>
              </select>
            </div>
          </div>
          
          {!trendLoading && collectionTrendData.length > 0 ? (
            <div className="h-48 sm:h-56 md:h-64 lg:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={collectionTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#6b7280" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis 
                    stroke="#6b7280" 
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `KSh ${(value/1000000).toFixed(0)}M`}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    formatter={(value) => [`KSh ${(value/1000000).toFixed(2)}M`, 'Amount']}
                    labelStyle={{ color: '#374151', fontWeight: 600, fontSize: 12 }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: 12 }}
                  />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Area 
                    type="monotone" 
                    dataKey="collected" 
                    name="Collected"
                    stroke="#3b82f6" 
                    fill="url(#colorCollected)" 
                    strokeWidth={2}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="target" 
                    name="Target"
                    stroke="#10b981" 
                    fill="url(#colorTarget)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <defs>
                    <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            !trendLoading && (
              <div className="flex items-center justify-center h-40 sm:h-48 md:h-56 lg:h-64">
                <div className="text-center">
                  <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs sm:text-sm text-gray-500">No trend data available</p>
                </div>
              </div>
            )
          )}
        </motion.div>

        {/* Payment Methods & Overdue Distribution - Mobile Optimized */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6"
        >
          {/* Payment Methods */}
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-lg border border-gray-100 relative">
            <LoadingOverlay isLoading={paymentMethodsLoading} message="Loading payment methods..." />
            
            <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
              <h2 className="text-sm sm:text-base md:text-lg font-bold text-gray-900">Payment Methods</h2>
              <PieChartIcon className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
            </div>
            
            {!paymentMethodsLoading && paymentMethodsData.length > 0 ? (
              <div className="h-36 sm:h-40 md:h-44 lg:h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentMethodsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={window.innerWidth < 640 ? 20 : 30}
                      outerRadius={window.innerWidth < 640 ? 35 : 45}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, percent }) => window.innerWidth < 640 ? '' : `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {paymentMethodsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name, props) => [
                        `${value}% (${props.payload.transactions} txns)`,
                        name
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              !paymentMethodsLoading && (
                <div className="flex items-center justify-center h-28 sm:h-32 md:h-36">
                  <div className="text-center">
                    <PieChartIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs text-gray-500">No payment method data</p>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Overdue Distribution */}
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-lg border border-gray-100 relative">
            <LoadingOverlay isLoading={overdueLoading} message="Loading overdue data..." />
            
            <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
              <h2 className="text-sm sm:text-base md:text-lg font-bold text-gray-900">Overdue Distribution</h2>
              <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-rose-400" />
            </div>
            
            {!overdueLoading && overdueDistributionData.length > 0 ? (
              <div className="space-y-2 sm:space-y-3">
                {overdueDistributionData.map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-[10px] sm:text-xs">
                      <span className="font-medium">{item.range}</span>
                      <span className="text-gray-600">{item.count} students</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                      <div 
                        className="bg-rose-500 h-1.5 sm:h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(item.count / Math.max(...overdueDistributionData.map(d => d.count || 1)) * 100)}%` 
                        }}
                      />
                    </div>
                    <div className="text-right text-[10px] sm:text-xs text-rose-600 font-medium">
                      KSh {item.amount?.toLocaleString('en-KE') || '0'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              !overdueLoading && (
                <div className="text-center py-4 sm:py-6">
                  <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-500">No overdue data available</p>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>

      {/* Recent Payments Section - Mobile Optimized */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-lg border border-gray-100 mb-4 sm:mb-5 md:mb-6 relative"
      >
        <LoadingOverlay isLoading={recentPaymentsLoading} message="Loading recent payments..." />
        
        <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-6">
          <div>
            <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">Recent Payments</h2>
            <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">Latest fee payments received</p>
          </div>
          <Link 
            to="/accountant/transactions"
            className="text-[10px] sm:text-xs text-blue-600 hover:text-blue-800 font-medium hover:underline flex items-center gap-1"
          >
            <span className="hidden xs:inline">View All</span>
            <span className="xs:hidden">All</span>
            <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </Link>
        </div>

        {!recentPaymentsLoading && recentPayments.length > 0 ? (
          <div className="space-y-2 sm:space-y-3">
            {recentPayments.map((payment) => (
              <motion.div
                key={payment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-2 sm:p-3 md:p-4 border border-gray-100 rounded-lg sm:rounded-xl hover:bg-gray-50 hover:border-blue-200 transition-all cursor-pointer"
                onClick={() => navigate(`/accountant/transactions`)}
              >
                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                  <div className={`p-1.5 sm:p-2 rounded-lg shrink-0 ${
                    payment.paymentMethod === 'ONLINE_BANKING' ? 'bg-blue-100' :
                    payment.paymentMethod === 'CREDIT_CARD' || payment.paymentMethod === 'DEBIT_CARD' ? 'bg-emerald-100' :
                    payment.paymentMethod === 'UPI' ? 'bg-purple-100' :
                    payment.paymentMethod === 'CASH' ? 'bg-amber-100' : 'bg-gray-100'
                  }`}>
                    {payment.paymentMethod === 'ONLINE_BANKING' ? <CreditCard className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" /> :
                     payment.paymentMethod === 'CREDIT_CARD' || payment.paymentMethod === 'DEBIT_CARD' ? <Card className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" /> :
                     payment.paymentMethod === 'UPI' ? <QrCode className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" /> :
                     payment.paymentMethod === 'CASH' ? <Banknote className="w-3 h-3 sm:w-4 sm:h-4 text-amber-600" /> :
                     <FileText className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      <p className="font-medium text-xs sm:text-sm text-gray-900 truncate">{payment.studentName}</p>
                      {payment.installmentNumber && (
                        <span className="text-[8px] sm:text-[10px] bg-blue-100 text-blue-800 px-1 py-0.5 rounded">
                          Inst {payment.installmentNumber}
                        </span>
                      )}
                    </div>
                    <p className="text-[8px] sm:text-[10px] text-gray-600 truncate">
                      {payment.studentGrade} • {new Date(payment.paymentDate).toLocaleDateString('en-KE', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 sm:gap-2 ml-2 shrink-0">
                  <div className="text-right">
                    <p className="font-bold text-xs sm:text-sm text-gray-900">KSh {payment.amount?.toLocaleString('en-KE') || '0'}</p>
                    <PaymentMethodBadge method={payment.paymentMethod} />
                  </div>
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          !recentPaymentsLoading && (
            <div className="text-center py-6 sm:py-8 md:py-10">
              <CreditCard className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400 mx-auto mb-2" />
              <p className="text-xs sm:text-sm text-gray-500">No recent payments found</p>
            </div>
          )
        )}
      </motion.div>

      {/* Quick Actions - Mobile Optimized */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mb-4 sm:mb-6 md:mb-8"
      >
        <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
          <h2 className="text-sm sm:text-base md:text-lg font-bold text-gray-900">Quick Actions</h2>
          <span className="text-[10px] sm:text-xs text-gray-500">One-click operations</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.label}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 * index }}
              onClick={action.action}
              disabled={isLoading}
              className="group bg-white p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-left relative"
            >
              {isLoading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg sm:rounded-xl">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                </div>
              )}
              <div className={`${action.color} p-1.5 sm:p-2 rounded-lg w-fit mb-2 group-hover:scale-110 transition-transform`}>
                <action.icon className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
              <p className="font-semibold text-xs sm:text-sm text-gray-900">{action.label}</p>
              <p className="text-[8px] sm:text-[10px] text-gray-500 mt-0.5">Click to execute</p>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Student Fee Management - Mobile Optimized */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg border border-gray-100 overflow-hidden relative"
      >
        <LoadingOverlay isLoading={studentsLoading} message="Loading student data..." />
        
        <div className="p-3 sm:p-4 md:p-5 lg:p-6 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 sm:gap-4">
            <div>
              <h2 className="text-sm sm:text-base md:text-lg font-bold text-gray-900">Student Fee Management</h2>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">View student fee status and history</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-2 w-full lg:w-auto">
              {/* Manage Transactions Button */}
              <button
                onClick={() => navigate('/accountant/transactions')}
                className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors shadow-sm hover:shadow-md w-full sm:w-auto"
              >
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Manage Transactions</span>
              </button>
              
              <div className="flex flex-col xs:flex-row gap-2 w-full">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    className="pl-7 sm:pl-8 pr-2 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm bg-gray-50"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    disabled={studentsLoading}
                  />
                </div>
                
                {/* Filters */}
                <div className="flex gap-2">
                  <select
                    className="border border-gray-200 rounded-lg px-2 py-2 text-xs sm:text-sm bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex-1"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    disabled={studentsLoading}
                  >
                    <option value="All">All Classes</option>
                    {[...new Set(students.map(s => s.grade))].map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                  
                  <select
                    className="border border-gray-200 rounded-lg px-2 py-2 text-xs sm:text-sm bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex-1"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    disabled={studentsLoading}
                  >
                    <option value="all">All</option>
                    <option value="PAID">Paid</option>
                    <option value="PENDING">Pending</option>
                    <option value="OVERDUE">Overdue</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          {/* Selection Stats - Mobile Optimized */}
          {selectedStudents.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 p-2 sm:p-3 bg-blue-50 rounded-lg border border-blue-200"
            >
              <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
                <div className="flex flex-col xs:flex-row xs:items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <CheckSquare className="w-3 h-3 text-blue-600" />
                    <span className="text-xs font-medium text-blue-900">
                      {selectedStudents.length} student{selectedStudents.length > 1 ? 's' : ''}
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-xs text-blue-700">
                    Pending: KSh {students
                      .filter(s => selectedStudents.includes(s.studentId))
                      .reduce((sum, s) => sum + (s.pendingAmount || 0), 0)
                      .toLocaleString('en-KE')}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={sendBulkReminders}
                    className="px-2 sm:px-3 py-1 bg-blue-600 text-white text-[10px] sm:text-xs rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Send Bulk
                  </button>
                  <button
                    onClick={() => setSelectedStudents([])}
                    className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Student List - Mobile Optimized with Horizontal Scroll */}
        <div className="overflow-x-auto">
          {!studentsLoading && filteredStudents.length > 0 ? (
            <table className="w-full min-w-200 sm:min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 text-left">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <input
                        type="checkbox"
                        checked={selectedStudents.length === filteredStudents.length && filteredStudents.length > 0}
                        onChange={toggleSelectAll}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3 h-3 sm:w-4 sm:h-4"
                        disabled={studentsLoading}
                      />
                      <span className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</span>
                    </div>
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Amount Details
                  </th>
                  <th className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => {
                // Calculate payment percentage on frontend
                const paymentPercentage = calculatePaymentPercentage(student.totalFee, student.paidAmount);
                const isRecentPaymentsLoading = loadingStudentPayments[student.studentId];
                
                return (
                  <motion.tr
                    key={student.studentId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <input
                          type="checkbox"
                          checked={selectedStudents.includes(student.studentId)}
                          onChange={() => toggleStudentSelection(student.studentId)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3 h-3 sm:w-4 sm:h-4 shrink-0"
                          disabled={studentsLoading}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1 flex-wrap">
                            <p className="font-semibold text-xs sm:text-sm text-gray-900 truncate">{student.studentName}</p>
                            {student.remindersSent > 0 && (
                              <span className="text-[8px] sm:text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                {student.remindersSent} reminder{student.remindersSent > 1 ? 's' : ''}
                              </span>
                            )}
                            {student.paymentCount > 0 && (
                              <span className="text-[8px] sm:text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                {student.paymentCount} payment{student.paymentCount > 1 ? 's' : ''}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-600 truncate">{student.grade} • {student.guardianName}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Phone className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-gray-400" />
                            <span className="text-[8px] sm:text-[10px] text-gray-500 truncate">{student.contact}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3">
                      <div className="space-y-1">
                        <FeeStatusBadge status={student.feeStatus} />
                        <div className="text-[8px] sm:text-[10px] space-y-0.5">
                          <p className="text-gray-500">Due: {student.dueDate || 'N/A'}</p>
                          {student.lastPaymentDate && (
                            <p className="text-emerald-600 truncate">Last: {new Date(student.lastPaymentDate).toLocaleDateString('en-KE', {
                              day: 'numeric',
                              month: 'short'
                            })}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3">
                      <div className="space-y-1 sm:space-y-2">
                        <div className="flex justify-between text-[10px] sm:text-xs">
                          <span className="text-gray-600">Total:</span>
                          <span className="font-semibold">KSh {student.totalFee?.toLocaleString('en-KE') || '0'}</span>
                        </div>
                        <div className="flex justify-between text-[10px] sm:text-xs">
                          <span className="text-gray-600">Paid:</span>
                          <span className="font-semibold text-emerald-600">KSh {student.paidAmount?.toLocaleString('en-KE') || '0'}</span>
                        </div>
                        <div className="flex justify-between text-[10px] sm:text-xs">
                          <span className="text-gray-600">Pending:</span>
                          <span className="font-semibold text-rose-600">KSh {student.pendingAmount?.toLocaleString('en-KE') || '0'}</span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="mt-1">
                          <div className="flex justify-between text-[8px] sm:text-[10px] text-gray-500 mb-0.5">
                            <span>Progress</span>
                            <span className="font-medium">{paymentPercentage.toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1 sm:h-1.5">
                            <div 
                              className="bg-emerald-500 h-1 sm:h-1.5 rounded-full transition-all duration-500"
                              style={{ width: `${paymentPercentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3">
                      <div className="flex flex-col gap-1">
                        {/* Recent Payments Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleShowRecentPayments(student)}
                          disabled={isLoading || isRecentPaymentsLoading || student.paymentCount === 0}
                          className={`flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg transition-colors text-[10px] sm:text-xs font-medium ${
                            student.paymentCount === 0 
                              ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                              : isRecentPaymentsLoading
                              ? 'bg-indigo-50 text-indigo-500 cursor-wait'
                              : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                          }`}
                        >
                          <Clock className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${isRecentPaymentsLoading ? 'animate-pulse' : ''}`} />
                          {isRecentPaymentsLoading ? 'Loading...' : 'Recent'}
                        </motion.button>
                        
                        {/* Email Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEmailReminder(student)}
                          disabled={isLoading || student.feeStatus === 'PAID'}
                          className="flex items-center justify-center gap-1 px-2 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg transition-colors text-[10px] sm:text-xs font-medium disabled:opacity-50"
                        >
                          <Mail className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          Email
                        </motion.button>
                        
                        {/* SMS Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleSMSReminder(student)}
                          disabled={isLoading || student.feeStatus === 'PAID'}
                          className="flex items-center justify-center gap-1 px-2 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg transition-colors text-[10px] sm:text-xs font-medium disabled:opacity-50"
                        >
                          <MessageSquare className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          SMS
                        </motion.button>
                        
                        {/* Full History Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleViewAllTransactions(student)}
                          disabled={isLoading || student.paymentCount === 0}
                          className={`flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg transition-colors text-[10px] sm:text-xs font-medium ${
                            student.paymentCount === 0 
                              ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                              : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                          }`}
                        >
                          <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          History
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
              </tbody>
            </table>
          ) : (
            !studentsLoading && (
              <div className="text-center py-8 sm:py-10 md:py-12">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full mb-3">
                  <Search className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1">No students found</h3>
                <p className="text-[10px] sm:text-xs text-gray-500 max-w-md mx-auto">
                  {students.length === 0 
                    ? 'No student data available.' 
                    : 'No students match your search criteria.'}
                </p>
              </div>
            )
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default FeeCollection;