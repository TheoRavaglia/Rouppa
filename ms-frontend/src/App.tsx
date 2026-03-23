import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import LoginPage from './pages/auth/login/index'
import RegisterPage from './pages/auth/register/index'
import HomePage from './pages/home/index';
import CatalogPage from './pages/catalog/index';

import { Footer } from './components/common/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState('/');

  const handleNavigation = (path: string) => {
    setCurrentPage(path);
  };

  // Render based on current page
  const renderPage = () => {
    switch (currentPage) {
      case '/':
        return (
          <HomePage
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        );
      case '/catalog':
        return (
          <CatalogPage
            isThrift={false}
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        );
      case '/thrift':
        return (
          <CatalogPage
            isThrift={true}
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        );
      case '/login':
        return (
          <LoginPage
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        );
      case '/register':
        return (
          <RegisterPage
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        );
      default:
        return (
          <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'rgb(254, 243, 213)' }}>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4" style={{ color: 'rgb(90, 29, 0)' }}>
                  Page under construction
                </h1>
                <p className="text-gray-600 mb-6">This page is being developed</p>
                <button
                  onClick={() => handleNavigation('/catalog')}
                  className="px-6 py-3 rounded-md text-white font-semibold transition hover:opacity-90"
                  style={{ backgroundColor: 'rgb(70, 38, 20)' }}
                >
                  Back to Shop
                </button>
              </div>
            </div>
            <Footer onNavigate={handleNavigation} />
          </div>
        );
    }
  };

  return (
    <AuthProvider>
      {renderPage()}
    </AuthProvider>
  );
}