import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const MetricsCards = () => {
  const [metrics, setMetrics] = useState({
    totalRevenue: 0,
    pendingInvoices: 0,
    paidInvoices: 0,
    overdueAmount: 0
  });

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchMetrics = async () => {
    //   try {
    //     const response = await fetch('/api/dashboard/metrics');
    //     const data = await response.json();
    //     setMetrics(data);
    //   } catch (error) {
    //     console.error("Error fetching metrics:", error);
    //   }
    // };
    // fetchMetrics();

    // Using mock data for now
    const mockMetrics = {
      totalRevenue: 48520.50,
      pendingInvoices: 12,
      paidInvoices: 48,
      overdueAmount: 3250.00
    };
    setTimeout(() => setMetrics(mockMetrics), 500);
  }, []);

  const MetricIcon = Icons?.DollarSign || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const CheckIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const AlertIcon = Icons?.AlertCircle || Icons.HelpCircle;

  const cards = [
    {
      title: 'Total Revenue',
      value: `$${metrics.totalRevenue.toLocaleString()}`,
      change: '+12.5%',
      icon: MetricIcon,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600'
    },
    {
      title: 'Pending Invoices',
      value: metrics.pendingInvoices,
      change: '3 new',
      icon: ClockIcon,
      color: 'bg-gradient-to-r from-amber-500 to-orange-500'
    },
    {
      title: 'Paid Invoices',
      value: metrics.paidInvoices,
      change: '+8 this week',
      icon: CheckIcon,
      color: 'bg-gradient-to-r from-green-500 to-emerald-600'
    },
    {
      title: 'Overdue Amount',
      value: `$${metrics.overdueAmount.toLocaleString()}`,
      change: '-5.2%',
      icon: AlertIcon,
      color: 'bg-gradient-to-r from-red-500 to-rose-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center`}>
              {card.icon && <card.icon size={24} className="text-white" />}
            </div>
            <span className={`text-sm font-medium ${
              card.change.startsWith('+') ? 'text-green-600' : 
              card.change.startsWith('-') ? 'text-red-600' : 'text-gray-600'
            }`}>
              {card.change}
            </span>
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
          <p className="text-2xl font-bold text-gray-900">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default MetricsCards;