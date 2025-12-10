import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const DateRangePicker = ({ startDate, endDate, onChange }) => {
  const [localStartDate, setLocalStartDate] = useState(startDate);
  const [localEndDate, setLocalEndDate] = useState(endDate);
  const [showPresets, setShowPresets] = useState(false);

  const handleStartDateChange = (e) => {
    const newStart = e.target.value;
    setLocalStartDate(newStart);
    onChange({ start: newStart, end: localEndDate });
  };

  const handleEndDateChange = (e) => {
    const newEnd = e.target.value;
    setLocalEndDate(newEnd);
    onChange({ start: localStartDate, end: newEnd });
  };

  const handlePresetClick = (preset) => {
    const today = new Date();
    let start = new Date();
    let end = new Date();

    switch (preset.value) {
      case 'today':
        start = today;
        end = today;
        break;
      case 'week':
        start.setDate(today.getDate() - 7);
        end = today;
        break;
      case 'month':
        start.setMonth(today.getMonth() - 1);
        end = today;
        break;
      case 'quarter':
        start.setMonth(today.getMonth() - 3);
        end = today;
        break;
      case 'year':
        start.setFullYear(today.getFullYear() - 1);
        end = today;
        break;
      case 'ytd':
        start = new Date(today.getFullYear(), 0, 1);
        end = today;
        break;
    }

    const formatDate = (date) => date.toISOString().split('T')[0];
    const newRange = { start: formatDate(start), end: formatDate(end) };
    
    setLocalStartDate(newRange.start);
    setLocalEndDate(newRange.end);
    onChange(newRange);
    setShowPresets(false);
  };

  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const ChevronDownIcon = Icons?.ChevronDown || Icons.HelpCircle;

  const presets = [
    { label: 'Today', value: 'today' },
    { label: 'Last 7 Days', value: 'week' },
    { label: 'Last 30 Days', value: 'month' },
    { label: 'Last Quarter', value: 'quarter' },
    { label: 'Last Year', value: 'year' },
    { label: 'Year to Date', value: 'ytd' }
  ];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Date Range</h3>
          <p className="text-sm text-gray-600">Select the period for your reports</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <button
              onClick={() => setShowPresets(!showPresets)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
            >
              {ClockIcon && <ClockIcon size={16} />}
              <span>Quick Select</span>
              {ChevronDownIcon && <ChevronDownIcon size={16} />}
            </button>
            
            {showPresets && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-10">
                {presets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => handlePresetClick(preset)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors text-sm text-gray-900"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {CalendarIcon && <CalendarIcon size={16} className="text-gray-400" />}
              </div>
              <input
                type="date"
                value={localStartDate}
                onChange={handleStartDateChange}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <span className="text-gray-500">to</span>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {CalendarIcon && <CalendarIcon size={16} className="text-gray-400" />}
              </div>
              <input
                type="date"
                value={localEndDate}
                onChange={handleEndDateChange}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/20">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Selected period:</span>
          <span className="font-medium text-gray-900">
            {new Date(localStartDate).toLocaleDateString()} - {new Date(localEndDate).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;