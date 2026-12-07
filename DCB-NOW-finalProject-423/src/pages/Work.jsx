import { useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext.jsx';
import { WatermarkedMedia, WatermarkOverlay } from '../components/WatermarkedMedia.jsx';

const categories = [
  {
    id: 'photography',
    name: 'Photography',
    description: 'High-resolution composite imaging for architectural and real estate.',
  },
  {
    id: 'horizontal',
    name: 'Horizontal Content',
    description: 'Cinematic video content designed for web banners, YouTube, and detailed showcases.',
  },
  {
    id: 'vertical',
    name: 'Vertical Reels',
    description: 'Portrait-first short-form content for Instagram, TikTok, and social storytelling.',
  },
];

const horizontalPreviews = [
  { id: 'h1', title: 'Commercial Film 01', caption: '16:9 Landscape film · DCB NOW' },
  { id: 'h2', title: 'Brand Feature 02', caption: '16:9 Landscape film · DCB NOW' },
  { id: 'h3', title: 'Architectural Tour 03', caption: '16:9 Landscape film · DCB NOW' },
];

const verticalPreviews = [
  { id: 'v1', title: 'Vertical Reel 01', caption: '9:16 Portrait reel · DCB NOW' },
  { id: 'v2', title: 'Vertical Reel 02', caption: '9:16 Portrait reel · DCB NOW' },
  { id: 'v3', title: 'Vertical Reel 03', caption: '9:16 Portrait reel · DCB NOW' },
];

export function Work() {
  const { featuredPhotos } = useWorkspace();
  const publishedPhotos = featuredPhotos.filter((p) => p.published).slice(0, 6);
  const [previewModal, setPreviewModal] = useState(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero Card */}
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/55 mb-4">
          Portfolio
        </p>
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#141414] dark:text-white mb-5">
          Our Work
        </h1>
        <p className="text-sm md:text-base max-w-xl mx-auto text-black/65 dark:text-white/65 mb-8">
          Photography, landscape films, and portrait-first reels. Explore the work behind DCB NOW.
        </p>
        <Link
          to="/work/featured"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white transition-colors"
        >
          View Featured Archive <ArrowRight size={14} />
        </Link>
      </section>

      {/* Three ways to tell your story */}
      <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-12 md:px-10 text-center space-y-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-[#141414] dark:text-white">
            Three ways to tell your story.
          </h2>
          <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-2 max-w-xl mx-auto">
            Explore Photography, Horizontal Content, and Vertical Reels. Each format has its own portfolio. Together, they bring your brand into focus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/work/${category.id}`}
              className="group rounded-2xl bg-[#f7f6f3] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <h3 className="font-serif text-xl text-[#141414] dark:text-white mb-2">
                  {category.name}
                </h3>
                <p className="text-xs text-black/65 dark:text-white/65 leading-relaxed">
                  {category.description}
                </p>
              </div>
              <div className="mt-6 text-[10px] uppercase tracking-[0.18em] text-black/50 dark:text-white/50 group-hover:text-black dark:group-hover:text-white transition-colors">
                Explore Portfolio &rarr;
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Selections (Photography + Horizontal + Vertical) */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#141414] dark:text-white">
              Featured Selections
            </h2>
            <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-1">
              Photography highlights and motion reels from our studio portfolio.
            </p>
          </div>
          <Link
            to="/work/featured"
            className="text-xs uppercase tracking-[0.16em] font-medium text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
          >
            Load all featured content &rarr;
          </Link>
        </div>

        {/* Row 1: Featured Photography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {publishedPhotos.slice(0, 3).map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() =>
                setPreviewModal({
                  title: photo.subtitle || `Photography 0${idx + 1}`,
                  subtitle: `${photo.sourceAccount} · Watermarked public preview`,
                  url: photo.url,
                })
              }
              className="group rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 cursor-pointer hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              <WatermarkedMedia
                src={photo.url}
                alt={photo.subtitle}
                watermarked
                compactWatermark
                watermarkPosition="bottom-left"
                className="aspect-[4/3] w-full rounded-xl"
                imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pt-4">
                <h3 className="font-serif text-lg text-[#141414] dark:text-white">
                  {photo.subtitle}
                </h3>
                <p className="text-xs text-black/55 dark:text-white/55 mt-1">
                  Selected photography · DCB NOW
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Horizontal Video Previews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {horizontalPreviews.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                setPreviewModal({
                  title: item.title,
                  subtitle: '16:9 Landscape Film · DCB NOW',
                  aspect: '16:9',
                })
              }
              className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 cursor-pointer hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#efeeea] dark:bg-[#161616] border border-black/10 dark:border-white/10 p-3.5 flex flex-col justify-between text-[#141414]/85 dark:text-white/80">
                <span className="text-[10px] uppercase tracking-[0.18em] text-black/50 dark:text-white/45 relative z-20">
                  16:9 / VIDEO PREVIEW
                </span>
                <div className="flex items-center justify-center relative z-20">
                  <span className="w-10 h-10 rounded-full border border-black/25 dark:border-white/25 bg-white/80 dark:bg-black/60 flex items-center justify-center">
                    <Play size={14} className="ml-0.5" />
                  </span>
                </div>
                <span className="h-5" />
                <WatermarkOverlay
                  label="DCB NOW / PREVIEW"
                  position="bottom-left"
                  tone="surface"
                  compact
                />
              </div>
              <div className="pt-4">
                <h3 className="font-serif text-lg text-[#141414] dark:text-white">{item.title}</h3>
                <p className="text-xs text-black/55 dark:text-white/55 mt-1">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 3: Vertical Reel Previews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {verticalPreviews.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                setPreviewModal({
                  title: item.title,
                  subtitle: '9:16 Portrait Reel · DCB NOW',
                  aspect: '9:16',
                })
              }
              className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 cursor-pointer hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              <div className="relative aspect-[9/14] w-full rounded-xl overflow-hidden bg-[#efeeea] dark:bg-[#161616] border border-black/10 dark:border-white/10 p-4 flex flex-col justify-between text-[#141414]/85 dark:text-white/80">
                <span className="text-[10px] uppercase tracking-[0.18em] text-black/50 dark:text-white/45 relative z-20">
                  9:16 / VIDEO PREVIEW
                </span>
                <div className="flex items-center justify-center relative z-20">
                  <span className="w-11 h-11 rounded-full border border-black/25 dark:border-white/25 bg-white/80 dark:bg-black/60 flex items-center justify-center">
                    <Play size={15} className="ml-0.5" />
                  </span>
                </div>
                <span className="h-6" />
                <WatermarkOverlay
                  label="DCB NOW / PREVIEW"
                  position="bottom-center"
                  tone="surface"
                  compact
                />
              </div>
              <div className="pt-4">
                <h3 className="font-serif text-lg text-[#141414] dark:text-white">{item.title}</h3>
                <p className="text-xs text-black/55 dark:text-white/55 mt-1">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Preview Modal */}
      {previewModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewModal(null)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-6 text-[#141414] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">{previewModal.subtitle}</p>
                <h3 className="font-serif text-2xl">{previewModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModal(null)}
                className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            {previewModal.url ? (
              <WatermarkedMedia
                src={previewModal.url}
                alt={previewModal.title}
                watermarked
                watermarkPosition="center"
                className="max-h-[65vh] w-full rounded-2xl"
                imgClassName="max-h-[65vh] object-contain bg-[#efeeea] dark:bg-black"
              />
            ) : (
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#efeeea] dark:bg-[#191919] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-6 text-center">
                <div className="relative z-20 flex flex-col items-center">
                  <Play size={28} className="text-black/55 dark:text-white/55 mb-3" />
                  <p className="text-sm font-medium text-[#141414] dark:text-white/90">
                    {previewModal.title} ({previewModal.aspect})
                  </p>
                  <p className="text-xs text-black/55 dark:text-white/55 mt-1">
                    Watermarked studio preview · Contact DCB NOW for full reel access.
                  </p>
                </div>
                <WatermarkOverlay
                  label="DCB NOW / VIDEO PREVIEW"
                  position="center"
                  tone="surface"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
