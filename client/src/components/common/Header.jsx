import { NavLink } from "react-router-dom";
import { List, Package, Settings } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex justify-between w-full">
           
              <NavLink
                to="/"
                className="text-indigo-600 flex-shrink-0 flex items-center tracking-tight"
              >
                <Package className="w-8 h-8 text-indigo-600" />
                <span className="ml-2 text-xl font-bold text-gray-900 tracking-tight hidden md:block">
                  Inventry Management
                </span>
              </NavLink>
            
            <nav className="hidden sm:ml-8 sm:flex sm:space-x-8">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive
                      ? "border-indigo-500 text-gray-900"
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  }`
                }
              >
                <List className="w-5 h-5 mr-2" />
                Products
              </NavLink>
              <NavLink
                to="/manage"
                className={({ isActive }) =>
                  `inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive
                      ? "border-indigo-500 text-gray-900"
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  }`
                }
              >
                <Settings className="w-5 h-5 mr-2" />
                Manage
              </NavLink>
            </nav>
          </div>
          {/* Mobile nav could be added here if needed, but flex wrap/overflow works for this simple case */}
          <div className="sm:hidden flex items-center space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex text-sm font-medium ${
                  isActive ? "text-indigo-600" : "text-gray-500"
                }`
              }
            >
              <List className="w-5 h-5 mr-2" />
              Products
            </NavLink>
            <NavLink
              to="/manage"
              className={({ isActive }) =>
                `flex text-sm font-medium ${
                  isActive ? "text-indigo-600" : "text-gray-500"
                }`
              }
            >
              <Settings className="w-5 h-5 mr-2" />
              Manage
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
