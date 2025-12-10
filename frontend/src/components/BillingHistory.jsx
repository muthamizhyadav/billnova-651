import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const BillingHistory = ({ customerId }) => {
  const [billingHistory, setBillingHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchBillingHistory = async () => {
    //   try {
    //     const response = await fetch(`/api/customers/${customerId}/billing-history`);
    //     const data = await response.json();
    //     setBillingHistory(data);
    //   } catch (error) {
    //     console.error("Error fetching billing history:", error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchBillingHistory();

    // Using mock data for now
    const mockBillingHistory = [
      { id: 1, invoiceNumber: 'INV-001', date: '2024-01-15', amount: 2500.00, status: 'paid', dueDate: '2024-01-30' },
      { id: 2, invoiceNumber: 'INV-002', date: '2024-01-14', amount: 1800.00, status: 'pending', dueDate: '2024-01-29' },
      { id: 3, invoiceNumber: 'INV-003', date: '2024-01-10', amount: 3200.00, status: 'overdue', dueDate: '2024-01-25' },
      { id: 4, invoiceNumber: 'INV-004', date: '2024-01-12', amount: 950.00, status: 'paid', dueDate: '2024-01-27' },
      { id: 5, invoiceNumber: 'INV-005', date: '2024-01-11', amount: 4100.00, status: 'paid', dueDate: '2024-01-26' }
    ];
    setTimeout(() => {
      setBillingHistory(mockBillingHistory);
      setLoading(false);
    }, 1200);
  }, [customerId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-gray-200 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            {DollarSignIcon && <DollarSignIcon size={20} className="text-green-600" />}
            <span className="text-sm text-gray-600">Total Paid</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">$7,550</p>
        </div>
        <div className="bg-white/50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            {ClockIcon && <ClockIcon size={20} className="text-amber-600" />}
            <span className="text-sm text-gray-600">Pending</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">$1,800</p>
        </div>
        <div className="bg-white/50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            {DollarSignIcon && <DollarSignIcon size={20} className="text-red-600" />}
            <span className="text-sm text-gray-600">Overdue</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">$3,200</p>
        </div>
      </div>

      <div className="space-y-3">
        {billingHistory.map((invoice) => (
          <div key={invoice.id} className="p-4 bg-white/50 rounded-lg hover:bg-white/80 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  {FileTextIcon && <FileTextIcon size={20} className="text-blue-600" />}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{invoice.invoiceNumber}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      {CalendarIcon && <CalendarIcon size={14} />}
                      <span>{invoice.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {CalendarIcon && <CalendarIcon size={14} />}
                      <span>Due: {invoice.dueDate}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="font-semibold text-gray-900">${invoice.amount.toLocaleString()}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                  {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BillingHistory;