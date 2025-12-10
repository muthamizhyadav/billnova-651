import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MetricsCards from '../components/MetricsCards';
import RecentInvoices from '../components/RecentInvoices';
import QuickActions from '../components/QuickActions';
import ActivityFeed from '../components/ActivityFeed';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your billing overview.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <MetricsCards />
            <RecentInvoices />
          </div>
          
          <div className="space-y-6">
            <QuickActions />
            <ActivityFeed />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;