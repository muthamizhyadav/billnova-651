import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PaymentMethods = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'bank', name: 'Chase Business Checking', last4: '4567', isDefault: true },
    { id: 2, type: 'card', name: 'Business Credit Card', last4: '8901', isDefault: false }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newMethod, setNewMethod] = useState({ type: 'bank', name: '', accountNumber: '', routingNumber: '' });

  const handleAddPaymentMethod = () => {
    if (newMethod.name && newMethod.accountNumber) {
      const method = {
        id: Date.now(),
        type: newMethod.type,
        name: newMethod.name,
        last4: newMethod.accountNumber.slice(-4),
        isDefault: false
      };
      setPaymentMethods([...paymentMethods, method]);
      setNewMethod({ type: 'bank', name: '', accountNumber: '', routingNumber: '' });
      setShowAddForm(false);
    }
  };

  const handleSetDefault = (id) => {
    setPaymentMethods(methods => 
      methods.map(method => ({ ...method, isDefault: method.id === id }))
    );
  };

  const handleDelete = (id) => {
    setPaymentMethods(methods => methods.filter(method => method.id !== id));
  };

  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const BuildingIcon = Icons?.Building || Icons.HelpCircle;
  const PlusIcon = Icons?.Plus || Icons.HelpCircle;
  const TrashIcon = Icons?.Trash2 || Icons.HelpCircle;
  const CheckIcon = Icons?.Check || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Payment Methods</h2>
          <p className="text-gray-600 mt-1">Manage your payment and payout methods</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md flex items-center space-x-2"
        >
          {PlusIcon && <PlusIcon size={16} />}
          <span>Add Method</span>
        </button>
      </div>

      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <div key={method.id} className="p-4 bg-white/50 rounded-lg border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  {method.type === 'card' ? (
                    CreditCardIcon && <CreditCardIcon size={20} className="text-blue-600" />
                  ) : (
                    BuildingIcon && <BuildingIcon size={20} className="text-blue-600" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{method.name}</h3>
                  <p className="text-sm text-gray-600">
                    {method.type === 'card' ? 'Card' : 'Bank Account'} ending in {method.last4}
                  </p>
                  {method.isDefault && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                      {CheckIcon && <CheckIcon size={12} className="mr-1" />}
                      Default
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {!method.isDefault && (
                  <button
                    onClick={() => handleSetDefault(method.id)}
                    className="px-3 py-1 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    Set as Default
                  </button>
                )}
                <button
                  onClick={() => handleDelete(method.id)}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  {TrashIcon && <TrashIcon size={16} />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add Payment Method</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {XIcon && <XIcon size={20} />}
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={newMethod.type}
                  onChange={(e) => setNewMethod({ ...newMethod, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="bank">Bank Account</option>
                  <option value="card">Credit Card</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newMethod.name}
                  onChange={(e) => setNewMethod({ ...newMethod, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Business Checking"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {newMethod.type === 'bank' ? 'Account Number' : 'Card Number'}
                </label>
                <input
                  type="text"
                  value={newMethod.accountNumber}
                  onChange={(e) => setNewMethod({ ...newMethod, accountNumber: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={newMethod.type === 'bank' ? '1234567890' : '1234 5678 9012 3456'}
                />
              </div>

              {newMethod.type === 'bank' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Routing Number</label>
                  <input
                    type="text"
                    value={newMethod.routingNumber}
                    onChange={(e) => setNewMethod({ ...newMethod, routingNumber: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="123456789"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPaymentMethod}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md"
              >
                Add Method
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentMethods;