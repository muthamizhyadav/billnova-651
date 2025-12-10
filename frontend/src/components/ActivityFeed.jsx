import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const ActivityFeed = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchActivities = async () => {
    //   try {
    //     const response = await fetch('/api/dashboard/activities');
    //     const data = await response.json();
    //     setActivities(data);
    //   } catch (error) {
    //     console.error("Error fetching activities:", error);
    //   }
    // };
    // fetchActivities();

    // Using mock data for now
    const mockActivities = [
      { id: 1, type: 'invoice_paid', description: 'Invoice #1234 was paid by Acme Corp', time: '2 hours ago', icon: 'CheckCircle' },
      { id: 2, type: 'customer_added', description: 'New customer Tech Solutions registered', time: '4 hours ago', icon: 'UserPlus' },
      { id: 3, type: 'invoice_overdue', description: 'Invoice #5678 is now overdue', time: '1 day ago', icon: 'AlertCircle' },
      { id: 4, type: 'payment_reminder', description: 'Payment reminder sent to Global Industries', time: '2 days ago', icon: 'Mail' },
      { id: 5, type: 'invoice_created', description: 'New invoice #9012 created for StartUp Inc', time: '3 days ago', icon: 'FilePlus' }
    ];
    setTimeout(() => setActivities(mockActivities), 700);
  }, []);

  const getActivityColor = (type) => {
    switch (type) {
      case 'invoice_paid': return 'bg-green-100 text-green-600';
      case 'customer_added': return 'bg-blue-100 text-blue-600';
      case 'invoice_overdue': return 'bg-red-100 text-red-600';
      case 'payment_reminder': return 'bg-amber-100 text-amber-600';
      case 'invoice_created': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          View all
        </button>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity) => {
          const DynamicIcon = Icons?.[activity.icon] || Icons.HelpCircle;
          return (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/50 transition-colors">
              <div className={`w-8 h-8 ${getActivityColor(activity.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
                {DynamicIcon && <DynamicIcon size={16} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityFeed;