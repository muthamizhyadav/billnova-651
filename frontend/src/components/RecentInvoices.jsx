import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const RecentInvoices = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchInvoices = async () => {
    //   try {
    //     const response = await fetch('/api/dashboard/recent-invoices');
    //     const data = await response.json();
    //     setInvoices(data);
    //   } catch (error) {
    //     console.error("Error fetching invoices:", error);
    //   }
    // };
    // fetchInvoices();

    // Using mock data for now
    const mockInvoices = [
      { id: 1, customer: 'Acme Corp', amount: 2500.00, status: 'paid', date: '2024-01-15' },
      { id: 2, customer: 'Tech Solutions', amount: 1800.00, status: 'pending', date: '2024-01-14' },
      { id: 3, customer: 'Global Industries', amount: 3200.00, status: 'overdue', date: '2024-01-10' },
      { id: 4, customer: 'StartUp Inc', amount: 950.00, status: 'paid', date: '2024-01-12' },
      { id: 5, customer: 'Enterprise Ltd', amount: 4100.00, status: 'pending', date: '2024-01-11' }
    ];
    setTimeout(() => setInvoices(mockInvoices), 600);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;
  const ChevronRightIcon = Icons?.ChevronRight || Icons.HelpCircle;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Recent Invoices</h2>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1">
          <span>View all</span>
          {ChevronRightIcon && <ChevronRightIcon size={16} />}
        </button>
      </div>
      
      <div className="space-y-4">
        {invoices.map((invoice) => (
          <div key={invoice.id} className="flex items-center justify-between p-4 bg-white/50 rounded-lg hover:bg-white/80 transition-colors">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                {FileTextIcon && <FileTextIcon size={20} className="text-blue-600" />}
              </div>
              <div>
                <p className="font-medium text-gray-900">{invoice.customer}</p>
                <p className="text-sm text-gray-500">{invoice.date}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="font-semibold text-gray-900">${invoice.amount.toLocaleString()}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentInvoices;