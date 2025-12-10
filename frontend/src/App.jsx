import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '@pages/Dashboard';
import Invoices from '@pages/Invoices';
import Customers from '@pages/Customers';
import Reports from '@pages/Reports';
import Settings from '@pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/invoices" element={<Invoices />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}