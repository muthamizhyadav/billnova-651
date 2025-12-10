import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const InvoiceList = ({ onEdit, onPreview }) => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchInvoices = async () => {
    //   try {
    //     const response = await fetch('/api/invoices');
    //     const data = await response.json();
    //     setInvoices(data);
    //   } catch (error) {
    //     console.error("Error fetching invoices:", error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchInvoices();

    // Using mock data for now
    const mockInvoices = [
      { id: 1, number: 'INV-001', customer: 'Acme Corp', amount: 2500.00, status: 'paid', date: '2024-01-15', dueDate: '2024-01-30' },
      { id: 2, number: 'INV-002', customer: 'Tech Solutions', amount: 1800.00, status: 'pending', date: '2024-01-14', dueDate: '2024-01-29' },
      { id: 3, number: 'INV-003', customer: 'Global Industries', amount: 3200.00, status: 'overdue', date: '2024-01-10', dueDate: '2024-01-25' },
      { id: 4, number: 'INV-004', customer: 'StartUp Inc', amount: 950.00, status: 'paid', date: '2024-01-12', dueDate: '2024-01-27' },
      { id: 5, number: 'INV-005', customer: 'Enterprise Ltd', amount: 4100.00, status: 'pending', date: '2024-01-11', dueDate: '2024-01-26' }
    ];
    setTimeout(() => {
      setInvoices(mockInvoices);
      setLoading(false);
    }, 800);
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
  const EyeIcon = Icons?.Eye || Icons.HelpCircle;
  const EditIcon = Icons?.Edit || Icons.HelpCircle;
  const DownloadIcon = Icons?.Download || Icons.HelpCircle;

  if (loading) {
    return (
      <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Invoice</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Customer</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Date</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-white/50 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                      {FileTextIcon && <FileTextIcon size={16} className="text-blue-600" />}
                    </div>
                    <span className="font-medium text-gray-900">{invoice.number}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-900">{invoice.customer}</td>
                <td className="py-3 px-4 text-gray-600">{invoice.date}</td>
                <td className="py-3 px-4 font-semibold text-gray-900">${invoice.amount.toLocaleString()}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => onPreview(invoice)}
                      className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      {EyeIcon && <EyeIcon size={16} />}
                    </button>
                    <button
                      onClick={() => onEdit(invoice)}
                      className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    >
                      {EditIcon && <EditIcon size={16} />}
                    </button>
                    <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                      {DownloadIcon && <DownloadIcon size={16} />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceList;