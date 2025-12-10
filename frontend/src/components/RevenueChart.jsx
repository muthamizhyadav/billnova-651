import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const RevenueChart = ({ data }) => {
  const [hoveredBar, setHoveredBar] = useState(null);

  const maxRevenue = Math.max(...(data?.map(d => d.amount) || [0]));
  const totalRevenue = data?.reduce((sum, d) => sum + d.amount, 0) || 0;

  const TrendingUpIcon = Icons?.TrendingUp || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {DollarSignIcon && <DollarSignIcon size={20} className="text-green-600" />}
          <span className="text-sm text-gray-600">Total Revenue</span>
        </div>
        <div className="flex items-center space-x-2 text-green-600">
          {TrendingUpIcon && <TrendingUpIcon size={16} />}
          <span className="text-sm font-medium">+12.5%</span>
        </div>
      </div>
      
      <div className="text-3xl font-bold text-gray-900 mb-6">
        ${totalRevenue.toLocaleString()}
      </div>

      <div className="relative h-64">
        <div className="flex items-end justify-between h-full space-x-4">
          {(data || []).map((item, index) => {
            const height = maxRevenue > 0 ? (item.amount / maxRevenue) * 100 : 0;
            return (
              <div
                key={index}
                className="flex-1 flex flex-col items-center justify-end"
                onMouseEnter={() => setHoveredBar(index)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 cursor-pointer ${
                    hoveredBar === index
                      ? 'bg-gradient-to-t from-blue-600 to-purple-600 shadow-lg'
                      : 'bg-gradient-to-t from-blue-500 to-purple-500'
                  }`}
                  style={{ height: `${height}%` }}
                >
                  {hoveredBar === index && (
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                      ${item.amount.toLocaleString()}
                    </div>
                  )}
                </div>
                <div className="mt-2 text-sm text-gray-600 font-medium">
                  {item.month}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600">Average Monthly</p>
          <p className="text-lg font-semibold text-gray-900">
            ${Math.round(totalRevenue / (data?.length || 1)).toLocaleString()}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Best Month</p>
          <p className="text-lg font-semibold text-gray-900">
            {data?.reduce((best, curr) => curr.amount > best.amount ? curr : best, data?.[0] || { month: 'N/A' })?.month}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;