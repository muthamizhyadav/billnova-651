import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BillingSettings from '../components/BillingSettings';
import PaymentMethods from '../components/PaymentMethods';
import CompanyProfile from '../components/CompanyProfile';
import NotificationSettings from '../components/NotificationSettings';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('billing');

  const tabs = [
    { id: 'billing', name: 'Billing Settings', icon: 'DollarSign' },
    { id: 'payments', name: 'Payment Methods', icon: 'CreditCard' },
    { id: 'company', name: 'Company Profile', icon: 'Building' },
    { id: 'notifications', name: 'Notifications', icon: 'Bell' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'billing':
        return <BillingSettings />;
      case 'payments':
        return <PaymentMethods />;
      case 'company':
        return <CompanyProfile />;
      case 'notifications':
        return <NotificationSettings />;
      default:
        return <BillingSettings />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Configure your billing preferences and account settings</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/4">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Settings Menu</h2>
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const IconComponent = Icons?.[tab.icon] || Icons.HelpCircle;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border border-blue-200 shadow-sm'
                          : 'text-gray-700 hover:bg-white/50 hover:text-gray-900'
                      }`}
                    >
                      {IconComponent && <IconComponent size={18} />}
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="lg:w-3/4">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              {renderContent()}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Settings;