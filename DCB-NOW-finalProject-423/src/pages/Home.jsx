import { useState, useRef } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getVideosByFolder } from '../utils/images.js';
import { SHOWREEL_STILL_URL, useWorkspace } from '../context/WorkspaceContext.jsx';
import { WatermarkedMedia, WatermarkOverlay } from '../components/WatermarkedMedia.jsx';

const services = [
  {
    title: 'Photography',
    description: 'Professional images for your business, spaces, people, and products.',
  },
  {
    title: 'Videography & Drone',
    description: 'Landscape and portrait video, with aerial perspectives for a broader story.',
  },
  {
    title: 'Website & Design',
    description: 'Website creation and reworks, logos, and graphic design for local businesses.',
  },
];

export function Home() {
  const showreelVideos = getVideosByFolder('showreel');
  const showreelVideoUrl = showreelVideos.length > 0 ? showreelVideos[0] : null;
  const { featuredPhotos } = useWorkspace();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showreelModalOpen, setShowreelModalOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const videoRef = useRef(null);

  const publishedSelections = featuredPhotos.filter((p) => p.published).slice(0, 3);

  const handlePlayClick = () => {
    if (showreelVideoUrl && videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      setShowreelModalOpen(true);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero Card */}
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-16 md:py-20 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/55 mb-5">
          Digital Content Branding
        </p>
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#141414] dark:text-white mb-6">
          DCB NOW
        </h1>
        <p className="text-sm md:text-base leading-relaxed max-w-2xl mx-auto text-black/70 dark:text-white/70 mb-8">
          We provide a one-stop media pipeline that handles everything in-house, focusing on high-quality professional ground media. Whether you&apos;re a commercial property developer, a hospitality brand, or a local business, we deliver ready-to-publish digital assets.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white transition-colors"
        >
          View Our Work <ArrowRight size={14} />
        </Link>
      </section>

      {/* Showreel Card */}
      <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 md:p-6">
        <div
          onClick={!isPlaying ? handlePlayClick : undefined}
          className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden bg-[#efeeea] dark:bg-neutral-900 border border-black/10 dark:border-white/10 cursor-pointer group"
        >
          {showreelVideoUrl ? (
            <video
              ref={videoRef}
              src={showreelVideoUrl}
              poster={SHOWREEL_STILL_URL}
              className="w-full h-full object-cover"
              controls={isPlaying}
              playsInline
              onPause={() => setIsPlaying(false)}
            />
          ) : (
            <img
              src={SHOWREEL_STILL_URL}
              alt="DCB NOW Showreel Preview"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          )}
          {!isPlaying && (
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
          )}
          <WatermarkOverlay
            label="DCB NOW / SHOWREEL PREVIEW"
            position="bottom-left"
            tone="media"
          />
        </div>

        <div className="flex items-center justify-between gap-4 pt-5 px-1">
          <div>
            <h2 className="font-serif text-xl md:text-2xl text-[#141414] dark:text-white">
              Showreel
            </h2>
            <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-1">
              A quick look at our photography, videography, and motion-ready media for local businesses.
            </p>
          </div>
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label="Play Showreel"
            className="w-11 h-11 rounded-full bg-[#efeeea] text-[#141414] border border-black/20 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-transparent flex items-center justify-center shrink-0 hover:scale-105 transition-all cursor-pointer"
          >
            <Play size={16} className="ml-0.5" />
          </button>
        </div>
      </section>

      {/* Our Services */}
      <section className="pt-4 space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50 mb-2">
            Our Services
          </p>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-[#141414] dark:text-white">
            Elevate Your Digital Presence
          </h2>
          <p className="text-sm text-black/65 dark:text-white/65 mt-2 max-w-2xl">
            Photography, video, drone, websites, and visual identity — one creative team helping local businesses bring their brand vision into focus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-xl text-[#141414] dark:text-white mb-2.5">
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-black/65 dark:text-white/65 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-black/10 dark:border-white/10" />

      {/* Featured Selections */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50 mb-2">
              Photography / Studio Selections
            </p>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-[#141414] dark:text-white">
              Featured Selections
            </h2>
            <p className="text-sm text-black/65 dark:text-white/65 mt-2">
              A curated look at our photography. Public previews are watermarked.
            </p>
          </div>
          <Link
            to="/work/featured"
            className="text-xs uppercase tracking-[0.16em] font-medium text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
          >
            View all featured &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publishedSelections.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxPhoto({ title: item.subtitle, url: item.url })}
              className="group rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-4 cursor-pointer hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              <WatermarkedMedia
                src={item.url}
                alt={item.subtitle}
                watermarked
                compactWatermark
                priority
                watermarkPosition="bottom-center"
                className="aspect-[4/3] w-full rounded-xl"
                imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pt-4 px-1">
                <p className="text-[10px] uppercase tracking-[0.18em] text-black/45 dark:text-white/45 mb-1">
                  {item.category}
                </p>
                <h3 className="font-serif text-lg text-[#141414] dark:text-white">
                  {item.subtitle}
                </h3>
                <p className="text-xs text-black/55 dark:text-white/55 mt-1">
                  Selected photography · DCB NOW
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-8 md:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
            Let&apos;s capture your brand vision.
          </h2>
          <p className="text-xs md:text-sm text-black/65 dark:text-white/65 mt-1.5">
            Talk with the DCB NOW team about your next creative project.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white text-[11px] font-medium uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0"
        >
          Contact Us <ArrowRight size={14} />
        </Link>
      </section>

      {/* Showreel Modal */}
      {showreelModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowreelModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-6 text-[#141414] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">Showreel Preview</p>
                <h3 className="font-serif text-2xl">DCB NOW Studio Reel</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowreelModalOpen(false)}
                className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <WatermarkedMedia
              src={SHOWREEL_STILL_URL}
              alt="Showreel architectural still"
              watermarked
              watermarkLabel="DCB NOW / SHOWREEL PREVIEW"
              watermarkPosition="center"
              className="aspect-video w-full rounded-2xl"
            />
            <p className="text-xs text-black/60 dark:text-white/60 mt-4">
              DCB NOW studio showreel · Contact our team for full commercial reels.
            </p>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="w-full max-w-4xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-5 text-[#141414] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">Watermarked Public Preview</p>
                <h3 className="font-serif text-xl">{lightboxPhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <WatermarkedMedia
              src={lightboxPhoto.url}
              alt={lightboxPhoto.title}
              watermarked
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
