import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const InvoiceForm = ({ invoice, onClose }) => {
  const [formData, setFormData] = useState({
    customer: invoice?.customer || '',
    amount: invoice?.amount || '',
    date: invoice?.date || new Date().toISOString().split('T')[0],
    dueDate: invoice?.dueDate || '',
    description: invoice?.description || '',
    status: invoice?.status || 'pending'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to the backend API when ready.
    // const saveInvoice = async () => {
    //   try {
    //     const response = await fetch('/api/invoices', {
    //       method: invoice ? 'PUT' : 'POST',
    //       headers: { 'Content-Type': 'application/json' },
    //       body: JSON.stringify(formData)
    //     });
    //     if (response.ok) {
    //       onClose();
    //     }
    //   } catch (error) {
    //     console.error("Error saving invoice:", error);
    //   }
    // };
    // saveInvoice();
    
    // For now, just close the form
    onClose();
  };

  const XIcon = Icons?.X || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {invoice ? 'Edit Invoice' : 'Create New Invoice'}
        </h2>
        <button
          onClick={onClose}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {XIcon && <XIcon size={20} />}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                {UserIcon && <UserIcon size={16} />}
                <span>Customer</span>
              </div>
            </label>
            <input
              type="text"
              name="customer"
              value={formData.customer}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter customer name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                {DollarSignIcon && <DollarSignIcon size={16} />}
                <span>Amount</span>
              </div>
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                {CalendarIcon && <CalendarIcon size={16} />}
                <span>Invoice Date</span>
              </div>
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                {CalendarIcon && <CalendarIcon size={16} />}
                <span>Due Date</span>
              </div>
            </label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center space-x-2">
              {FileTextIcon && <FileTextIcon size={16} />}
              <span>Description</span>
            </div>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter invoice description"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md"
          >
            {invoice ? 'Update' : 'Create'} Invoice
          </button>
        </div>
      </form>
    </div>
  );
};

export default InvoiceForm;