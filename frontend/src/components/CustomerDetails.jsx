import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import BillingHistory from './BillingHistory';

const CustomerDetails = ({ customer, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const XIcon = Icons?.X || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const BuildingIcon = Icons?.Building || Icons.HelpCircle;
  const MapPinIcon = Icons?.MapPin || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-amber-100 text-amber-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Customer Details</h2>
        <button
          onClick={onClose}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {XIcon && <XIcon size={20} />}
        </button>
      </div>

      <div className="flex space-x-1 mb-6 border-b border-gray-200">
        {['overview', 'billing'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              {UserIcon && <UserIcon size={32} className="text-white" />}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{customer?.name}</h3>
              <p className="text-gray-600">{customer?.company}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${getStatusColor(customer?.status)}`}>
                {customer?.status?.charAt(0).toUpperCase() + customer?.status?.slice(1)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                {MailIcon && <MailIcon size={16} />}
                <span>Contact Information</span>
              </h4>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-gray-600">Email:</span>
                  <p className="font-medium text-gray-900">{customer?.email}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Phone:</span>
                  <p className="font-medium text-gray-900">{customer?.phone}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                {MapPinIcon && <MapPinIcon size={16} />}
                <span>Address</span>
              </h4>
              <div className="space-y-1">
                <p className="font-medium text-gray-900">{customer?.address}</p>
                <p className="text-gray-900">
                  {customer?.city}, {customer?.state} {customer?.zipCode}
                </p>
                <p className="text-gray-900">{customer?.country}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-white/50 rounded-xl">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                {DollarSignIcon && <DollarSignIcon size={20} className="text-green-600" />}
                <span className="text-2xl font-bold text-gray-900">$45,230</span>
              </div>
              <p className="text-sm text-gray-600">Total Revenue</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                {FileTextIcon && <FileTextIcon size={20} className="text-blue-600" />}
                <span className="text-2xl font-bold text-gray-900">24</span>
              </div>
              <p className="text-sm text-gray-600">Total Invoices</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                {CalendarIcon && <CalendarIcon size={20} className="text-purple-600" />}
                <span className="text-2xl font-bold text-gray-900">{customer?.lastInvoice}</span>
              </div>
              <p className="text-sm text-gray-600">Last Invoice</p>
            </div>
          </div>

          {customer?.notes && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Notes</h4>
              <p className="text-gray-700 bg-white/50 p-4 rounded-lg">{customer?.notes}</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'billing' && (
        <BillingHistory customerId={customer?.id} />
      )}
    </div>
  );
};

export default CustomerDetails;