import { useState } from 'react';
import { ArrowRight, Info, ShieldAlert } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { AdminSubnav } from '../../components/AdminSubnav.jsx';

export function AdminOverview() {
  const {
    currentUser,
    companies,
    pendingRequests,
    assets,
    featuredPhotos,
    activities,
    signInWithDemo,
    firestoreSynced,
    syncSampleDataToFirestore,
  } = useWorkspace();

  const [syncMessage, setSyncMessage] = useState('');
  const [syncing, setSyncing] = useState(false);

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }

  if (currentUser.role !== 'admin') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-5">
        <ShieldAlert className="w-8 h-8 mx-auto text-black/50 dark:text-white/50" />
        <h1 className="font-serif text-3xl text-[#141414] dark:text-white">Admin Hub Access Only</h1>
        <p className="text-sm text-black/65 dark:text-white/65">
          You are currently signed in as a client contact ({currentUser.companyName}).
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/your-content"
            className="px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
          >
            Go to Your Content
          </Link>
          <button
            type="button"
            onClick={() => signInWithDemo('admin')}
            className="px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[11px] font-medium uppercase tracking-[0.16em] cursor-pointer"
          >
            Preview as Admin
          </button>
        </div>
      </div>
    );
  }

  const activeCompanies = companies.filter((c) => c.status === 'active');
  const totalAssets = assets.length;
  const releasedCount = assets.filter(
    (a) => a.visibility === 'visible' && a.releaseStatus === 'released'
  ).length;
  const previewCount = assets.filter(
    (a) => a.visibility === 'visible' && a.releaseStatus === 'preview'
  ).length;
  const hiddenCount = assets.filter(
    (a) => a.visibility === 'hidden' || a.releaseStatus === 'not_released'
  ).length;
  const publishedFeatured = featuredPhotos.filter((p) => p.published);

  const handleSyncToFirestore = async () => {
    setSyncing(true);
    setSyncMessage('');
    try {
      const res = await syncSampleDataToFirestore();
      if (res.ok) {
        setSyncMessage('Studio records synced to Firestore.');
      } else {
        setSyncMessage(res.error || 'Could not sync to Firestore.');
      }
    } catch {
      setSyncMessage('Unable to sync to Firestore. Check Firebase authentication and rules.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="pb-12">
      <AdminSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-10">
        <header className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            DCB NOW / Studio Operations
          </p>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Admin Hub
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Manage company access, prepare private deliveries, and curate the work shown to the public.
          </p>
        </header>

        {/* 4 KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6">
            <p className="font-serif text-4xl tabular-nums text-[#141414] dark:text-white">
              {String(activeCompanies.length).padStart(2, '0')}
            </p>
            <p className="text-xs font-medium text-[#141414] dark:text-white mt-2">
              Active {activeCompanies.length === 1 ? 'company' : 'companies'}
            </p>
            <p className="text-[11px] text-black/50 dark:text-white/50 mt-2 truncate">
              {activeCompanies.map((c) => c.companyName).join(', ') || 'None'}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6">
            <p className="font-serif text-4xl tabular-nums text-[#141414] dark:text-white">
              {String(pendingRequests.length).padStart(2, '0')}
            </p>
            <p className="text-xs font-medium text-[#141414] dark:text-white mt-2">
              Pending {pendingRequests.length === 1 ? 'request' : 'requests'}
            </p>
            <p className="text-[11px] text-black/50 dark:text-white/50 mt-2">
              {pendingRequests.length > 0 ? 'Additional company access' : 'Queue clear'}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6">
            <p className="font-serif text-4xl tabular-nums text-[#141414] dark:text-white">
              {String(totalAssets).padStart(2, '0')}
            </p>
            <p className="text-xs font-medium text-[#141414] dark:text-white mt-2">Company assets</p>
            <p className="text-[11px] text-black/50 dark:text-white/50 mt-2 tabular-nums">
              {releasedCount} released · {previewCount} previews · {hiddenCount} hidden
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6">
            <p className="font-serif text-4xl tabular-nums text-[#141414] dark:text-white">
              {String(publishedFeatured.length).padStart(2, '0')}
            </p>
            <p className="text-xs font-medium text-[#141414] dark:text-white mt-2">Featured photos</p>
            <p className="text-[11px] text-black/50 dark:text-white/50 mt-2">
              Studio library · Public previews
            </p>
          </div>
        </section>

        {/* 3 Module Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Accounts</h2>
              <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                Review the pending access request, invite contacts, and manage company details.
              </p>
            </div>
            <Link
              to="/admin/accounts"
              className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors"
            >
              Manage Accounts <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Account Content</h2>
              <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                Upload and organize Sample Studio&apos;s {totalAssets} assets. Control visibility, release, and watermarks.
              </p>
            </div>
            <Link
              to="/admin/content"
              className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors"
            >
              Manage Content <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Featured Content</h2>
              <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                Curate {publishedFeatured.length} public photo previews and prepare the next monthly rotation.
              </p>
            </div>
            <Link
              to="/admin/featured"
              className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors"
            >
              Curate Featured <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* Bottom 2-column row: Recent activity + Needs attention */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Recent activity</h2>
              <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px] text-black/65 dark:text-white/65">
                Recent updates
              </span>
            </div>

            <div className="divide-y divide-black/10 dark:divide-white/10">
              {activities.slice(0, 5).map((act) => (
                <div key={act.id} className="py-3.5">
                  <p className="text-xs md:text-sm font-medium text-[#141414] dark:text-white">
                    {act.title}
                  </p>
                  <p className="text-[11px] text-black/50 dark:text-white/50 mt-1">
                    {act.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Needs attention
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white leading-snug">
              {pendingRequests.length > 0
                ? `Review ${pendingRequests.length} access ${pendingRequests.length === 1 ? 'request' : 'requests'}.`
                : 'All requests reviewed.'}
            </h2>
            <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
              {pendingRequests.length > 0
                ? 'Check the requesting contact before inviting them to their private workspace.'
                : 'No pending access requests right now.'}
            </p>
            <Link
              to="/admin/accounts"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors"
            >
              Review Request <ArrowRight size={13} />
            </Link>
            <hr className="border-black/10 dark:border-white/10" />
            <p className="text-[11px] text-black/45 dark:text-white/45 leading-relaxed">
              Publication and file release are editorial controls. Payment and contracts are managed directly with the company.
            </p>
          </div>
        </section>

        {/* Bottom Notice */}
        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
            <div>
              <p className="text-xs font-medium text-[#141414] dark:text-white">
                {currentUser.isFirebaseSession
                  ? firestoreSynced
                    ? 'Firebase Firestore connected'
                    : 'Firebase admin signed in'
                  : 'Local workspace preview mode'}
              </p>
              <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5">
                {currentUser.isFirebaseSession
                  ? 'Verified admin updates sync directly to Cloud Firestore.'
                  : 'Changes stay in this browser while previewing without a live Firebase session.'}
              </p>
              {syncMessage && (
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1">{syncMessage}</p>
              )}
            </div>
          </div>

          {currentUser.isFirebaseSession && (
            <button
              type="button"
              disabled={syncing}
              onClick={handleSyncToFirestore}
              className="px-4 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] hover:border-black dark:hover:border-white cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              {syncing
                ? 'Syncing...'
                : firestoreSynced
                ? 'Re-sync Studio Data'
                : 'Sync Sample Data to Firestore'}
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
