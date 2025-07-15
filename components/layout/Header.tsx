import React from 'react';
import { Page, MENU_ITEMS } from '../../types';

interface HeaderProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate('Home')}
          >
            {/* Logo Image */}
            <img src="/image0.png" alt="Logo" className="w-12 h-12 mr-2" />
            
            {/* Text */}
            <span className="text-2xl font-bold text-green-600">CaF</span>
            <span className="text-2xl font-light text-slate-700 ml-2">AI Agent Platform</span>
          </div>
          <nav className="hidden md:flex items-center space-x-3 lg:space-x-5">
            {MENU_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => onNavigate(item)}
                className={`text-sm font-medium transition-colors duration-200 ease-in-out px-3 py-2 rounded-md ${
                  activePage === item
                    ? 'text-red-600 bg-red-50'
                    : 'text-slate-600 hover:text-red-600 hover:bg-red-50'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="md:hidden">
            {/* Mobile menu button can be added here */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
