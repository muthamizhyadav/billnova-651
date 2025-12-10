import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const InvoiceStatusChart = ({ data }) => {
  const [hoveredSegment, setHoveredSegment] = useState(null);

  const total = data ? data.paid + data.pending + data.overdue : 0;
  const paidPercentage = total > 0 ? (data.paid / total) * 100 : 0;
  const pendingPercentage = total > 0 ? (data.pending / total) * 100 : 0;
  const overduePercentage = total > 0 ? (data.overdue / total) * 100 : 0;

  const PieChartIcon = Icons?.PieChart || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const AlertCircleIcon = Icons?.AlertCircle || Icons.HelpCircle;

  const segments = [
    { label: 'Paid', value: data?.paid || 0, percentage: paidPercentage, color: 'bg-green-500', icon: CheckCircleIcon },
    { label: 'Pending', value: data?.pending || 0, percentage: pendingPercentage, color: 'bg-amber-500', icon: ClockIcon },
    { label: 'Overdue', value: data?.overdue || 0, percentage: overduePercentage, color: 'bg-red-500', icon: AlertCircleIcon }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {PieChartIcon && <PieChartIcon size={20} className="text-purple-600" />}
          <span className="text-sm text-gray-600">Invoice Status</span>
        </div>
        <span className="text-sm font-medium text-gray-900">
          {total} Total
        </span>
      </div>

      <div className="relative w-48 h-48 mx-auto">
        <div className="w-full h-full rounded-full overflow-hidden shadow-lg">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(
                #10b981 0deg ${paidPercentage * 3.6}deg,
                #f59e0b ${paidPercentage * 3.6}deg ${(paidPercentage + pendingPercentage) * 3.6}deg,
                #ef4444 ${(paidPercentage + pendingPercentage) * 3.6}deg 360deg
              )`
            }}
          />
          <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{total}</p>
              <p className="text-xs text-gray-600">Invoices</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {segments.map((segment, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 bg-white/50 rounded-lg hover:bg-white/80 transition-colors cursor-pointer"
            onMouseEnter={() => setHoveredSegment(index)}
            onMouseLeave={() => setHoveredSegment(null)}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-4 h-4 rounded-full ${segment.color}`}></div>
              {segment.icon && <segment.icon size={16} className="text-gray-600" />}
              <span className="font-medium text-gray-900">{segment.label}</span>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900">{segment.value}</p>
              <p className="text-sm text-gray-600">{segment.percentage.toFixed(1)}%</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-600">Paid Rate</p>
            <p className="text-lg font-semibold text-green-600">{paidPercentage.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-lg font-semibold text-amber-600">{pendingPercentage.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Overdue</p>
            <p className="text-lg font-semibold text-red-600">{overduePercentage.toFixed(1)}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceStatusChart;