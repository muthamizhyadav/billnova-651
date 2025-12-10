import React from 'react';
import * as Icons from 'lucide-react';

const QuickActions = () => {
  const actions = [
    {
      title: 'Create Invoice',
      description: 'Generate new invoice',
      icon: 'FilePlus',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Add Customer',
      description: 'Register new client',
      icon: 'UserPlus',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Send Reminder',
      description: 'Follow up on payments',
      icon: 'Mail',
      color: 'bg-amber-500 hover:bg-amber-600'
    },
    {
      title: 'View Reports',
      description: 'Check analytics',
      icon: 'BarChart3',
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
      
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => {
          const DynamicIcon = Icons?.[action.icon] || Icons.HelpCircle;
          return (
            <button
              key={index}
              className={`p-4 rounded-xl ${action.color} text-white transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl`}
            >
              <div className="flex flex-col items-center space-y-2">
                {DynamicIcon && <DynamicIcon size={24} />}
                <span className="text-sm font-medium">{action.title}</span>
              </div>
            </button>
          );
        })}
      </div>
      
      <div className="mt-6 pt-6 border-t border-white/20">
        <button className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg">
          View All Actions
        </button>
      </div>
    </div>
  );
};

export default QuickActions;