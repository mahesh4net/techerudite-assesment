import { Package, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center sm:justify-start text-gray-500">
            <Package className="w-5 h-5 text-indigo-500" />
            <span className="ml-2 text-sm font-semibold text-gray-700">Inventry Management</span>
          </div>

          {/* Built with love */}
          <div className="flex items-center justify-center text-sm text-gray-400">
            Built with <Heart className="w-3.5 h-3.5 mx-1 text-red-400 fill-red-400" /> by{' '}
            <a
              href="https://github.com/mahesh4net"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
            >
              mahesh4net
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-gray-400 sm:text-right">
            &copy; {new Date().getFullYear()} Inventry Management. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
