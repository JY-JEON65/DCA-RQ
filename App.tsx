import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Router, Routes, Route 임포트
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
import MediaPage0 from './components/pages/MediaPage0';     // MediaPage0 임포트

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(MENU_ITEMS[0]); // 초기 상태

  const handlePageChange = useCallback((page: Page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  }, []);

  // 이 renderPage 함수는 이제 라우터가 페이지를 렌더링하므로 직접 사용되지 않습니다.
  // 하지만 MENU_ITEMS 기반의 메뉴 네비게이션을 유지하기 위해 activePage 상태는 계속 사용됩니다.
  // 따라서 주석 처리하거나 필요에 따라 제거할 수 있습니다.
  // const renderPage = () => {
  //   switch (activePage) {
  //     case 'Home':
  //       return <HomePage />;
  //     case 'Products':
  //       return <ProductsPage />;
  //     case 'Design & Construct':
  //       return <DesignConstructPage />;
  //     case 'Projects':
  //       return <ProjectsPage />;
  //     case 'CA Storage':
  //       return <CaStoragePage />;
  //     case 'Research & Development':
  //       return <ResearchPage />;
  //     case 'Storage Systems':
  //       return <StorageSystemsPage />;
  //     case 'About Us':
  //       return <AboutUsPage />;
  //     case 'Media':
  //       return <MediaPage />;
  //     default:
  //       return <HomePage />;
  //   }
  // };

   return (
    <Router> {/* Router로 전체 앱을 감싸줍니다. */}
      <div className="min-h-screen flex flex-col font-sans text-slate-800">
        {/* Header는 라우터 밖에서 모든 페이지에 표시됩니다. onNavigate는 이제 Link 컴포넌트를 사용하여 대체될 수 있습니다. */}
        <Header activePage={activePage} onNavigate={handlePageChange} />
        <main className="flex-grow">
          <Routes> {/* Routes 컴포넌트 내부에 개별 Route들을 정의합니다. */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/design-construct" element={<DesignConstructPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/ca-storage" element={<CaStoragePage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/storage-systems" element={<StorageSystemsPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/admin-media" element={<MediaPage0 />} /> {/* 새로운 관리자 미디어 페이지 경로 추가 */}
            {/* 정의되지 않은 경로에 대한 기본값 (옵션) */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;