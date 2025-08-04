// src/components/layout/Header.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Page, MENU_ITEMS } from '../../types';

interface HeaderProps {
  activePage: Page;
  // onNavigate: (page: Page) => void; // 더 이상 필요 없으므로 주석 처리하거나 제거
}

const Header: React.FC<HeaderProps> = ({ activePage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const getPath = (menuItem: Page): string => {
    switch (menuItem) {
      case 'Home': return '/';
      case 'Products': return '/products';
      case 'Design & Construct': return '/design-construct';
      case 'Projects': return '/projects';
      case 'CA Storage': return '/ca-storage';
      case 'Research & Development': return '/research';
      case 'Storage Systems': return '/storage-systems';
      case 'About Us': return '/about-us';
      case 'Media': return '/media';
      default: return '/';
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link
            to="/"
            className="flex items-center cursor-pointer"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {/* Logo Image */}
            <img src="/caf-website/image0.png" alt="Logo" className="w-12 h-12 mr-2" /> {/* 경로 수정 */}
            {/* Text */}
            <span className="text-2xl font-bold text-green-600">CaF</span>
            <span className="text-2xl font-light text-slate-700 ml-2">AI Agent Platform</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {MENU_ITEMS.map((item, index) => (
              <Link
                key={item}
                to={getPath(item)}
                className={`
                  font-medium transition-colors duration-200 ease-in-out
                  px-2 py-1 rounded-md
                  ${activePage === item
                    ? 'text-red-600 bg-red-50'
                    : index % 2 === 0
                      ? 'text-slate-700 bg-gray-100 hover:text-red-600 hover:bg-red-100'
                      : 'text-slate-700 bg-white hover:text-red-600 hover:bg-gray-50'
                  }
                  ${window.innerWidth < 1280 ? 'text-[0.65rem]' : 'text-xs'}
                `}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </nav>
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-slate-600 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-md p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg pb-4">
          <nav className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item}
                to={getPath(item)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ease-in-out ${
                  activePage === item
                    ? 'text-red-600 bg-red-50'
                    : 'text-slate-700 hover:text-red-600 hover:bg-red-50'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;