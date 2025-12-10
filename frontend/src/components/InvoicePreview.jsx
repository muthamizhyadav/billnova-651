import React from 'react';
import * as Icons from 'lucide-react';

const InvoicePreview = ({ invoice, onClose }) => {
  const XIcon = Icons?.X || Icons.HelpCircle;
  const DownloadIcon = Icons?.Download || Icons.HelpCircle;
  const PrintIcon = Icons?.Printer || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Invoice Preview</h2>
        <button
          onClick={onClose}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {XIcon && <XIcon size={20} />}
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>
            <p className="text-gray-600 mt-2">Invoice #: {invoice?.number}</p>
          </div>
          <div className="text-right">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-2">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <p className="font-semibold text-gray-900">BillFlow</p>
            <p className="text-sm text-gray-600">billing@billflow.com</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Bill To:</h3>
            <p className="text-gray-900">{invoice?.customer}</p>
            <p className="text-sm text-gray-600">123 Business St, City, State 12345</p>
          </div>
          <div className="text-right">
            <div className="space-y-2">
              <div>
                <span className="text-sm text-gray-600">Invoice Date:</span>
                <p className="font-medium text-gray-900">{invoice?.date}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Due Date:</span>
                <p className="font-medium text-gray-900">{invoice?.dueDate}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Status:</span>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ml-2 ${getStatusColor(invoice?.status)}`}>
                  {invoice?.status?.charAt(0).toUpperCase() + invoice?.status?.slice(1)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 text-sm font-semibold text-gray-900">Description</th>
                <th className="text-center py-3 text-sm font-semibold text-gray-900">Quantity</th>
                <th className="text-right py-3 text-sm font-semibold text-gray-900">Rate</th>
                <th className="text-right py-3 text-sm font-semibold text-gray-900">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-4 text-gray-900">{invoice?.description || 'Professional Services'}</td>
                <td className="py-4 text-center text-gray-900">1</td>
                <td className="py-4 text-right text-gray-900">${invoice?.amount?.toLocaleString()}</td>
                <td className="py-4 text-right font-semibold text-gray-900">${invoice?.amount?.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end mb-8">
          <div className="text-right space-y-2">
            <div className="flex justify-between space-x-8">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium text-gray-900">${invoice?.amount?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between space-x-8">
              <span className="text-gray-600">Tax (0%):</span>
              <span className="font-medium text-gray-900">$0.00</span>
            </div>
            <div className="flex justify-between space-x-8 text-lg font-bold border-t-2 border-gray-200 pt-2">
              <span className="text-gray-900">Total:</span>
              <span className="text-gray-900">${invoice?.amount?.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-600 text-center">
            Thank you for your business! Payment is due within 30 days.
          </p>
        </div>
      </div>

      <div className="flex justify-end space-x-4 mt-6">
        <button
          onClick={onClose}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Close
        </button>
        <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md flex items-center space-x-2">
          {MailIcon && <MailIcon size={16} />}
          <span>Send Invoice</span>
        </button>
        <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2">
          {PrintIcon && <PrintIcon size={16} />}
          <span>Print</span>
        </button>
        <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
          {DownloadIcon && <DownloadIcon size={16} />}
          <span>Download</span>
        </button>
      </div>
    </div>
  );
};

export default InvoicePreview;