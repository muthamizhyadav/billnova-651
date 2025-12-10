import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Footer = () => {
  const TwitterIcon = Icons?.Twitter || Icons.HelpCircle;
  const GithubIcon = Icons?.Github || Icons.HelpCircle;
  const LinkedinIcon = Icons?.Linkedin || Icons.HelpCircle;
  
  return (
    <footer className="bg-white/50 backdrop-blur-sm border-t border-white/20 mt-16">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="font-semibold text-gray-900 text-lg">BillFlow</span>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              Streamline your billing and invoicing process with our modern, intuitive platform.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-colors">
                {TwitterIcon && <TwitterIcon size={18} className="text-gray-600" />}
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-colors">
                {GithubIcon && <GithubIcon size={18} className="text-gray-600" />}
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-colors">
                {LinkedinIcon && <LinkedinIcon size={18} className="text-gray-600" />}
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link to="/features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</Link></li>
              <li><Link to="/pricing" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</Link></li>
              <li><Link to="/integrations" className="text-gray-600 hover:text-gray-900 transition-colors">Integrations</Link></li>
              <li><Link to="/api" className="text-gray-600 hover:text-gray-900 transition-colors">API</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/help" className="text-gray-600 hover:text-gray-900 transition-colors">Help Center</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact Us</Link></li>
              <li><Link to="/status" className="text-gray-600 hover:text-gray-900 transition-colors">Status</Link></li>
              <li><Link to="/docs" className="text-gray-600 hover:text-gray-900 transition-colors">Documentation</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © 2024 BillFlow. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;