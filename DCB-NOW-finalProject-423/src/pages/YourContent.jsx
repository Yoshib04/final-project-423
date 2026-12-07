import { ArrowRight, Image as ImageIcon, Info } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext.jsx';

export function YourContent() {
  const { currentUser, companies, assets } = useWorkspace();

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }

  const company = companies.find((c) => c.id === currentUser.companyId) || companies[0];
  const companyAssets = assets.filter((a) => a.companyId === company.id && !a.removedByClient);

  const releasedCount = companyAssets.filter(
    (a) => a.visibility === 'visible' && a.releaseStatus === 'released'
  ).length;
  const previewCount = companyAssets.filter(
    (a) => a.visibility === 'visible' && a.releaseStatus === 'preview'
  ).length;
  const notReleasedCount = companyAssets.filter(
    (a) => a.visibility === 'hidden' || a.releaseStatus === 'not_released'
  ).length;

  const photos = companyAssets.filter((a) => a.kind === 'photo');
  const videos = companyAssets.filter((a) => a.kind === 'video');
  const webAndBrand = companyAssets.filter((a) => a.kind === 'website' || a.kind === 'brand');

  const countBreakdown = (list) => {
    const rel = list.filter((a) => a.visibility === 'visible' && a.releaseStatus === 'released').length;
    const prev = list.filter((a) => a.visibility === 'visible' && a.releaseStatus === 'preview').length;
    const hid = list.filter((a) => a.visibility === 'hidden' || a.releaseStatus === 'not_released').length;
    return `${rel} released · ${prev} watermarked previews · ${hid} not yet released`;
  };

  const leadPhoto = photos.find((p) => p.visibility === 'visible' && p.url)?.url;

  return (
    <div className="pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-10">
        <header className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            {company.companyName} / Private Workspace
          </p>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Your content, all together.
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Review what&apos;s in progress, choose your favorites, and download the files that are ready for your company.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6">
            <p className="font-serif text-4xl tabular-nums text-[#141414] dark:text-white">
              {String(releasedCount).padStart(2, '0')}
            </p>
            <p className="text-xs text-black/55 dark:text-white/55 mt-2">
              Released / Ready to download
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6">
            <p className="font-serif text-4xl tabular-nums text-[#141414] dark:text-white">
              {String(previewCount).padStart(2, '0')}
            </p>
            <p className="text-xs text-black/55 dark:text-white/55 mt-2">
              Watermarked previews / Review only
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6">
            <p className="font-serif text-4xl tabular-nums text-[#141414] dark:text-white">
              {String(notReleasedCount).padStart(2, '0')}
            </p>
            <p className="text-xs text-black/55 dark:text-white/55 mt-2">
              Not yet released / Files withheld
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#efeeea] dark:bg-[#181818] border border-black/10 dark:border-white/10">
                {leadPhoto ? (
                  <img
                    src={leadPhoto}
                    alt={`${company.companyName} photos preview`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-black/60 dark:text-white/60">
                    <ImageIcon className="w-5 h-5 mb-2 opacity-50" />
                    <span className="text-xs">Photo preview</span>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
                  {photos.length} Photos
                </p>
                <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Photos</h2>
                <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                  {countBreakdown(photos)}
                </p>
              </div>
            </div>
            <Link
              to="/your-content/photos"
              className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors"
            >
              View Your Photos <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="aspect-[16/10] w-full rounded-2xl bg-[#efeeea] dark:bg-[#181818] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center text-[#141414]/80 dark:text-white/75 p-4 text-center">
                <ImageIcon className="w-5 h-5 mb-2 opacity-45" />
                <p className="text-xs font-medium">Video preview</p>
                <p className="text-[10px] text-black/50 dark:text-white/45 mt-1">16:9 · Landscape preview</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
                  {videos.length} Videos
                </p>
                <h2 className="font-serif text-2xl text-[#141414] dark:text-white">Videos</h2>
                <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                  {countBreakdown(videos)}
                </p>
              </div>
            </div>
            <Link
              to="/your-content/videos"
              className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors"
            >
              View Your Videos <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="aspect-[16/10] w-full rounded-2xl bg-[#efeeea] dark:bg-[#181818] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center text-[#141414]/80 dark:text-white/75 p-4 text-center">
                <ImageIcon className="w-5 h-5 mb-2 opacity-45" />
                <p className="text-xs font-medium">Website &amp; brand preview</p>
                <p className="text-[10px] text-black/50 dark:text-white/45 mt-1">16:9 · Landscape preview</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
                  {webAndBrand.filter((a) => a.kind === 'website').length} Website ·{' '}
                  {webAndBrand.filter((a) => a.kind === 'brand').length} Brand Assets
                </p>
                <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
                  Websites &amp; Brand
                </h2>
                <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                  Website update links, logos, and graphics. {countBreakdown(webAndBrand)}.
                </p>
              </div>
            </div>
            <Link
              to="/your-content/websites-brand"
              className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors"
            >
              View Websites &amp; Brand <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex items-start gap-3">
          <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
          <div>
            <p className="text-xs font-medium text-[#141414] dark:text-white">
              Private to {company.companyName}
            </p>
            <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5 leading-relaxed">
              Downloads are available only for released files. Watermarked previews are for review purposes only. Contracts and payment are handled directly.
            </p>
          </div>
        </section>

        <section className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-black/10 dark:border-white/10">
          <div className="pt-4">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
              How was your experience?
            </h2>
            <p className="text-xs text-black/60 dark:text-white/60 mt-1">
              Visit the Client Feedback Hub to write a review or find answers about your content.
            </p>
          </div>
          <Link
            to="/faq"
            className="mt-2 sm:mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ / Write a Review <ArrowRight size={13} />
          </Link>
        </section>
      </div>
    </div>
  );
}
