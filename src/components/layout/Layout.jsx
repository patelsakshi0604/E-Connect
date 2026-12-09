import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';
import { TopHeader } from './TopHeader';
import { MainNav } from './MainNav';
import { Footer } from '../sections/Footer';
import { AuthModal } from '../auth/AuthModal';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white px-4 py-2 rounded z-50">
        Skip to content
      </a>
      <TopHeader />
      <MainNav />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <AuthModal />
    </div>
  );
}

Layout.propTypes = { children: PropTypes.node.isRequired };
