import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const CustomerList = ({ onEdit, onView }) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchCustomers = async () => {
    //   try {
    //     const response = await fetch('/api/customers');
    //     const data = await response.json();
    //     setCustomers(data);
    //   } catch (error) {
    //     console.error("Error fetching customers:", error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchCustomers();

    // Using mock data for now
    const mockCustomers = [
      { id: 1, name: 'Acme Corp', email: 'contact@acme.com', phone: '+1-555-0123', totalRevenue: 25000, status: 'active', lastInvoice: '2024-01-15' },
      { id: 2, name: 'Tech Solutions', email: 'billing@techsol.com', phone: '+1-555-0124', totalRevenue: 18000, status: 'active', lastInvoice: '2024-01-14' },
      { id: 3, name: 'Global Industries', email: 'finance@global.com', phone: '+1-555-0125', totalRevenue: 45000, status: 'active', lastInvoice: '2024-01-10' },
      { id: 4, name: 'StartUp Inc', email: 'hello@startup.com', phone: '+1-555-0126', totalRevenue: 9500, status: 'inactive', lastInvoice: '2024-01-12' },
      { id: 5, name: 'Enterprise Ltd', email: 'accounts@enterprise.com', phone: '+1-555-0127', totalRevenue: 62000, status: 'active', lastInvoice: '2024-01-11' }
    ];
    setTimeout(() => {
      setCustomers(mockCustomers);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-amber-100 text-amber-800';
    }
  };

  const SearchIcon = Icons?.Search || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const EyeIcon = Icons?.Eye || Icons.HelpCircle;
  const EditIcon = Icons?.Edit || Icons.HelpCircle;

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {SearchIcon && <SearchIcon size={16} className="text-gray-400" />}
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Search customers..."
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredCustomers.map((customer) => (
          <div key={customer.id} className="p-4 bg-white/50 rounded-lg hover:bg-white/80 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  {UserIcon && <UserIcon size={20} className="text-blue-600" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      {MailIcon && <MailIcon size={14} />}
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {PhoneIcon && <PhoneIcon size={14} />}
                      <span>{customer.phone}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1 text-sm">
                      {DollarSignIcon && <DollarSignIcon size={14} />}
                      <span className="font-medium">${customer.totalRevenue.toLocaleString()}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                      {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                    </span>
                    <span className="text-xs text-gray-500">Last invoice: {customer.lastInvoice}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onView(customer)}
                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  {EyeIcon && <EyeIcon size={16} />}
                </button>
                <button
                  onClick={() => onEdit(customer)}
                  className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                >
                  {EditIcon && <EditIcon size={16} />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerList;