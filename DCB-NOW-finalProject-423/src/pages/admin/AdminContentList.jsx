import { useState } from 'react';
import { ArrowRight, Info, Search } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { AdminSubnav } from '../../components/AdminSubnav.jsx';

export function AdminContentList() {
  const { currentUser, companies, assets } = useWorkspace();
  const [search, setSearch] = useState('');
  const [releaseFilter, setReleaseFilter] = useState('all');
  const [visibilityFilter, setVisibilityFilter] = useState('all');

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }
  if (currentUser.role !== 'admin') {
    return <Navigate to="/admin" replace />;
  }

  const filteredCompanies = companies.filter((c) => {
    const matchesSearch =
      !search.trim() || c.companyName.toLowerCase().includes(search.toLowerCase());
    const companyAssets = assets.filter((a) => a.companyId === c.id);
    const matchesRelease =
      releaseFilter === 'all' ||
      companyAssets.some((a) => a.releaseStatus === releaseFilter);
    const matchesVis =
      visibilityFilter === 'all' ||
      companyAssets.some((a) => a.visibility === visibilityFilter);
    return matchesSearch && matchesRelease && matchesVis;
  });

  return (
    <div className="pb-12">
      <AdminSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-8">
        <header className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            Admin Hub / Private Deliveries
          </p>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Account Content
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Find a company to organize its media, set client visibility, and release approved deliverables.
          </p>
        </header>

        {/* Search & Filters */}
        <section className="space-y-2">
          <label htmlFor="search-content-companies" className="block text-xs font-medium text-[#141414] dark:text-white">
            Search companies
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40 dark:text-white/40" />
              <input
                id="search-content-companies"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by company name"
                className="w-full rounded-xl bg-white dark:bg-[#141414] border border-black/15 dark:border-white/15 pl-9 pr-4 py-2.5 text-sm"
              />
            </div>

            <select
              value={releaseFilter}
              onChange={(e) => setReleaseFilter(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-white dark:bg-[#141414] border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em]"
            >
              <option value="all">RELEASE STATUS: ALL</option>
              <option value="released">RELEASE STATUS: RELEASED</option>
              <option value="preview">RELEASE STATUS: PREVIEW</option>
            </select>

            <select
              value={visibilityFilter}
              onChange={(e) => setVisibilityFilter(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-white dark:bg-[#141414] border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em]"
            >
              <option value="all">VISIBILITY: ALL</option>
              <option value="visible">VISIBILITY: VISIBLE</option>
              <option value="hidden">VISIBILITY: HIDDEN</option>
            </select>
          </div>
        </section>

        {/* Company Collections */}
        <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
              Company collections
            </h2>
            <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/65 dark:text-white/65">
              {filteredCompanies.length} {filteredCompanies.length === 1 ? 'company' : 'companies'}
            </span>
          </div>

          <div className="divide-y divide-black/10 dark:divide-white/10">
            {filteredCompanies.map((c) => {
              const list = assets.filter((a) => a.companyId === c.id);
              const photos = list.filter((a) => a.kind === 'photo').length;
              const videos = list.filter((a) => a.kind === 'video').length;
              const websites = list.filter((a) => a.kind === 'website').length;
              const brand = list.filter((a) => a.kind === 'brand').length;
              const released = list.filter((a) => a.visibility === 'visible' && a.releaseStatus === 'released').length;
              const previews = list.filter((a) => a.visibility === 'visible' && a.releaseStatus === 'preview').length;
              const visible = list.filter((a) => a.visibility === 'visible').length;
              const hidden = list.filter((a) => a.visibility === 'hidden').length;

              return (
                <div
                  key={c.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-2xl text-[#141414] dark:text-white">{c.companyName}</h3>
                    <p className="text-[11px] text-black/50 dark:text-white/50 mt-0.5 capitalize">
                      {c.status} client · Private company collection
                    </p>
                  </div>

                  <div className="md:col-span-3">
                    <p className="text-xs font-medium text-[#141414] dark:text-white tabular-nums">
                      {list.length} assets
                    </p>
                    <p className="text-[11px] text-black/50 dark:text-white/50 mt-0.5 tabular-nums">
                      {photos} photos / {videos} videos / {websites} website / {brand} brand
                    </p>
                  </div>

                  <div className="md:col-span-3">
                    <p className="text-xs font-medium text-[#141414] dark:text-white tabular-nums">
                      {released} released · {previews} previews
                    </p>
                    <p className="text-[11px] text-black/50 dark:text-white/50 mt-0.5 tabular-nums">
                      {visible} visible · {hidden} hidden · Watermark {c.watermarkEnabled ? 'On' : 'Off'}
                    </p>
                  </div>

                  <div className="md:col-span-2 flex md:justify-end">
                    <Link
                      to={`/admin/content/${c.id}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.15em] transition-colors whitespace-nowrap"
                    >
                      Manage Content <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-black/45 dark:text-white/45 pt-2 border-t border-black/10 dark:border-white/10">
            Showing {filteredCompanies.length} of {companies.length} company collections
          </p>
        </section>

        {/* Legend Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px]">
              Released
            </span>
            <h3 className="font-serif text-2xl text-[#141414] dark:text-white">Ready to download</h3>
            <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
              Client-visible files with a download action. Final released files are unwatermarked.
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px]">
              Watermarked preview
            </span>
            <h3 className="font-serif text-2xl text-[#141414] dark:text-white">Visible for review</h3>
            <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
              The client can review a marked preview. Downloads are not made available.
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px]">
              Hidden
            </span>
            <h3 className="font-serif text-2xl text-[#141414] dark:text-white">Not shared yet</h3>
            <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
              The original and preview are withheld. The client sees only a pending delivery placeholder.
            </p>
          </div>
        </section>

        {/* Bottom Banner */}
        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex items-start gap-3">
          <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
          <div>
            <p className="text-xs font-medium text-[#141414] dark:text-white">Private by company</p>
            <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5">
              Assets are managed within a company&apos;s collection. Public featured selections are curated separately and always use watermarked previews.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
