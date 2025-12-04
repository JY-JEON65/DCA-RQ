import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
import AboutUsPage from './components/pages/AboutUsPage';
import MediaPage from './components/pages/MediaPage';
import MediaPage0 from './components/pages/MediaPage0';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(MENU_ITEMS[0]);

  const handlePageChange = useCallback((page: Page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  }, []);

  return (
    <Router basename="/caf-website"> {/* 여기를 수정했습니다. */}
      <div className="min-h-screen flex flex-col font-sans text-slate-800">
        <Header activePage={activePage} onNavigate={handlePageChange} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/design-construct" element={<DesignConstructPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/ca-storage" element={<CaStoragePage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/storage-systems" element={<StorageSystemsPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/admin-media" element={<MediaPage0 />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;