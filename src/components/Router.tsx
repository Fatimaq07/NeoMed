import React from 'react';
import { useState, useEffect } from 'react';
import App from '../App';
import AuthPage from './AuthPage';

const Router: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Simple client-side routing
  const renderPage = () => {
    switch (currentPath) {
      case '/auth':
        return <AuthPage />;
      case '/':
      default:
        return <App />;
    }
  };

  return renderPage();
};

export default Router;