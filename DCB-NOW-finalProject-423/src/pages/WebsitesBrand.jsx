import { useState } from 'react';
import { ArrowUpRight, CheckSquare, Image as ImageIcon, Info, Square, X } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { cn } from '../lib/utils.js';
import { useWorkspace } from '../context/WorkspaceContext.jsx';
import { WatermarkOverlay } from '../components/WatermarkedMedia.jsx';

export function WebsitesBrand() {
  const { currentUser, companies, assets } = useWorkspace();
  const [selectedIds, setSelectedIds] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }

  const company = companies.find((c) => c.id === currentUser.companyId) || companies[0];
  const websiteAsset = assets.find(
    (a) => a.companyId === company.id && a.kind === 'website' && !a.removedByClient
  );
  const brandAssets = assets.filter(
    (a) => a.companyId === company.id && a.kind === 'brand' && !a.removedByClient
  );

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-10">
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            <Link to="/your-content" className="hover:text-black dark:hover:text-white transition-colors">
              {company.companyName} / Your Content
            </Link>
            <span>/</span>
            <span>Websites &amp; Brand</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Websites &amp; Brand
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Your website updates and visual identity assets, with a clear record of what&apos;s ready and what&apos;s in review.
          </p>
        </header>

        {websiteAsset && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 flex flex-col">
              <div className="relative flex-1 min-h-[220px] rounded-2xl overflow-hidden bg-[#efeeea] dark:bg-[#181818] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-5 text-center text-[#141414]/80 dark:text-white/75">
                <div className="relative z-20">
                  <ImageIcon className="w-5 h-5 mx-auto mb-2 opacity-45" />
                  <p className="text-xs font-medium text-[#141414] dark:text-white/85">Website build preview</p>
                  <p className="text-[10px] text-black/50 dark:text-white/45 mt-1">16:9 · Landscape preview</p>
                </div>
                {websiteAsset.releaseStatus !== 'released' && company.watermarkEnabled && (
                  <WatermarkOverlay
                    label="DCB NOW / PREVIEW"
                    position="bottom-center"
                    tone="surface"
                    compact
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-3xl text-[#141414] dark:text-white">
                      {websiteAsset.title}
                    </h2>
                    <p className="text-xs text-black/55 dark:text-white/55 mt-1">
                      {websiteAsset.formatLabel}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px] text-black/70 dark:text-white/75 whitespace-nowrap">
                    {websiteAsset.releaseStatus === 'released'
                      ? 'Released'
                      : websiteAsset.visibility === 'hidden'
                      ? 'Not yet released'
                      : 'Watermarked preview'}
                  </span>
                </div>

                <p className="text-xs md:text-sm text-black/70 dark:text-white/75 leading-relaxed">
                  {websiteAsset.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors cursor-pointer"
                  >
                    Open Preview <ArrowUpRight size={13} />
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    Request an Update <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>

              <p className="text-[11px] text-black/45 dark:text-white/45">
                Review-only access · Source package not released
              </p>
            </div>
          </section>
        )}

        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
              Logo &amp; graphic assets
            </h2>
            <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/65 dark:text-white/65">
              {brandAssets.length} {brandAssets.length === 1 ? 'asset' : 'assets'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {brandAssets.map((asset) => {
              const isSelected = selectedIds.includes(asset.id);
              const isReleased = asset.visibility === 'visible' && asset.releaseStatus === 'released';
              const isHidden = asset.visibility === 'hidden' || asset.releaseStatus === 'not_released';
              const showWatermark = !isReleased && !isHidden && company.watermarkEnabled;

              return (
                <div
                  key={asset.id}
                  className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 space-y-4"
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#efeeea] dark:bg-[#181818] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-4 text-center text-[#141414]/80 dark:text-white/75">
                    <div className="relative z-20">
                      <ImageIcon className="w-5 h-5 mb-2 mx-auto opacity-45" />
                      <p className="text-xs font-medium text-[#141414] dark:text-white/85">{asset.subtitle || asset.title}</p>
                      <p className="text-[10px] text-black/50 dark:text-white/45 mt-1">16:9 · Landscape preview</p>
                    </div>
                    {showWatermark && (
                      <WatermarkOverlay
                        label="DCB NOW / PREVIEW"
                        position="bottom-center"
                        tone="surface"
                        compact
                      />
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-medium text-[#141414] dark:text-white">{asset.title}</h3>
                      <button
                        type="button"
                        onClick={() => toggleSelect(asset.id)}
                        className={cn(
                          'inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-medium transition-colors cursor-pointer',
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
                      <span className="inline-block px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px] text-black/70 dark:text-white/75">
                        {isReleased ? 'Released' : isHidden ? 'Not yet released' : 'Watermarked preview'}
                      </span>
                    </div>

                    <p className="text-[11px] text-black/50 dark:text-white/50">
                      {asset.formatLabel} ·{' '}
                      {isReleased ? 'Download ↓' : isHidden ? 'File withheld' : 'Review only'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex items-start gap-3">
          <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
          <div>
            <p className="text-xs font-medium text-[#141414] dark:text-white">
              One place for your latest version
            </p>
            <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5">
              Download actions appear only on released assets. For website changes or a new brand format, use Request an Update or contact the studio. Contracts and payment remain direct.
            </p>
          </div>
        </section>
      </div>

      {previewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-6 text-[#141414] dark:text-white space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">Staging Build · v0.2</p>
                <h3 className="font-serif text-xl">{company.companyName} Website Review</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#efeeea] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-6 text-center">
              <div className="relative z-20">
                <ImageIcon className="w-6 h-6 mx-auto text-black/45 dark:text-white/45 mb-3" />
                <p className="text-sm text-[#141414] dark:text-white/85">Interactive staging site</p>
                <p className="text-xs text-black/50 dark:text-white/50 mt-1 max-w-md">
                  Your live website preview opens directly here once a staging URL is linked by DCB NOW.
                </p>
              </div>
              <WatermarkOverlay
                label="DCB NOW / STAGING PREVIEW"
                position="center"
                tone="surface"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
