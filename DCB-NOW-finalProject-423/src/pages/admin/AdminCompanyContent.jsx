import { useState, useRef } from 'react';
import { CheckSquare, Info, Plus, Square } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { cn } from '../../lib/utils.js';
import { useWorkspace } from '../../context/WorkspaceContext.jsx';
import { AdminSubnav } from '../../components/AdminSubnav.jsx';
import { WatermarkedMedia, WatermarkOverlay } from '../../components/WatermarkedMedia.jsx';

export function AdminCompanyContent() {
  const { companyId } = useParams();
  const {
    currentUser,
    companies,
    assets,
    updateCompanyDetails,
    bulkUpdateAssets,
    deleteAssets,
    addCompanyAssets,
  } = useWorkspace();

  const company = companies.find((c) => c.id === companyId) || companies[0];
  const fileInputRef = useRef(null);

  const [tab, setTab] = useState('photos');
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkVisibility, setBulkVisibility] = useState('visible');
  const [bulkRelease, setBulkRelease] = useState('released');
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }
  if (currentUser.role !== 'admin') {
    return <Navigate to="/admin" replace />;
  }
  if (!company) {
    return <Navigate to="/admin/content" replace />;
  }

  const companyAssets = assets.filter((a) => a.companyId === company.id);
  const photoAssets = companyAssets.filter((a) => a.kind === 'photo');
  const videoAssets = companyAssets.filter((a) => a.kind === 'video');
  const webBrandAssets = companyAssets.filter((a) => a.kind === 'website' || a.kind === 'brand');

  const visibleList =
    tab === 'photos' ? photoAssets : tab === 'videos' ? videoAssets : webBrandAssets;

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedAssets = companyAssets.filter((a) => selectedIds.includes(a.id));

  const handleApplyBulk = () => {
    if (selectedIds.length === 0) return;
    bulkUpdateAssets(selectedIds, {
      visibility: bulkVisibility,
      releaseStatus: bulkRelease,
    });
  };

  const handleConfirmDelete = () => {
    deleteAssets(selectedIds);
    setSelectedIds([]);
    setConfirmDeleteOpen(false);
  };

  const handleFilesChosen = (e) => {
    const files = e.target.files;
    const uploadKind =
      tab === 'photos' ? 'photo' : tab === 'videos' ? 'video' : 'brand';
    addCompanyAssets(company.id, uploadKind, files);
    e.target.value = '';
  };

  return (
    <div className="pb-12">
      <AdminSubnav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-8">
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            <Link to="/admin/content" className="hover:text-black dark:hover:text-white transition-colors">
              Admin Hub / Account Content
            </Link>
            <span>/</span>
            <span>Company Manager</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            {company.companyName} / Content
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Manage {companyAssets.length} assets in this company&apos;s private collection. Visibility and release are separate from direct contracts and payment.
          </p>
        </header>

        {/* Top Control Row: Watermark Toggle + Upload Media */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 flex flex-col justify-between space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
                  Company-wide preview watermark
                </h2>
                <p className="text-xs text-black/60 dark:text-white/60 mt-2 leading-relaxed max-w-2xl">
                  Applies to review previews across this company. Released files remain unwatermarked; hidden files remain unavailable. Turning it off does not release files or enable downloads.
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-xs text-black/60 dark:text-white/65">
                  {company.watermarkEnabled ? 'On' : 'Off'}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={company.watermarkEnabled}
                  onClick={() =>
                    updateCompanyDetails(company.id, { watermarkEnabled: !company.watermarkEnabled })
                  }
                  className={cn(
                    'w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex items-center',
                    company.watermarkEnabled
                      ? 'bg-[#dcd9d0] border border-black/25 dark:bg-white dark:border-white justify-end'
                      : 'bg-black/15 border border-black/15 dark:bg-white/20 dark:border-transparent justify-start'
                  )}
                >
                  <span
                    className={cn(
                      'w-5 h-5 rounded-full transition-colors',
                      company.watermarkEnabled
                        ? 'bg-[#141414] dark:bg-[#0c0c0c]'
                        : 'bg-white dark:bg-white/75'
                    )}
                  />
                </button>
              </div>
            </div>
            <p className="text-[11px] text-black/45 dark:text-white/45">
              Watermarks discourage misuse, but do not prevent screenshots or saving.
            </p>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                Upload media
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFilesChosen}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <Plus size={13} /> Choose Files
              </button>
              <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                Photos, videos, logos, graphics, or website files. New uploads start hidden.
              </p>
            </div>
            <p className="text-[11px] text-black/45 dark:text-white/45">
              Upload state preview · Metadata synced via Firestore
            </p>
          </div>
        </section>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { id: 'photos', label: `PHOTOS · ${photoAssets.length}` },
            { id: 'videos', label: `VIDEOS · ${videoAssets.length}` },
            { id: 'web_brand', label: `WEBSITES & BRAND · ${webBrandAssets.length}` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSelectedIds([]);
                setConfirmDeleteOpen(false);
              }}
              className={cn(
                'px-5 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.14em] border transition-colors cursor-pointer whitespace-nowrap',
                tab === item.id
                  ? 'bg-[#efeeea] text-[#141414] border-black/40 font-semibold dark:bg-white dark:text-[#0c0c0c] dark:border-white'
                  : 'bg-white dark:bg-transparent text-black/75 dark:text-white/80 border-black/15 dark:border-white/20 hover:border-black/40 dark:hover:border-white/40'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Bulk Toolbar */}
        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 font-medium tabular-nums">
              {selectedIds.length} selected
            </span>
            <span className="text-black/60 dark:text-white/60 truncate max-w-xs">
              {selectedAssets.length > 0
                ? selectedAssets.map((a) => a.title.split('·')[0].trim()).join(' / ')
                : 'Select one or more assets below to edit visibility or release'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={bulkVisibility}
              onChange={(e) => setBulkVisibility(e.target.value)}
              className="px-4 py-2 rounded-full bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/20 dark:border-white/20 text-[10px] font-medium uppercase tracking-[0.14em]"
            >
              <option value="visible">VISIBILITY: VISIBLE</option>
              <option value="hidden">VISIBILITY: HIDDEN</option>
            </select>

            <select
              value={bulkRelease}
              onChange={(e) => setBulkRelease(e.target.value)}
              className="px-4 py-2 rounded-full bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/20 dark:border-white/20 text-[10px] font-medium uppercase tracking-[0.14em]"
            >
              <option value="released">RELEASE: RELEASED</option>
              <option value="preview">RELEASE: PREVIEW</option>
              <option value="not_released">RELEASE: NOT RELEASED</option>
            </select>

            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleApplyBulk}
              className="px-4 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em] disabled:opacity-40 hover:border-black dark:hover:border-white cursor-pointer"
            >
              Apply Changes
            </button>

            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => setConfirmDeleteOpen(true)}
              className="px-4 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.14em] disabled:opacity-40 hover:border-red-500 hover:text-red-500 cursor-pointer"
            >
              Delete {selectedIds.length > 0 ? `${selectedIds.length} Assets...` : 'Assets...'}
            </button>
          </div>
        </section>

        {/* Asset Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleList.map((asset) => {
            const isSelected = selectedIds.includes(asset.id);
            const isHidden = asset.visibility === 'hidden';
            const isReleased = asset.visibility === 'visible' && asset.releaseStatus === 'released';
            const showWatermark = !isHidden && !isReleased && company.watermarkEnabled;

            return (
              <div
                key={asset.id}
                className={cn(
                  'rounded-2xl bg-white dark:bg-[#141414] border p-4 flex flex-col justify-between space-y-4 transition-colors',
                  isSelected
                    ? 'border-[#141414] dark:border-white'
                    : 'border-black/10 dark:border-white/10'
                )}
              >
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden">
                  <WatermarkedMedia
                    src={isHidden ? undefined : asset.url}
                    alt={asset.title}
                    watermarked={showWatermark}
                    watermarkPosition="bottom-center"
                    compactWatermark
                    pendingLabel={isHidden ? 'Client preview withheld' : asset.subtitle || asset.title}
                    pendingSublabel={asset.aspect ? `${asset.aspect} · Preview slot` : '16:9 · Landscape preview'}
                    className="w-full h-full rounded-xl"
                  />
                  {!asset.url && showWatermark && (
                    <WatermarkOverlay
                      label="DCB NOW / PREVIEW"
                      position="bottom-center"
                      tone="surface"
                      compact
                    />
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-medium text-[#141414] dark:text-white leading-snug">
                      {asset.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => toggleSelect(asset.id)}
                      className={cn(
                        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-medium transition-colors cursor-pointer shrink-0',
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
                      {isHidden
                        ? 'Hidden'
                        : isReleased
                        ? 'Released'
                        : company.watermarkEnabled
                        ? 'Watermarked preview'
                        : 'Preview'}
                    </span>
                  </div>

                  <p className="text-[11px] text-black/50 dark:text-white/50">
                    {isHidden
                      ? 'Hidden · Not released · No client file access'
                      : isReleased
                      ? 'Visible · Released · Client download enabled'
                      : 'Visible · Not released · Preview only'}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Visibility & Release Explanations */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Visibility
            </p>
            <p className="text-xs text-black/75 dark:text-white/80">
              Visible &rarr; Client can see a preview or released file.
            </p>
            <p className="text-xs text-black/55 dark:text-white/55">
              Hidden &rarr; Original and preview are not shared.
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Release
            </p>
            <p className="text-xs text-black/75 dark:text-white/80">
              Not released &rarr; Review only, if visible.
            </p>
            <p className="text-xs text-black/55 dark:text-white/55">
              Released + visible &rarr; Download available.
            </p>
          </div>
        </section>

        {/* Delete Confirmation Card */}
        {confirmDeleteOpen && selectedIds.length > 0 && (
          <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/20 dark:border-white/25 p-6 md:p-8 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Confirmation required
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
              Permanently delete {selectedIds.length} {selectedIds.length === 1 ? 'asset' : 'assets'}?
            </h2>
            <p className="text-xs md:text-sm text-black/60 dark:text-white/60">
              {selectedAssets.map((a) => a.title.split('·')[0].trim()).join(', ')} will be removed from this company&apos;s delivery library, not just from a client&apos;s saved collection. Confirm archive or backup requirements with the studio before deleting. This action cannot be undone.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                className="px-5 py-2 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.15em] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-6 py-2 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[10px] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                Delete {selectedIds.length} {selectedIds.length === 1 ? 'Asset' : 'Assets'}
              </button>
            </div>
          </section>
        )}

        {/* Bottom Info Banner */}
        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex items-start gap-3">
          <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
          <div>
            <p className="text-xs font-medium text-[#141414] dark:text-white">
              Publication is a studio decision
            </p>
            <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5 leading-relaxed">
              File release does not record payment or complete a contract. Discuss those directly with the company.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
