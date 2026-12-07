import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f6f3] dark:bg-[#0c0c0c] text-[#141414] dark:text-[#f5f5f5] font-sans transition-colors duration-200 relative">
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
