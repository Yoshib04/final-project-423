import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from './ThemeProvider.jsx';
import { useWorkspace } from '../context/WorkspaceContext.jsx';
import { cn } from '../lib/utils.js';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { currentUser, signOut } = useWorkspace();
  const location = useLocation();
  const navigate = useNavigate();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleSignOut = async () => {
    setIsOpen(false);
    await signOut();
    navigate('/sign-in');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Work', path: '/work' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact Us', path: '/contact' },
    ...(currentUser ? [{ name: 'Your Content', path: '/your-content' }] : []),
  ];

  const isLinkActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const accountAction = currentUser
    ? currentUser.role === 'admin'
      ? { label: 'ADMIN HUB', path: '/admin' }
      : { label: currentUser.companyName.toUpperCase(), path: '/account' }
    : { label: 'SIGN IN', path: '/sign-in' };

  return (
    <nav className="fixed w-full z-50 top-0 transition-colors duration-200 bg-[#f7f6f3]/95 dark:bg-[#0c0c0c]/95 backdrop-blur-md border-b border-black/10 dark:border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-6 h-20">
          {/* Left: Brand Mark */}
          <div className="flex-shrink-0 justify-self-start">
            <Link to="/" className="flex items-center">
              <div className="relative group flex items-center justify-center w-12 h-12 border-[2px] border-black dark:border-white rounded-xl overflow-hidden transition-transform duration-200 hover:scale-[1.03]">
                <div className="absolute inset-0 bg-black dark:bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-200 ease-out" />
                <div className="relative flex flex-col items-center justify-center z-10 text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-200">
                  <span className="font-serif font-bold text-sm leading-none tracking-tight">DCB</span>
                  <span className="font-sans text-[8px] uppercase tracking-[0.25em] leading-none mt-1 font-semibold">NOW</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Center: Single-line Navigation Links */}
          <div className="hidden lg:flex items-center justify-center justify-self-center">
            <ul className="flex items-center gap-7 text-[11px] uppercase tracking-[0.16em] font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={cn(
                      'whitespace-nowrap shrink-0 transition-colors py-1',
                      isLinkActive(link.path)
                        ? 'text-black dark:text-white'
                        : 'text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white'
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Theme Toggle + Primary Account CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 justify-self-end">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 dark:border-white/15 bg-black/[0.04] dark:bg-white/[0.06] text-[11px] font-medium text-black/80 dark:text-white/85 hover:border-black/35 dark:hover:border-white/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
              <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>

            <Link
              to={accountAction.path}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-[11px] font-medium uppercase tracking-[0.15em] text-black dark:text-white transition-colors whitespace-nowrap shrink-0 max-w-[180px] truncate"
            >
              {accountAction.label}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 dark:border-white/15 bg-black/[0.04] dark:bg-white/[0.06] text-[11px] font-medium text-black/80 dark:text-white/85"
            >
              {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
              <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-black/75 dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/10 focus:outline-none transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#f7f6f3] dark:bg-[#0c0c0c] border-b border-black/10 dark:border-white/15"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block px-3 py-3 rounded-xl text-xs font-medium uppercase tracking-[0.16em] transition-colors',
                    isLinkActive(link.path)
                      ? 'text-black dark:text-white bg-black/5 dark:bg-white/10'
                      : 'text-black/65 dark:text-white/65 hover:text-black dark:hover:text-white'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              {currentUser?.role === 'admin' && (
                <Link
                  to="/account"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-xl text-xs font-medium uppercase tracking-[0.16em] text-black/65 dark:text-white/65 hover:text-black dark:hover:text-white"
                >
                  Account &amp; Session
                </Link>
              )}
              <div className="pt-3 flex flex-col gap-2">
                <Link
                  to={accountAction.path}
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-5 py-3 rounded-full border border-black/20 dark:border-white/25 text-xs font-medium uppercase tracking-[0.15em] text-black dark:text-white"
                >
                  {accountAction.label}
                </Link>
                {currentUser && (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="block w-full text-center px-5 py-3 rounded-full border border-black/15 dark:border-white/15 text-xs font-medium uppercase tracking-[0.15em] text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white cursor-pointer"
                  >
                    Sign Out
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
