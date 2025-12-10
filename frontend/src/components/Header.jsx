import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  const navigation = [
    { name: 'Dashboard', path: '/' },
    { name: 'Invoices', path: '/invoices' },
    { name: 'Customers', path: '/customers' },
    { name: 'Reports', path: '/reports' },
    { name: 'Settings', path: '/settings' }
  ];
  
  const ProfileIcon = Icons?.User || Icons.HelpCircle;
  const BellIcon = Icons?.Bell || Icons.HelpCircle;
  
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="font-semibold text-gray-900">BillFlow</span>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              {navigation.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              {BellIcon && <BellIcon size={20} className="text-gray-600" />}
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              {ProfileIcon && <ProfileIcon size={20} className="text-gray-600" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;