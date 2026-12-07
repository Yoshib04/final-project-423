import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getImagesByFolder } from '../utils/images.js';
import { useWorkspace } from '../context/WorkspaceContext.jsx';
import { WatermarkedMedia } from '../components/WatermarkedMedia.jsx';

export function FeaturedWork() {
  const { featuredPhotos } = useWorkspace();
  const folderImages = getImagesByFolder('featured-work');
  const [selectedUrl, setSelectedUrl] = useState(null);

  const curatedUrls = featuredPhotos.filter((p) => p.published).map((p) => p.url);

  const combinedUrls = [
    ...curatedUrls,
    ...folderImages.filter((url) => !curatedUrls.includes(url)),
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-12 text-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-black/55 dark:text-white/55 hover:text-black dark:hover:text-white transition-colors mb-5"
        >
          <ArrowLeft size={14} /> Back to Work
        </Link>
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
          Featured Content
        </h1>
        <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
          A comprehensive archive of our highlights · Watermarked public previews
        </p>
      </section>

      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {combinedUrls.map((url, i) => (
            <div
              key={`${url}-${i}`}
              onClick={() => setSelectedUrl(url)}
              className="group cursor-pointer rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 overflow-hidden hover:border-black/30 dark:hover:border-white/30 transition-colors"
            >
              <WatermarkedMedia
                src={url}
                alt={`Featured work preview ${i + 1}`}
                watermarked
                compactWatermark
                priority={i < 6}
                watermarkPosition="bottom-left"
                className="aspect-[4/5] w-full"
                imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </section>

      {selectedUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedUrl(null)}
        >
          <div
            className="w-full max-w-4xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-5 text-[#141414] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/55 dark:text-white/60">
                Featured Content · Watermarked Public Preview
              </p>
              <button
                type="button"
                onClick={() => setSelectedUrl(null)}
                className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <WatermarkedMedia
              src={selectedUrl}
              alt="Featured content preview"
              watermarked
              watermarkPosition="center"
              className="max-h-[72vh] w-full rounded-2xl"
              imgClassName="max-h-[72vh] object-contain bg-[#efeeea] dark:bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
