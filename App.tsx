
import React, { useState, useCallback } from 'react';
import { Page, MENU_ITEMS } from './types';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './components/pages/HomePage';
import ProductsPage from './components/pages/ProductsPage';
import DesignConstructPage from './components/pages/DesignConstructPage';
import ProjectsPage from './components/pages/ProjectsPage';
import CaStoragePage from './components/pages/CaStoragePage';
import ResearchPage from './components/pages/ResearchPage';
import StorageSystemsPage from './components/pages/StorageSystemsPage';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(MENU_ITEMS[0]);

  const handlePageChange = useCallback((page: Page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <HomePage />;
      case 'Products':
        return <ProductsPage />;
      case 'Design & Construct':
        return <DesignConstructPage />;
      case 'Projects':
        return <ProjectsPage />;
      case 'CA storage':
        return <CaStoragePage />;
      case 'Research & Development':
        return <ResearchPage />;
      case 'Storage systems':
        return <StorageSystemsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800">
      <Header activePage={activePage} onNavigate={handlePageChange} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
