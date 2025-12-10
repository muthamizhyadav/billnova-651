import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const BillingSettings = () => {
  const [settings, setSettings] = useState({
    defaultPaymentTerms: 30,
    lateFeeEnabled: true,
    lateFeePercentage: 5,
    taxEnabled: true,
    taxRate: 8.5,
    currency: 'USD',
    invoicePrefix: 'INV',
    autoReminders: true,
    reminderDays: 7,
    decimalPlaces: 2
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Connect to the backend API when ready.
    // try {
    //   const response = await fetch('/api/settings/billing', {
    //     method: 'PUT',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(settings)
    //   });
    //   if (response.ok) {
    //     setHasChanges(false);
    //   }
    // } catch (error) {
    //   console.error("Error saving billing settings:", error);
    // } finally {
    //   setIsSaving(false);
    // }
    
    // Simulate save for now
    setTimeout(() => {
      setIsSaving(false);
      setHasChanges(false);
    }, 1500);
  };

  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const PercentIcon = Icons?.Percent || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const HashIcon = Icons?.Hash || Icons.HelpCircle;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Billing Settings</h2>
          <p className="text-gray-600 mt-1">Configure your billing preferences and invoice settings</p>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                {ClockIcon && <ClockIcon size={16} />}
                <span>Default Payment Terms (Days)</span>
              </div>
            </label>
            <input
              type="number"
              value={settings.defaultPaymentTerms}
              onChange={(e) => handleChange('defaultPaymentTerms', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="1"
              max="365"
            />
            <p className="text-sm text-gray-500 mt-1">Number of days until payment is due</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                {DollarSignIcon && <DollarSignIcon size={16} />}
                <span>Currency</span>
              </div>
            </label>
            <select
              value={settings.currency}
              onChange={(e) => handleChange('currency', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="AUD">AUD - Australian Dollar</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                {HashIcon && <HashIcon size={16} />}
                <span>Invoice Prefix</span>
              </div>
            </label>
            <input
              type="text"
              value={settings.invoicePrefix}
              onChange={(e) => handleChange('invoicePrefix', e.target.value.toUpperCase())}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength="10"
            />
            <p className="text-sm text-gray-500 mt-1">Prefix for invoice numbers (e.g., INV)</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Decimal Places
            </label>
            <select
              value={settings.decimalPlaces}
              onChange={(e) => handleChange('decimalPlaces', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={0}>0 (123)</option>
              <option value={1}>1 (123.4)</option>
              <option value={2}>2 (123.45)</option>
            </select>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">
                <div className="flex items-center space-x-2">
                  {PercentIcon && <PercentIcon size={16} />}
                  <span>Late Fee</span>
                </div>
              </label>
              <button
                onClick={() => handleChange('lateFeeEnabled', !settings.lateFeeEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.lateFeeEnabled ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.lateFeeEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            {settings.lateFeeEnabled && (
              <input
                type="number"
                value={settings.lateFeePercentage}
                onChange={(e) => handleChange('lateFeePercentage', parseFloat(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                max="100"
                step="0.1"
              />
            )}
            <p className="text-sm text-gray-500 mt-1">Percentage charged on overdue invoices</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Tax Enabled</label>
              <button
                onClick={() => handleChange('taxEnabled', !settings.taxEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.taxEnabled ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.taxEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            {settings.taxEnabled && (
              <input
                type="number"
                value={settings.taxRate}
                onChange={(e) => handleChange('taxRate', parseFloat(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                max="100"
                step="0.1"
              />
            )}
            <p className="text-sm text-gray-500 mt-1">Tax rate applied to invoices</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">
                <div className="flex items-center space-x-2">
                  {MailIcon && <MailIcon size={16} />}
                  <span>Auto Reminders</span>
                </div>
              </label>
              <button
                onClick={() => handleChange('autoReminders', !settings.autoReminders)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.autoReminders ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.autoReminders ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            {settings.autoReminders && (
              <input
                type="number"
                value={settings.reminderDays}
                onChange={(e) => handleChange('reminderDays', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
                max="90"
              />
            )}
            <p className="text-sm text-gray-500 mt-1">Days before sending payment reminder</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingSettings;