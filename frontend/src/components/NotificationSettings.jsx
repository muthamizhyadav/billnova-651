import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const NotificationSettings = () => {
  const [notifications, setNotifications] = useState({
    email: {
      newInvoice: true,
      paymentReceived: true,
      invoiceOverdue: true,
      customerSignup: false,
      weeklyReport: true
    },
    inApp: {
      newInvoice: true,
      paymentReceived: true,
      invoiceOverdue: true,
      customerSignup: true,
      weeklyReport: false
    },
    sms: {
      paymentReceived: false,
      invoiceOverdue: true
    }
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = (channel, notification, value) => {
    setNotifications(prev => ({
      ...prev,
      [channel]: {
        ...prev[channel],
        [notification]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Connect to the backend API when ready.
    // try {
    //   const response = await fetch('/api/settings/notifications', {
    //     method: 'PUT',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(notifications)
    //   });
    //   if (response.ok) {
    //     setHasChanges(false);
    //   }
    // } catch (error) {
    //   console.error("Error saving notification settings:", error);
    // } finally {
    //   setIsSaving(false);
    // }
    
    // Simulate save for now
    setTimeout(() => {
      setIsSaving(false);
      setHasChanges(false);
    }, 1500);
  };

  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const BellIcon = Icons?.Bell || Icons.HelpCircle;
  const MessageCircleIcon = Icons?.MessageCircle || Icons.HelpCircle;
  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const UserPlusIcon = Icons?.UserPlus || Icons.HelpCircle;
  const BarChartIcon = Icons?.BarChart3 || Icons.HelpCircle;

  const notificationTypes = [
    { key: 'newInvoice', label: 'New Invoice Created', icon: FileTextIcon, color: 'text-blue-600' },
    { key: 'paymentReceived', label: 'Payment Received', icon: DollarSignIcon, color: 'text-green-600' },
    { key: 'invoiceOverdue', label: 'Invoice Overdue', icon: ClockIcon, color: 'text-red-600' },
    { key: 'customerSignup', label: 'New Customer Signup', icon: UserPlusIcon, color: 'text-purple-600' },
    { key: 'weeklyReport', label: 'Weekly Report', icon: BarChartIcon, color: 'text-amber-600' }
  ];

  const channels = [
    { key: 'email', label: 'Email', icon: MailIcon, color: 'bg-blue-100 text-blue-800' },
    { key: 'inApp', label: 'In-App', icon: BellIcon, color: 'bg-purple-100 text-purple-800' },
    { key: 'sms', label: 'SMS', icon: MessageCircleIcon, color: 'bg-green-100 text-green-800' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Notification Settings</h2>
          <p className="text-gray-600 mt-1">Choose how you want to be notified about different events</p>
        </div>
        {hasChanges && (
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md disabled:opacity-50 flex items-center space-x-2"
          >
            {isSaving && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            )}
            <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        )}
      </div>

      <div className="space-y-6">
        {channels.map((channel) => (
          <div key={channel.key} className="bg-white/50 rounded-xl p-6 border border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              {channel.icon && <channel.icon size={20} className={channel.color.split(' ')[1]} />}
              <h3 className="text-lg font-semibold text-gray-900">{channel.label} Notifications</h3>
            </div>
            
            <div className="space-y-4">
              {notificationTypes.map((notification) => (
                <div key={notification.key} className="flex items-center justify-between p-3 bg-white/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {notification.icon && <notification.icon size={16} className={notification.color} />}
                    <span className="text-gray-900">{notification.label}</span>
                  </div>
                  <button
                    onClick={() => handleToggle(channel.key, notification.key, !notifications[channel.key][notification.key])}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      notifications[channel.key][notification.key] ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                    disabled={channel.key === 'sms' && !['paymentReceived', 'invoiceOverdue'].includes(notification.key)}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications[channel.key][notification.key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Notification Preferences</h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex items-start space-x-3">
            {MailIcon && <MailIcon size={16} className="text-blue-600 mt-0.5" />}
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-gray-600">Sent to your registered email address</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            {BellIcon && <BellIcon size={16} className="text-purple-600 mt-0.5" />}
            <div>
              <p className="font-medium">In-App Notifications</p>
              <p className="text-gray-600">Appear in your dashboard when you log in</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            {MessageCircleIcon && <MessageCircleIcon size={16} className="text-green-600 mt-0.5" />}
            <div>
              <p className="font-medium">SMS Notifications</p>
              <p className="text-gray-600">Limited to payment and overdue alerts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;