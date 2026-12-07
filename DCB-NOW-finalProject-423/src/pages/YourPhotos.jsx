import { useState } from 'react';
import { CheckSquare, Download, Heart, Info, Square, X } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { cn } from '../lib/utils.js';
import { useWorkspace } from '../context/WorkspaceContext.jsx';
import { WatermarkedMedia } from '../components/WatermarkedMedia.jsx';

export function YourPhotos() {
  const {
    currentUser,
    companies,
    assets,
    toggleAssetFavorite,
    setAssetsFavorited,
    removeAssetsFromClientCollection,
  } = useWorkspace();

  const [filter, setFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);
  const [confirmRemoveOpen, setConfirmRemoveOpen] = useState(false);
  const [lightboxAsset, setLightboxAsset] = useState(null);

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }

  const company = companies.find((c) => c.id === currentUser.companyId) || companies[0];
  const companyPhotos = assets.filter(
    (a) => a.companyId === company.id && a.kind === 'photo' && !a.removedByClient
  );

  const favoritesCount = companyPhotos.filter((p) => p.favorited).length;
  const releasedCount = companyPhotos.filter(
    (p) => p.visibility === 'visible' && p.releaseStatus === 'released'
  ).length;
  const previewsCount = companyPhotos.filter(
    (p) => p.visibility === 'visible' && p.releaseStatus === 'preview'
  ).length;

  const filteredPhotos = companyPhotos.filter((p) => {
    if (filter === 'favorites') return p.favorited;
    if (filter === 'released') return p.visibility === 'visible' && p.releaseStatus === 'released';
    if (filter === 'previews') return p.visibility === 'visible' && p.releaseStatus === 'preview';
    return true;
  });

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedAssets = companyPhotos.filter((p) => selectedIds.includes(p.id));
  const selectedReleasedAssets = selectedAssets.filter(
    (p) => p.visibility === 'visible' && p.releaseStatus === 'released' && p.url
  );

  const triggerDownload = (asset) => {
    if (!asset.url || asset.visibility !== 'visible' || asset.releaseStatus !== 'released') return;
    const link = document.createElement('a');
    link.href = asset.url;
    link.download = `${asset.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSelected = () => {
    selectedReleasedAssets.forEach((asset) => triggerDownload(asset));
  };

  const handleConfirmRemove = () => {
    removeAssetsFromClientCollection(selectedIds);
    setSelectedIds([]);
    setConfirmRemoveOpen(false);
  };

  return (
    <div className="pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-8">
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            <Link to="/your-content" className="hover:text-black dark:hover:text-white transition-colors">
              {company.companyName} / Your Content
            </Link>
            <span>/</span>
            <span>Photos</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Your Photos
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Save the photographs you want to keep in your collection. Released files are ready to download.
          </p>
        </header>

        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { id: 'all', label: `ALL PHOTOS · ${companyPhotos.length}` },
            { id: 'favorites', label: `FAVORITES · ${favoritesCount}` },
            { id: 'released', label: `RELEASED · ${releasedCount}` },
            { id: 'previews', label: `PREVIEWS · ${previewsCount}` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                'px-4 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.14em] border transition-colors cursor-pointer whitespace-nowrap',
                filter === tab.id
                  ? 'bg-[#efeeea] text-[#141414] border-black/40 font-semibold dark:bg-white dark:text-[#0c0c0c] dark:border-white'
                  : 'bg-white dark:bg-transparent text-black/75 dark:text-white/80 border-black/15 dark:border-white/20 hover:border-black/40 dark:hover:border-white/40'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {selectedIds.length > 0 && (
          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/15 dark:border-white/20 p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 font-medium tabular-nums">
                {selectedIds.length} selected
              </span>
              <span className="text-black/65 dark:text-white/65 truncate max-w-xs sm:max-w-md">
                {selectedAssets.map((a) => a.title.split('·')[0].trim()).join(', ')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAssetsFavorited(selectedIds, true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/20 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-black dark:hover:border-white cursor-pointer"
              >
                <Heart size={12} /> Favorite / Keep
              </button>
              <button
                type="button"
                disabled={selectedReleasedAssets.length === 0}
                onClick={handleDownloadSelected}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/20 text-[10px] font-medium uppercase tracking-[0.14em] disabled:opacity-40 hover:border-black dark:hover:border-white cursor-pointer"
              >
                <Download size={12} /> Download {selectedReleasedAssets.length} Released
              </button>
              <button
                type="button"
                onClick={() => setConfirmRemoveOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/20 text-[10px] font-medium uppercase tracking-[0.14em] hover:border-red-500 hover:text-red-500 cursor-pointer"
              >
                Remove From Collection
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="px-4 py-2 rounded-full border border-black/15 dark:border-white/15 text-[10px] font-medium uppercase tracking-[0.14em] text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {filteredPhotos.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-12 text-center space-y-2">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">No matching photos</h2>
            <p className="text-xs text-black/55 dark:text-white/55">
              Try switching filters or clearing your selection.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredPhotos.map((photo) => {
              const isSelected = selectedIds.includes(photo.id);
              const isHidden = photo.visibility === 'hidden' || photo.releaseStatus === 'not_released';
              const isReleased = photo.visibility === 'visible' && photo.releaseStatus === 'released';
              const showWatermark = !isReleased && company.watermarkEnabled;

              return (
                <div
                  key={photo.id}
                  className={cn(
                    'rounded-2xl bg-white dark:bg-[#141414] border p-4 flex flex-col justify-between space-y-4 transition-colors',
                    isSelected
                      ? 'border-[#141414] dark:border-white'
                      : 'border-black/10 dark:border-white/10'
                  )}
                >
                  <WatermarkedMedia
                    src={isHidden ? undefined : photo.url}
                    alt={photo.title}
                    watermarked={showWatermark}
                    compactWatermark
                    watermarkPosition="bottom-center"
                    pendingLabel="Photo preview pending"
                    pendingSublabel="16:9 · Landscape preview"
                    className="aspect-[16/10] w-full rounded-xl"
                    onClick={!isHidden && photo.url ? () => setLightboxAsset(photo) : undefined}
                  />

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-[#141414] dark:text-white leading-snug">
                        {photo.title}
                      </h3>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleAssetFavorite(photo.id)}
                          aria-label={photo.favorited ? 'Unfavorite photo' : 'Favorite photo'}
                          className="p-1.5 rounded-full border border-black/15 dark:border-white/15 hover:border-black dark:hover:border-white transition-colors cursor-pointer"
                        >
                          <Heart
                            size={12}
                            className={cn(
                              photo.favorited
                                ? 'fill-[#141414] text-[#141414] dark:fill-white dark:text-white'
                                : 'text-black/50 dark:text-white/50'
                            )}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSelect(photo.id)}
                          className={cn(
                            'inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                            isSelected
                              ? 'bg-[#efeeea] text-[#141414] border-black/40 font-semibold dark:bg-white dark:text-[#0c0c0c] dark:border-white'
                              : 'border-black/15 dark:border-white/20 text-black/70 dark:text-white/75'
                          )}
                        >
                          {isSelected ? <CheckSquare size={11} /> : <Square size={11} />}
                          <span>{isSelected ? 'Selected' : 'Select'}</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="inline-block px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10px] text-black/70 dark:text-white/75">
                        {isReleased
                          ? 'Released'
                          : isHidden
                          ? 'Not yet released'
                          : company.watermarkEnabled
                          ? 'Watermarked preview'
                          : 'Preview'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-black/50 dark:text-white/50">
                      {isReleased ? (
                        <>
                          <span>{photo.formatLabel}</span>
                          <button
                            type="button"
                            onClick={() => triggerDownload(photo)}
                            className="inline-flex items-center gap-1 text-[#141414] dark:text-white font-medium hover:underline cursor-pointer"
                          >
                            Download &darr;
                          </button>
                        </>
                      ) : isHidden ? (
                        <span>Not yet released · Download unavailable</span>
                      ) : (
                        <span>Review only · Download unavailable</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex items-start gap-3">
          <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
          <div>
            <p className="text-xs font-medium text-[#141414] dark:text-white">
              Your choices belong to your collection
            </p>
            <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5 leading-relaxed">
              Favorite/keep and remove choices are saved to {company.companyName}&apos;s collection. Removing a photo here does not delete the original from the studio archive.
            </p>
          </div>
        </section>

        {confirmRemoveOpen && selectedIds.length > 0 && (
          <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/20 dark:border-white/25 p-6 md:p-8 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Confirmation required
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
              Remove {selectedIds.length} {selectedIds.length === 1 ? 'photo' : 'photos'} from your collection?
            </h2>
            <p className="text-xs md:text-sm text-black/60 dark:text-white/60">
              {selectedAssets.map((a) => a.title.split('·')[0].trim()).join(', ')} will be removed from your company&apos;s collection. The studio&apos;s original files are not deleted.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmRemoveOpen(false)}
                className="px-5 py-2 rounded-full border border-black/20 dark:border-white/20 text-[11px] font-medium uppercase tracking-[0.15em] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRemove}
                className="px-6 py-2 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                Remove {selectedIds.length} {selectedIds.length === 1 ? 'Photo' : 'Photos'}
              </button>
            </div>
          </section>
        )}
      </div>

      {lightboxAsset && lightboxAsset.url && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxAsset(null)}
        >
          <div
            className="w-full max-w-4xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-5 text-[#141414] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
                  {lightboxAsset.releaseStatus === 'released' ? 'Released · Full resolution' : 'Watermarked review preview'}
                </p>
                <h3 className="font-serif text-xl">{lightboxAsset.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxAsset(null)}
                className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <WatermarkedMedia
              src={lightboxAsset.url}
              alt={lightboxAsset.title}
              watermarked={lightboxAsset.releaseStatus !== 'released' && company.watermarkEnabled}
              watermarkPosition="center"
              className="max-h-[70vh] w-full rounded-2xl"
              imgClassName="max-h-[70vh] object-contain bg-[#efeeea] dark:bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
