import { LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext.jsx';
import { cn } from '../lib/utils.js';

const adminTabs = [
  { label: 'OVERVIEW', path: '/admin', exact: true },
  { label: 'ACCOUNTS', path: '/admin/accounts' },
  { label: 'ACCOUNT CONTENT', path: '/admin/content' },
  { label: 'FEATURED CONTENT', path: '/admin/featured' },
];

export function AdminSubnav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { signOut } = useWorkspace();

  const handleSignOut = async () => {
    await signOut();
    navigate('/sign-in');
  };

  return (
    <div className="border-b border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-center sm:justify-between gap-3">
        <div className="flex items-center justify-self-start">
          <span className="px-3 py-1.5 rounded-full border border-black/15 dark:border-white/15 text-[11px] text-black/65 dark:text-white/65 tracking-wide whitespace-nowrap shrink-0">
            Admin only
          </span>
        </div>

        <nav
          aria-label="Admin sections"
          className="flex flex-wrap items-center justify-center gap-2 xl:gap-2.5 lg:justify-self-center"
        >
          {adminTabs.map((tab) => {
            const isActive = tab.exact
              ? pathname === tab.path
              : pathname.startsWith(tab.path);
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={cn(
                  'px-4 xl:px-5 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 border',
                  isActive
                    ? 'bg-[#efeeea] text-[#141414] border-black/40 font-semibold dark:bg-white dark:text-[#0c0c0c] dark:border-white'
                    : 'bg-white dark:bg-transparent text-black/75 dark:text-white/75 border-black/15 dark:border-white/15 hover:border-black/40 dark:hover:border-white/40'
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:justify-self-end">
          <Link
            to="/account"
            className="px-3.5 py-2 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-transparent text-[11px] font-medium uppercase tracking-[0.14em] text-black/75 dark:text-white/75 hover:border-black/40 dark:hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
          >
            Account
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent text-[11px] font-medium uppercase tracking-[0.14em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut size={12} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
