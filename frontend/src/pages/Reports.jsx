import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RevenueChart from '../components/RevenueChart';
import InvoiceStatusChart from '../components/InvoiceStatusChart';
import ExportTools from '../components/ExportTools';
import DateRangePicker from '../components/DateRangePicker';

const Reports = () => {
  const [dateRange, setDateRange] = useState({ start: '2024-01-01', end: '2024-12-31' });
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchReports = async () => {
    //   try {
    //     const response = await fetch(`/api/reports?start=${dateRange.start}&end=${dateRange.end}`);
    //     const data = await response.json();
    //     setReportData(data);
    //   } catch (error) {
    //     console.error("Error fetching reports:", error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchReports();

    // Using mock data for now
    const mockData = {
      revenue: {
        monthly: [
          { month: 'Jan', amount: 45000 },
          { month: 'Feb', amount: 52000 },
          { month: 'Mar', amount: 48000 },
          { month: 'Apr', amount: 61000 },
          { month: 'May', amount: 55000 },
          { month: 'Jun', amount: 67000 }
        ],
        total: 328000
      },
      invoiceStatus: {
        paid: 156,
        pending: 28,
        overdue: 12,
        total: 196
      },
      topCustomers: [
        { name: 'Acme Corp', revenue: 85000 },
        { name: 'Global Industries', revenue: 72000 },
        { name: 'Enterprise Ltd', revenue: 65000 },
        { name: 'Tech Solutions', revenue: 48000 },
        { name: 'StartUp Inc', revenue: 32000 }
      ]
    };
    setTimeout(() => {
      setReportData(mockData);
      setLoading(false);
    }, 1500);
  }, [dateRange]);

  const handleDateRangeChange = (newRange) => {
    setDateRange(newRange);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-96 bg-gray-200 rounded-xl"></div>
              <div className="h-96 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
            <p className="text-gray-600">Financial insights and performance metrics</p>
          </div>
          <ExportTools />
        </div>

        <div className="mb-6">
          <DateRangePicker 
            startDate={dateRange.start}
            endDate={dateRange.end}
            onChange={handleDateRangeChange}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Revenue Overview</h2>
            <RevenueChart data={reportData?.revenue?.monthly} />
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Invoice Status Distribution</h2>
            <InvoiceStatusChart data={reportData?.invoiceStatus} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Customers by Revenue</h2>
            <div className="space-y-4">
              {reportData?.topCustomers?.map((customer, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{customer.name}</p>
                      <p className="text-sm text-gray-600">Customer</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${customer.revenue.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Total Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Revenue</span>
                  <span className="font-semibold text-gray-900">${reportData?.revenue?.total?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Invoices</span>
                  <span className="font-semibold text-gray-900">{reportData?.invoiceStatus?.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Paid Invoices</span>
                  <span className="font-semibold text-green-600">{reportData?.invoiceStatus?.paid}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending Invoices</span>
                  <span className="font-semibold text-amber-600">{reportData?.invoiceStatus?.pending}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Overdue Invoices</span>
                  <span className="font-semibold text-red-600">{reportData?.invoiceStatus?.overdue}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md">
                  Generate Report
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Schedule Report
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Compare Periods
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Reports;