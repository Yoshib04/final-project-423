import { ArrowRight, Info } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext.jsx';

export function Account() {
  const { currentUser, signOut } = useWorkspace();
  const navigate = useNavigate();

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/sign-in');
  };

  return (
    <div className="pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-10">
        <header className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            Your Account
          </p>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            You&apos;re signed in.
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Your company workspace is ready to explore. Review your content or manage your current session.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl text-[#141414] dark:text-white">
                  {currentUser.companyName}
                </h2>
                <p className="text-xs text-black/55 dark:text-white/55 mt-1">
                  Company account / {currentUser.email}
                </p>
              </div>
              <span className="px-3.5 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] text-black/75 dark:text-white/80">
                Active · {currentUser.role === 'admin' ? 'Admin' : 'Client'}
              </span>
            </div>

            <hr className="border-black/10 dark:border-white/10" />

            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                Your private collection
              </p>
              <p className="text-xs md:text-sm text-black/75 dark:text-white/80">
                Photography, video, website updates, and brand assets shared with this company.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/your-content"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
                >
                  Open Your Content <ArrowRight size={13} />
                </Link>
                {currentUser.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    Open Admin Hub <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-[#f7f6f3] dark:bg-[#191919] border border-black/10 dark:border-white/10 p-4 flex items-start gap-3">
              <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
              <div>
                <p className="text-xs font-medium text-[#141414] dark:text-white">Company-only access</p>
                <p className="text-[11px] text-black/55 dark:text-white/55 mt-1">
                  This account shows {currentUser.companyName}&apos;s collection, not another client&apos;s files.
                </p>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Current session
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
              Leaving the workspace?
            </h2>
            <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
              Signing out ends this session on this device. Your collection and saved photo choices remain with your account.
            </p>

            <button
              type="button"
              onClick={handleSignOut}
              className="px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors cursor-pointer"
            >
              Sign Out
            </button>

            <hr className="border-black/10 dark:border-white/10" />

            <p className="text-xs text-black/55 dark:text-white/55 leading-relaxed">
              Need to update your email or company details? Contact the studio team.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-black/20 dark:border-white/20 text-[11px] font-medium uppercase tracking-[0.15em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              Contact Us <ArrowRight size={13} />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
