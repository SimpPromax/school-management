/* eslint-disable react-hooks/incompatible-library */
import React, { useMemo, useState } from 'react';
import {
  DollarSign,
  Users,
  Calendar,
  Download,
  Filter,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  CreditCard,
  Building,
  Banknote,
  Printer,
  ChevronRight,
  Bell,
  Settings,
  Eye,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';

// ✅ Isolated Table Component with Mobile Optimization
const SalaryBreakdownTable = ({ data }) => {
  const columns = useMemo(
    () => [
      {
        header: 'Category',
        accessorKey: 'category',
        cell: ({ row }) => (
          <div className="flex items-center gap-2 sm:gap-3">
            <div className={`p-1.5 sm:p-2 rounded-lg ${row.original.iconBg} ${row.original.iconColor}`}>
              {row.original.icon}
            </div>
            <div>
              <div className="font-semibold text-gray-900 text-sm sm:text-base">{row.original.category}</div>
              <div className="text-xs text-gray-500 hidden xs:block">{row.original.subtitle}</div>
            </div>
          </div>
        ),
      },
      {
        header: 'Count',
        accessorKey: 'count',
        cell: ({ row }) => (
          <div className="text-center">
            <div className="text-base sm:text-lg font-bold text-gray-900">{row.original.count}</div>
            <div className="text-xs text-gray-500 hidden xs:block">people</div>
          </div>
        ),
      },
      {
        header: 'Total',
        accessorKey: 'totalSalary',
        cell: ({ row }) => (
          <div className="text-center">
            <div className="text-sm sm:text-base font-bold text-green-700">{row.original.totalSalary}</div>
            <div className="text-xs text-gray-500 hidden xs:block">monthly</div>
          </div>
        ),
      },
      {
        header: 'Avg',
        accessorKey: 'avgPerPerson',
        cell: ({ row }) => (
          <div className="text-center">
            <div className="font-medium text-gray-900 text-sm sm:text-base">{row.original.avgPerPerson}</div>
            <div className={`text-xs flex items-center justify-center gap-1 ${row.original.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {row.original.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {row.original.change}%
            </div>
          </div>
        ),
      },
      {
        header: '',
        accessorKey: 'actions',
        cell: () => (
          <button className="flex items-center gap-1 text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium px-2 sm:px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors">
            <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">View</span>
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      {/* Mobile swipe indicator */}
      <div className="xs:hidden flex justify-end mb-1 px-2">
        <span className="text-[10px] text-gray-400 flex items-center gap-1">
          ← Swipe for more →
        </span>
      </div>
      
      {/* Horizontally scrollable table on mobile */}
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="min-w-125 xs:min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th
                    key={header.id}
                    className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="px-2 sm:px-4 md:px-6 py-2 sm:py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SalaryProcessing = () => {
  const [payrollMonth, setPayrollMonth] = useState('March 2025');
  const [selectedEmployee, setSelectedEmployee] = useState('Priya Sharma');

  const salaryBreakdown = [
    { 
      category: 'Teaching Staff', 
      subtitle: 'Faculty members',
      count: 45, 
      totalSalary: 'KSH 3.0M', 
      avgPerPerson: 'KSH 66K',
      trend: 'up',
      change: '5.2',
      icon: <Users className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    { 
      category: 'Admin Staff', 
      subtitle: 'Office & Management',
      count: 15, 
      totalSalary: 'KSH 750K', 
      avgPerPerson: 'KSH 50K',
      trend: 'stable',
      change: '0.0',
      icon: <Building className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    { 
      category: 'Support Staff', 
      subtitle: 'Maintenance & Support',
      count: 25, 
      totalSalary: 'KSH 750K', 
      avgPerPerson: 'KSH 30K',
      trend: 'down',
      change: '2.1',
      icon: <Settings className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
  ];

  const paymentMethods = [
    { 
      method: 'Bank Transfer', 
      count: 80, 
      percentage: 94, 
      totalAmount: 'KSH 4.2M',
      description: 'Direct bank deposit',
      icon: <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />,
      color: 'green'
    },
    { 
      method: 'Cheque', 
      count: 5, 
      percentage: 6, 
      totalAmount: 'KSH 300K',
      description: 'Physical cheques',
      icon: <FileText className="w-4 h-4 sm:w-5 sm:h-5" />,
      color: 'yellow'
    },
    { 
      method: 'Cash', 
      count: 0, 
      percentage: 0, 
      totalAmount: 'KSH 0',
      description: 'Not recommended',
      icon: <Banknote className="w-4 h-4 sm:w-5 sm:h-5" />,
      color: 'red'
    },
  ];

  const employees = [
    { name: 'Priya Sharma', id: 'TCH2020008', role: 'Mathematics Teacher', salary: 'KSH 75,000' },
    { name: 'Raj Patel', id: 'TCH2020015', role: 'Science Teacher', salary: 'KSH 72,000' },
    { name: 'Anita Desai', id: 'ADM2020003', role: 'Admin Manager', salary: 'KSH 55,000' },
    { name: 'Samuel Kariuki', id: 'SUP2020012', role: 'Maintenance Head', salary: 'KSH 35,000' },
  ];

  const quickActions = [
    { 
      icon: <Download className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'Generate Salary Slips', 
      subtitle: 'PDF for all employees',
      color: 'bg-blue-50 text-blue-700 hover:bg-blue-100',
      action: 'download'
    },
    { 
      icon: <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'Bank Transfer File', 
      subtitle: 'CSV for bank',
      color: 'bg-green-50 text-green-700 hover:bg-green-100',
      action: 'bank'
    },
    { 
      icon: <Printer className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'Print Cheques', 
      subtitle: '5 cheques ready',
      color: 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100',
      action: 'print'
    },
    { 
      icon: <FileText className="w-4 h-4 sm:w-5 sm:h-5" />, 
      title: 'Tax Reports', 
      subtitle: 'Monthly compliance',
      color: 'bg-purple-50 text-purple-700 hover:bg-purple-100',
      action: 'tax'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
      
      {/* Header - Mobile Optimized */}
      <div className="mb-4 sm:mb-6 md:mb-8">
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Salary Processing</h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Springfield High School</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 cursor-pointer hover:text-gray-900" />
              <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
            </div>
            <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-300 rounded-lg flex items-center gap-1.5 hover:bg-gray-50 transition-colors text-xs sm:text-sm">
              <Filter className="w-3 h-3 sm:w-4 sm:h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Payroll Status Card - Mobile Optimized */}
        <div className="bg-linear-to-r from-blue-600 to-blue-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="w-full">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg md:text-xl font-semibold">Payroll: {payrollMonth}</h2>
                  <p className="text-xs sm:text-sm text-blue-100">Processing for March 2025</p>
                </div>
              </div>
              
              {/* 2x2 grid on mobile */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
                <div className="bg-white/10 p-2 sm:p-3 rounded-lg">
                  <p className="text-[10px] sm:text-xs text-blue-200">Pay Date</p>
                  <p className="text-xs sm:text-sm font-bold">Mar 25, 2025</p>
                </div>
                <div className="bg-white/10 p-2 sm:p-3 rounded-lg">
                  <p className="text-[10px] sm:text-xs text-blue-200">Employees</p>
                  <p className="text-sm sm:text-base md:text-2xl font-bold">85</p>
                </div>
                <div className="bg-white/10 p-2 sm:p-3 rounded-lg">
                  <p className="text-[10px] sm:text-xs text-blue-200">Total</p>
                  <p className="text-sm sm:text-base md:text-2xl font-bold">KSH 4.5M</p>
                </div>
                <div className="bg-white/10 p-2 sm:p-3 rounded-lg">
                  <p className="text-[10px] sm:text-xs text-blue-200">Status</p>
                  <p className="text-xs sm:text-sm font-bold text-green-300">Processing</p>
                </div>
              </div>
            </div>

            {/* Stack on mobile */}
            <div className="flex flex-col xs:flex-row lg:flex-col items-stretch xs:items-end gap-2 mt-2 lg:mt-0">
              <select
                className="bg-white/20 border border-white/30 text-white rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                value={payrollMonth}
                onChange={e => setPayrollMonth(e.target.value)}
              >
                <option>March 2025</option>
                <option>February 2025</option>
                <option>January 2025</option>
                <option>December 2024</option>
              </select>
              <button className="bg-white text-blue-700 px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg font-semibold text-sm sm:text-base hover:bg-blue-50 transition-colors whitespace-nowrap">
                Start Processing
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid - Single column on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8">
        
        {/* Salary Breakdown */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
            <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  Salary Breakdown
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Category-wise distribution</p>
              </div>
              <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-0.5">
                Report <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>

            <SalaryBreakdownTable data={salaryBreakdown} />

            {/* Compact total card */}
            <div className="mt-4 sm:mt-5 md:mt-6 p-3 sm:p-4 md:p-5 bg-linear-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
              <div className="flex flex-row flex-wrap items-center justify-between gap-2">
                <div className="flex-1 min-w-30">
                  <p className="text-xs text-gray-600">TOTAL OUTLAY</p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-blue-700">KSH 4,500,000</p>
                  <p className="text-xs text-gray-500">85 employees</p>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-600">vs Prev</p>
                    <p className="text-sm font-bold text-green-600 flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" />
                      +2.4%
                    </p>
                  </div>
                  <div className="h-8 w-px bg-gray-300"></div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600">Budget</p>
                    <p className="text-sm font-bold">KSH 54M</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods - Mobile Optimized */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                Payment Methods
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Distribution by type</p>
            </div>
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-green-100 text-green-800 text-[10px] sm:text-xs font-medium rounded-full">
              Processing
            </span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {paymentMethods.map((method, idx) => (
              <div key={idx} className={`p-3 sm:p-4 rounded-xl border ${
                method.color === 'green' ? 'border-green-200 bg-green-50/50' :
                method.color === 'yellow' ? 'border-yellow-200 bg-yellow-50/50' : 'border-red-200 bg-red-50/50'
              }`}>
                {/* Header - stacked on smallest, row on larger mobile */}
                <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 sm:p-2 rounded-lg shrink-0 ${
                      method.color === 'green' ? 'bg-green-100 text-green-600' :
                      method.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-900">{method.method}</h3>
                      <p className="text-xs text-gray-600 hidden xs:block">{method.description}</p>
                    </div>
                  </div>
                  
                  <div className="xs:text-right flex xs:block justify-between items-center">
                    <div className="text-sm sm:text-base font-bold text-gray-900">{method.totalAmount}</div>
                    <p className="text-xs text-gray-600">{method.count} employees</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Distribution</span>
                    <span className="font-medium">{method.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                    <div
                      className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${
                        method.color === 'green' ? 'bg-green-500' :
                        method.color === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${method.percentage}%` }}
                    />
                  </div>
                </div>

                {/* Full-width button on mobile */}
                <div className="mt-3">
                  {method.method === 'Bank Transfer' && (
                    <button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white py-1.5 sm:py-2 px-3 sm:px-4 rounded-lg font-medium text-xs sm:text-sm transition-colors">
                      Generate Bank File
                    </button>
                  )}
                  {method.method === 'Cheque' && (
                    <button className="w-full sm:w-auto bg-yellow-600 hover:bg-yellow-700 text-white py-1.5 sm:py-2 px-3 sm:px-4 rounded-lg font-medium text-xs sm:text-sm transition-colors">
                      Print Cheques ({method.count})
                    </button>
                  )}
                  {method.method === 'Cash' && (
                    <button className="w-full sm:w-auto bg-gray-200 text-gray-500 py-1.5 sm:py-2 px-3 sm:px-4 rounded-lg font-medium text-xs sm:text-sm cursor-not-allowed">
                      Disabled
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Salary Slip Preview & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8">
        
        {/* Employee Selection & Preview - Mobile Optimized */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
            {/* Stack header on mobile */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5 md:mb-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  Salary Slip Preview
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">View individual slips</p>
              </div>
              
              {/* Dropdown - stacked on mobile */}
              <div className="flex flex-col xs:flex-row xs:items-center gap-1.5 xs:gap-2">
                <span className="text-xs sm:text-sm text-gray-600">Employee:</span>
                <select 
                  className="w-full xs:w-auto border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  value={selectedEmployee}
                  onChange={e => setSelectedEmployee(e.target.value)}
                >
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.name}>
                      {emp.name} ({emp.role})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Salary Slip Card - Compact */}
            <div className="p-3 sm:p-4 md:p-6 border-2 border-blue-200 rounded-xl bg-linear-to-br from-white to-blue-50">
              {/* Header */}
              <div className="flex flex-col xs:flex-row justify-between items-start gap-3 mb-4">
                <div className="w-full xs:w-auto">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg shrink-0">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 truncate">Ms. {selectedEmployee}</h3>
                      <p className="text-xs text-gray-600 truncate">ID: TCH2020008 • Math Teacher</p>
                    </div>
                  </div>
                  
                  {/* 2x2 grid on mobile */}
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div>
                      <p className="text-[10px] text-gray-500">Pay Period</p>
                      <p className="text-xs font-medium">Mar 1-31, 2025</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">Payment Date</p>
                      <p className="text-xs font-medium">Mar 25, 2025</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] text-gray-500">Bank Account</p>
                      <p className="text-xs font-medium">Equity Bank • ****1234</p>
                    </div>
                  </div>
                </div>
                
                <div className="xs:text-right w-full xs:w-auto">
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-700">KSH 65.5K</div>
                  <p className="text-[10px] sm:text-xs text-gray-600">Net Payable</p>
                </div>
              </div>

              {/* Earnings & Deductions - Side by side on medium mobile and up */}
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                {/* Earnings */}
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                    <h4 className="font-bold text-xs sm:text-sm">EARNINGS</h4>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { label: 'Basic', value: 'KSH 45K' },
                      { label: 'Housing', value: 'KSH 15K' },
                      { label: 'Travel', value: 'KSH 5K' },
                      { label: 'Extra Classes', value: 'KSH 5K' },
                      { label: 'Bonus', value: 'KSH 5K' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center p-1.5 sm:p-2 bg-green-50 rounded-lg border border-green-100">
                        <span className="text-xs text-gray-700">{item.label}</span>
                        <span className="text-xs font-bold text-green-700">{item.value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center p-1.5 sm:p-2 bg-green-100 border border-green-200 rounded-lg">
                      <span className="text-xs font-bold text-gray-900">Total</span>
                      <span className="text-xs sm:text-sm font-bold text-green-800">KSH 75K</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-red-600" />
                    <h4 className="font-bold text-xs sm:text-sm">DEDUCTIONS</h4>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { label: 'Provident Fund', value: 'KSH 4.5K' },
                      { label: 'Professional Tax', value: 'KSH 2K' },
                      { label: 'Income Tax', value: 'KSH 3K' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center p-1.5 sm:p-2 bg-red-50 rounded-lg border border-red-100">
                        <span className="text-xs text-gray-700">{item.label}</span>
                        <span className="text-xs font-bold text-red-700">{item.value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center p-1.5 sm:p-2 bg-red-100 border border-red-200 rounded-lg">
                      <span className="text-xs font-bold text-gray-900">Total</span>
                      <span className="text-xs sm:text-sm font-bold text-red-800">KSH 9.5K</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="flex flex-col xs:flex-row justify-between items-center gap-2">
                  <button className="flex items-center gap-1 text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline">
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                    Preview Full
                  </button>
                  <button className="w-full xs:w-auto flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-medium text-xs sm:text-sm transition-colors">
                    <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions - Mobile Optimized */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-1.5">
                <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                Quick Actions
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Process efficiently</p>
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                className={`w-full p-2.5 sm:p-3 md:p-4 rounded-xl border border-gray-200 flex items-center justify-between ${action.color} hover:border-blue-300 transition-all duration-200`}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-white shrink-0">
                    {action.icon}
                  </div>
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-semibold">{action.title}</p>
                    <p className="text-[10px] sm:text-xs opacity-75">{action.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              </button>
            ))}
          </div>

          {/* Deadline Warning - Compact */}
          <div className="mt-4 sm:mt-5 md:mt-6 p-3 sm:p-4 bg-linear-to-r from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-600" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-900">Payroll Deadline</p>
                <p className="text-[10px] sm:text-xs text-gray-600">Complete by:</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-base sm:text-lg md:text-xl font-bold text-yellow-700 mb-1">Mar 24, 2025</div>
              <div className="text-[10px] sm:text-xs text-gray-600 bg-white/50 py-0.5 px-2 rounded-full inline-block">
                ⏰ 3 days left
              </div>
            </div>
          </div>

          {/* Support - Compact */}
          <div className="mt-4 sm:mt-5 md:mt-6 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-2">Need help?</p>
            <div className="flex gap-2">
              <button className="flex-1 text-[10px] sm:text-xs bg-white border border-gray-300 text-gray-700 py-1.5 rounded-lg hover:bg-gray-50">
                Support
              </button>
              <button className="flex-1 text-[10px] sm:text-xs bg-blue-50 text-blue-700 py-1.5 rounded-lg hover:bg-blue-100">
                Guidelines
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation - Mobile Optimized */}
      <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              to="/accountant"
              className="flex items-center gap-1 text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium px-2 sm:px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
            >
              ← Dashboard
            </Link>
            <div className="h-3 w-px bg-gray-300 hidden sm:block"></div>
            <span className="text-[10px] sm:text-xs text-gray-600">v2.4 • Today, 11:30 AM</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-[10px] sm:text-xs text-gray-600 hover:text-gray-900 px-2 sm:px-3 py-1.5 rounded-lg hover:bg-gray-100">
              Save Draft
            </button>
            <button className="text-[10px] sm:text-xs bg-green-600 text-white px-3 sm:px-4 py-1.5 rounded-lg hover:bg-green-700">
              Finalize
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalaryProcessing;