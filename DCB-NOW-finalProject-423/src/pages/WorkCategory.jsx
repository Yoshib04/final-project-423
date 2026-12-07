import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { getImagesByFolder } from '../utils/images.js';
import { WatermarkedMedia, WatermarkOverlay } from '../components/WatermarkedMedia.jsx';

export function WorkCategory() {
  const { categoryId } = useParams();
  const [modalItem, setModalItem] = useState(null);

  if (categoryId === 'photography') {
    const folderImages = getImagesByFolder('photography');
    const photoCards =
      folderImages.length > 0
        ? folderImages.slice(0, 6).map((url, idx) => ({
            id: `p-${idx}`,
            title: `Photography 0${idx + 1}`,
            subtitle: 'Selected photography · DCB NOW',
            url,
          }))
        : [1, 2, 3, 4].map((num) => ({
            id: `p-${num}`,
            title: `Photography 0${num}`,
            subtitle: 'Selected photography · DCB NOW',
            url: undefined,
          }));

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/55 mb-4">
            Photography Portfolio
          </p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#141414] dark:text-white mb-5">
            Photography
          </h1>
          <p className="text-sm md:text-base max-w-xl mx-auto text-black/65 dark:text-white/65 mb-8">
            Professional photography, thoughtfully captured. Explore a selection from our photography portfolio.
          </p>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white transition-colors"
          >
            View Our Work <ArrowRight size={14} />
          </Link>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#141414] dark:text-white">
              Photography Portfolio
            </h2>
            <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-1">
              A selection of our photography. Public previews are watermarked.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {photoCards.map((item) => (
              <div
                key={item.id}
                onClick={() => setModalItem(item)}
                className="group rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 cursor-pointer hover:border-black/30 dark:hover:border-white/30 transition-colors"
              >
                <WatermarkedMedia
                  src={item.url}
                  alt={item.title}
                  watermarked
                  watermarkPosition="bottom-left"
                  className="aspect-[4/3] w-full rounded-xl"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pt-4">
                  <h3 className="font-serif text-xl text-[#141414] dark:text-white">{item.title}</h3>
                  <p className="text-xs text-black/55 dark:text-white/55 mt-1">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {modalItem && (
          <PreviewModal item={modalItem} onClose={() => setModalItem(null)} />
        )}
      </div>
    );
  }

  if (categoryId === 'vertical') {
    const reels = [1, 2, 3, 4, 5, 6].map((n) => ({
      id: `reel-${n}`,
      title: `Vertical Reel 0${n}`,
      subtitle: '9:16 · Portrait Reel',
      aspect: '9:16',
    }));

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/55 mb-4">
            Vertical Content
          </p>
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#141414] dark:text-white mb-5">
            Vertical Reels
          </h1>
          <p className="text-sm md:text-base max-w-xl mx-auto text-black/65 dark:text-white/65 mb-8">
            Vertical Reels are short-form social media assets designed for portrait-first platforms, crafted for Instagram Reels, TikTok, and modern brand storytelling.
          </p>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white transition-colors"
          >
            View Our Work <ArrowRight size={14} />
          </Link>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#141414] dark:text-white">
              Vertical Reels
            </h2>
            <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-1">
              Selected portrait-first motion reels crafted for mobile feeds and social campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reels.map((item) => (
              <div
                key={item.id}
                onClick={() => setModalItem(item)}
                className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 cursor-pointer hover:border-black/30 dark:hover:border-white/30 transition-colors"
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
                  <p className="text-xs text-black/55 dark:text-white/55 mt-1">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {modalItem && (
          <PreviewModal item={modalItem} onClose={() => setModalItem(null)} />
        )}
      </div>
    );
  }

  // Horizontal Content (default)
  const landscapes = [1, 2, 3, 4, 5, 6].map((n) => ({
    id: `land-${n}`,
    title: `Landscape Film 0${n}`,
    subtitle: '16:9 widescreen production for web banners, YouTube, and brand showcases.',
    aspect: '16:9',
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-12 text-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black/55 dark:text-white/55 hover:text-black dark:hover:text-white transition-colors mb-5"
        >
          <ArrowLeft size={14} /> Back to Categories
        </Link>
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
          Horizontal Content
        </h1>
      </section>

      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.22em] text-black/50 dark:text-white/50 mb-2">
            Landscape video for websites, YouTube, and showcases
          </p>
          <p className="text-xs md:text-sm text-black/65 dark:text-white/65">
            Widescreen cinema and commercial productions tailored for websites, YouTube, and brand showcases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {landscapes.map((item) => (
            <div
              key={item.id}
              onClick={() => setModalItem(item)}
              className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 text-center cursor-pointer hover:border-black/30 dark:hover:border-white/30 transition-colors"
            >
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#efeeea] dark:bg-[#161616] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#141414]/85 dark:text-white/80">
                <span className="relative z-20 w-11 h-11 rounded-full border border-black/25 dark:border-white/25 bg-white/80 dark:bg-black/60 flex items-center justify-center">
                  <Play size={15} className="ml-0.5" />
                </span>
                <WatermarkOverlay
                  label="DCB NOW / PREVIEW"
                  position="bottom-center"
                  tone="surface"
                  compact
                />
              </div>
              <div className="pt-4 pb-2 px-2">
                <h3 className="font-serif text-lg text-[#141414] dark:text-white">{item.title}</h3>
                <p className="text-xs text-black/55 dark:text-white/55 mt-1.5 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {modalItem && (
        <PreviewModal item={modalItem} onClose={() => setModalItem(null)} />
      )}
    </div>
  );
}

function PreviewModal({ item, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-6 text-[#141414] dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">{item.subtitle}</p>
            <h3 className="font-serif text-2xl">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        {item.url ? (
          <WatermarkedMedia
            src={item.url}
            alt={item.title}
            watermarked
            watermarkPosition="center"
            className="max-h-[68vh] w-full rounded-2xl"
            imgClassName="max-h-[68vh] object-contain bg-[#efeeea] dark:bg-black"
          />
        ) : (
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#efeeea] dark:bg-[#191919] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-6 text-center">
            <div className="relative z-20 flex flex-col items-center">
              <Play size={28} className="text-black/55 dark:text-white/55 mb-3" />
              <p className="text-sm font-medium text-[#141414] dark:text-white/90">
                {item.title} ({item.aspect || '16:9'})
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
  );
}
