import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Download, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  ChevronRight,
  Receipt,
  Calendar,
  Banknote,
  QrCode,
  Wallet
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// eslint-disable-next-line no-unused-vars
const motionObject = motion;

// Mobile-optimized Fee Component Card
const FeeComponentCard = ({ fee, index, onPayNow }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all bg-white"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{fee.component}</h3>
          <p className="text-xs text-gray-600 mt-0.5">Annual Fee Component</p>
        </div>
        <span
          className={`inline-flex px-2 py-1 text-[10px] sm:text-xs font-medium rounded-full ${
            fee.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {fee.status === 'paid' ? 'PAID ✅' : 'PENDING ⏳'}
        </span>
      </div>
      
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">Amount</p>
          <p className="text-base sm:text-lg font-bold text-gray-900">KES {fee.amount.toLocaleString('en-KE')}</p>
        </div>
        
        {fee.status === 'pending' && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onPayNow(fee)}
            className="px-4 py-2 bg-blue-600 text-white text-xs sm:text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Pay Now
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

// Desktop Fee Component Table
const FeeComponentTable = ({ feeStructure, onPayNow }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Fee Component</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Amount (KES)</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {feeStructure.map((fee, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-6 py-3 font-medium">{fee.component}</td>
              <td className="px-6 py-3">KES {fee.amount.toLocaleString('en-KE')}</td>
              <td className="px-6 py-3">
                <span
                  className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                    fee.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {fee.status === 'paid' ? 'PAID ✅' : 'PENDING ⏳'}
                </span>
              </td>
              <td className="px-6 py-3">
                {fee.status === 'pending' && (
                  <button 
                    onClick={() => onPayNow(fee)}
                    className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Pay Now
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Payment History Card
const PaymentHistoryCard = ({ payment, index }) => {
  const getStatusColor = (status) => {
    return status === 'paid' 
      ? 'bg-green-100 text-green-700 border-green-200' 
      : 'bg-red-100 text-red-700 border-red-200';
  };

  const getModeIcon = (mode) => {
    switch(mode) {
      case 'Online':
        return <CreditCard className="w-3 h-3 text-blue-600" />;
      case 'Cheque':
        return <Receipt className="w-3 h-3 text-purple-600" />;
      case 'Cash':
        return <Banknote className="w-3 h-3 text-green-600" />;
      default:
        return <Clock className="w-3 h-3 text-gray-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all bg-white"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${
            payment.status === 'paid' ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {payment.status === 'paid' 
              ? <CheckCircle className="w-4 h-4 text-green-600" />
              : <AlertTriangle className="w-4 h-4 text-red-600" />
            }
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">
              KES {payment.amount.toLocaleString('en-KE')}
            </p>
            <p className="text-xs text-gray-600">{payment.date}</p>
          </div>
        </div>
        <span className={`px-2 py-1 text-[10px] font-medium rounded-full border ${getStatusColor(payment.status)}`}>
          {payment.status === 'paid' ? 'PAID ✅' : 'DUE ⚠️'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-100">
        <div>
          <p className="text-[10px] text-gray-500">Payment Mode</p>
          <p className="text-xs font-medium flex items-center gap-1">
            {getModeIcon(payment.mode)}
            {payment.mode}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-gray-500">Receipt</p>
          {payment.receipt !== '-' ? (
            <a href="#" className="text-xs text-blue-600 hover:text-blue-800 font-medium">
              {payment.receipt}
            </a>
          ) : (
            <p className="text-xs text-gray-400">-</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Payment Summary Card - Using specific icons instead of passed prop
const PaymentSummaryCard = ({ title, value, subValue, percentage, type }) => {
  const getIconForType = () => {
    switch(type) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'due':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'total':
        return <CreditCard className="w-5 h-5 text-blue-600" />;
      default:
        return <CreditCard className="w-5 h-5 text-blue-600" />;
    }
  };

  const getColorClass = () => {
    switch(type) {
      case 'paid':
        return 'bg-green-50 text-green-600 border-green-200';
      case 'due':
        return 'bg-red-50 text-red-600 border-red-200';
      case 'total':
        return 'bg-blue-50 text-blue-600 border-blue-200';
      default:
        return 'bg-blue-50 text-blue-600 border-blue-200';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`p-4 rounded-lg border ${getColorClass()}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-2xl sm:text-3xl font-bold">{percentage || value}</p>
          <p className="text-sm text-gray-600 mt-1">{title}</p>
          {subValue && <p className="text-xs text-gray-500 mt-2">{subValue}</p>}
        </div>
        <div className="p-2 bg-white rounded-lg shadow-sm">
          {getIconForType()}
        </div>
      </div>
    </motion.div>
  );
};

// Upcoming Payment Card
const UpcomingPaymentCard = ({ title, amount, dueDate, onPayNow, onRequestExtension }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-4 bg-red-50 border border-red-200 rounded-lg hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-red-100 rounded-lg shrink-0">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-1">{title}</h3>
          <p className="text-red-700 font-bold text-lg sm:text-xl mb-1">KES {amount.toLocaleString('en-KE')}</p>
          <p className="text-xs sm:text-sm text-gray-600 mb-3">Due by {dueDate}</p>
          
          <div className="flex flex-col xs:flex-row gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onPayNow}
              className="flex-1 px-3 py-2 bg-blue-600 text-white text-xs sm:text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              Pay Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRequestExtension}
              className="flex-1 px-3 py-2 bg-white text-gray-700 text-xs sm:text-sm rounded-lg hover:bg-gray-100 transition-colors border border-gray-300"
            >
              Request Extension
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Info Card Component - Using specific icons instead of passed prop
const InfoCard = ({ type, title, children }) => {
  const getIconForType = () => {
    switch(type) {
      case 'yellow':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'green':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getColorClass = () => {
    switch(type) {
      case 'yellow':
        return 'bg-yellow-50 border-yellow-200 text-yellow-600';
      case 'green':
        return 'bg-green-50 border-green-200 text-green-600';
      default:
        return 'bg-yellow-50 border-yellow-200 text-yellow-600';
    }
  };

  return (
    <div className={`p-4 ${getColorClass()} rounded-lg border`}>
      <div className="flex items-start gap-3">
        {getIconForType()}
        <div>
          <h3 className="font-medium text-gray-900 text-sm sm:text-base mb-1">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
};

const FeePayments = () => {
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

  const feeStructure = [
    { component: 'Tuition Fee', amount: 45000, status: 'paid' },
    { component: 'Laboratory Charges', amount: 8000, status: 'paid' },
    { component: 'Library Fee', amount: 2000, status: 'paid' },
    { component: 'Sports Fee', amount: 3000, status: 'paid' },
    { component: 'Annual Function', amount: 1500, status: 'pending' },
    { component: 'Development Fund', amount: 5000, status: 'pending' },
  ];

  const paymentHistory = [
    { date: '15-Apr-24', amount: 25000, mode: 'Online', receipt: 'RCP00123', status: 'paid' },
    { date: '15-Jul-24', amount: 18000, mode: 'Cheque', receipt: 'RCP00245', status: 'paid' },
    { date: '15-Oct-24', amount: 16000, mode: 'Cash', receipt: 'RCP00367', status: 'paid' },
    { date: '15-Jan-25', amount: 5500, mode: '-', receipt: '-', status: 'due' },
  ];

  const totalPaid = feeStructure
    .filter(fee => fee.status === 'paid')
    .reduce((sum, fee) => sum + fee.amount, 0);
  
  const totalPending = feeStructure
    .filter(fee => fee.status === 'pending')
    .reduce((sum, fee) => sum + fee.amount, 0);
  
  const totalAmount = totalPaid + totalPending;
  const paidPercentage = ((totalPaid / totalAmount) * 100).toFixed(1);

  const handlePayNow = (fee) => {
    console.log('Pay now for:', fee);
  };

  const handleDownloadInvoice = () => {
    console.log('Downloading invoice...');
  };

  const handleRequestExtension = () => {
    console.log('Requesting extension...');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 space-y-4 sm:space-y-5 md:space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Fee Payments - John Smith</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-4">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-[10px] sm:text-xs text-gray-600">Student ID</p>
            <p className="text-xs sm:text-sm font-medium">STU20240025</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-[10px] sm:text-xs text-gray-600">Father's Name</p>
            <p className="text-xs sm:text-sm font-medium">Robert Smith</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-[10px] sm:text-xs text-gray-600">Contact</p>
            <p className="text-xs sm:text-sm font-medium truncate">robert.smith@email.com</p>
          </div>
        </div>
      </motion.div>

      {/* Annual Fee Structure */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 mb-4 sm:mb-6">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold">ANNUAL FEE STRUCTURE (2024-2025)</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownloadInvoice}
            className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 text-xs sm:text-sm rounded-lg hover:bg-gray-200 transition w-full xs:w-auto"
          >
            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
            Download Invoice
          </motion.button>
        </div>

        {isMobile ? (
          // Mobile: Card View
          <div className="space-y-3">
            {feeStructure.map((fee, idx) => (
              <FeeComponentCard 
                key={idx} 
                fee={fee} 
                index={idx}
                onPayNow={handlePayNow}
              />
            ))}
          </div>
        ) : (
          // Desktop: Table View
          <FeeComponentTable 
            feeStructure={feeStructure}
            onPayNow={handlePayNow}
          />
        )}

        {/* Total Summary */}
        <div className="mt-4 sm:mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-3">
            <div>
              <span className="text-sm sm:text-base font-semibold">TOTAL: KES {totalAmount.toLocaleString('en-KE')}</span>
              <p className="text-[10px] sm:text-xs text-gray-600">Annual Fee</p>
            </div>
            <div className="text-left xs:text-right">
              <span className="text-sm sm:text-base font-bold text-green-700">PAID: KES {totalPaid.toLocaleString('en-KE')}</span>
              <p className="text-[10px] sm:text-xs text-red-600">DUE: KES {totalPending.toLocaleString('en-KE')}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
        {/* Payment History */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
              <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              <span>Payment History</span>
            </h2>
            <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
              View All
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {paymentHistory.map((payment, idx) => (
              <PaymentHistoryCard key={idx} payment={payment} index={idx} />
            ))}
          </div>
        </motion.div>

        {/* Upcoming Payments */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              <span>Upcoming Payments</span>
            </h2>
            <span className="inline-flex px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
              1 pending
            </span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <UpcomingPaymentCard
              title="Next Installment Due"
              amount={5500}
              dueDate="Jan 15, 2025"
              onPayNow={() => handlePayNow({ component: 'Next Installment', amount: 5500 })}
              onRequestExtension={handleRequestExtension}
            />

            <InfoCard type="yellow" title="Late Fee Notice">
              <p className="text-xs sm:text-sm text-gray-600">
                Late fee of KES 550 will be charged after Jan 31, 2025
              </p>
            </InfoCard>

            <InfoCard type="green" title="Payment Options">
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-[10px] sm:text-xs bg-white px-2 sm:px-3 py-1 rounded-full border border-gray-200 flex items-center gap-1">
                  <QrCode className="w-3 h-3" /> Online
                </span>
                <span className="text-[10px] sm:text-xs bg-white px-2 sm:px-3 py-1 rounded-full border border-gray-200 flex items-center gap-1">
                  <Receipt className="w-3 h-3" /> Cheque
                </span>
                <span className="text-[10px] sm:text-xs bg-white px-2 sm:px-3 py-1 rounded-full border border-gray-200 flex items-center gap-1">
                  <Wallet className="w-3 h-3" /> Cash
                </span>
              </div>
            </InfoCard>
          </div>
        </motion.div>
      </div>

      {/* Payment Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-4 sm:mb-6">Payment Summary</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          <PaymentSummaryCard
            title="Fee Paid"
            percentage={`${paidPercentage}%`}
            subValue={`KES ${totalPaid.toLocaleString('en-KE')} of KES ${totalAmount.toLocaleString('en-KE')}`}
            type="paid"
          />

          <PaymentSummaryCard
            title="Fee Due"
            percentage={`${(100 - paidPercentage).toFixed(1)}%`}
            subValue={`KES ${totalPending.toLocaleString('en-KE')} remaining`}
            type="due"
          />

          <PaymentSummaryCard
            title="Total Payments"
            value={paymentHistory.length}
            subValue={`${paymentHistory.filter(p => p.status === 'paid').length} paid, ${paymentHistory.filter(p => p.status === 'due').length} pending`}
            type="total"
          />
        </div>
      </motion.div>

      {/* Back to Dashboard Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="text-center"
      >
       
      </motion.div>

      
    </div>
  );
};

export default FeePayments;