import { useState } from 'react';
import { CheckSquare, Info, Minus, Plus, Search, Square } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { cn } from '../../lib/utils.js';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { AdminSubnav } from '../../components/AdminSubnav.jsx';
import { WatermarkedMedia } from '../../components/WatermarkedMedia.jsx';

export function AdminFeatured() {
  const { currentUser, featuredPhotos, toggleFeaturedPhoto, saveFeaturedCollection } =
    useWorkspace();

  const [search, setSearch] = useState('');
  const [accountFilter, setAccountFilter] = useState('all');
  const [selectedCandidateIds, setSelectedCandidateIds] = useState([]);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }
  if (currentUser.role !== 'admin') {
    return <Navigate to="/admin" replace />;
  }

  const published = featuredPhotos.filter((p) => p.published);
  const candidates = featuredPhotos.filter((p) => {
    if (p.published) return false;
    const matchesSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.sourceAccount.toLowerCase().includes(search.toLowerCase()) ||
      p.capturedDate.includes(search);
    const matchesAccount = accountFilter === 'all' || p.sourceAccount === accountFilter;
    return matchesSearch && matchesAccount;
  });

  const toggleCandidateSelect = (id) => {
    setSelectedCandidateIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSaveCollection = () => {
    saveFeaturedCollection();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="pb-12">
      <AdminSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-10">
        <header className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            Admin Hub / Public Curation
          </p>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Featured Content
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Curate the photography shown on the public website. Featured selections are separate from private company deliveries.
          </p>
        </header>

        {/* Monthly Collection Header */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-6">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
              November collection
            </h2>
            <p className="text-xs text-black/55 dark:text-white/55 mt-1">
              Monthly rotation · Review selections each month; publishing remains a manual studio action.
            </p>
            {savedNotice && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-2">
                Featured collection saved and synced with Our Work &amp; Featured Content.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleSaveCollection}
            className="px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Save Featured Collection
          </button>
        </section>

        {/* Current Published Photos */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
              Current published photos
            </h2>
            <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/65 dark:text-white/65">
              {published.length} published · Watermarked public previews
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {published.map((photo) => (
              <div
                key={photo.id}
                className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 space-y-4"
              >
                <WatermarkedMedia
                  src={photo.url}
                  alt={photo.title}
                  watermarked
                  watermarkPosition="bottom-center"
                  compactWatermark
                  className="aspect-[16/10] w-full rounded-xl"
                />

                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-[#141414] dark:text-white">{photo.title}</h3>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px]">
                      Watermarked public preview
                    </span>
                  </div>
                  <p className="text-[11px] text-black/50 dark:text-white/50">
                    {photo.category} · {photo.sourceAccount} · Added date: {photo.addedDate || '—'}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleFeaturedPhoto(photo.id, false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-red-500 hover:text-red-500 cursor-pointer"
                  >
                    <Minus size={12} /> Remove From Featured
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Available Candidates */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
              Available candidates
            </h2>
            <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/65 dark:text-white/65">
              {candidates.length} available · {selectedCandidateIds.length} selected
            </span>
          </div>

          <div className="space-y-2">
            <label htmlFor="search-candidates" className="block text-xs font-medium text-[#141414] dark:text-white">
              Search by account or capture date
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40 dark:text-white/40" />
                <input
                  id="search-candidates"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Company name or date"
                  className="w-full rounded-xl bg-white dark:bg-[#141414] border border-black/15 dark:border-white/15 pl-9 pr-4 py-2.5 text-sm"
                />
              </div>

              <span className="px-4 py-2.5 rounded-full bg-white dark:bg-[#141414] border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em]">
                Category: Photography
              </span>

              <select
                value={accountFilter}
                onChange={(e) => setAccountFilter(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-white dark:bg-[#141414] border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em]"
              >
                <option value="all">ACCOUNT: ALL ACCOUNTS</option>
                <option value="Studio library">ACCOUNT: STUDIO LIBRARY</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {candidates.map((photo) => {
              const isSelected = selectedCandidateIds.includes(photo.id);
              return (
                <div
                  key={photo.id}
                  className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 space-y-4"
                >
                  <WatermarkedMedia
                    src={photo.url}
                    alt={photo.title}
                    watermarked
                    watermarkPosition="bottom-center"
                    compactWatermark
                    className="aspect-[16/10] w-full rounded-xl"
                  />

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-[#141414] dark:text-white">{photo.title}</h3>
                      <button
                        type="button"
                        onClick={() => toggleCandidateSelect(photo.id)}
                        className={cn(
                          'inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-medium cursor-pointer shrink-0',
                          isSelected
                            ? 'bg-[#efeeea] text-[#141414] border-black/40 font-semibold dark:bg-white dark:text-[#0c0c0c] dark:border-white'
                            : 'border-black/15 dark:border-white/20 text-black/70 dark:text-white/75'
                        )}
                      >
                        {isSelected ? <CheckSquare size={11} /> : <Square size={11} />}
                        <span>{isSelected ? 'Selected' : 'Select'}</span>
                      </button>
                    </div>
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px]">
                        Watermarked candidate preview
                      </span>
                    </div>
                    <p className="text-[11px] text-black/50 dark:text-white/50">
                      {photo.category} · {photo.sourceAccount} · Captured date: {photo.capturedDate}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleFeaturedPhoto(photo.id, true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-black dark:hover:border-white cursor-pointer"
                    >
                      <Plus size={12} /> Add to Featured
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Policy Banner */}
        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex items-start gap-3">
          <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
          <div>
            <p className="text-xs font-medium text-[#141414] dark:text-white">
              Public preview policy
            </p>
            <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5 leading-relaxed">
              All public featured imagery stays watermarked. Confirm permission before featuring any company content.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
