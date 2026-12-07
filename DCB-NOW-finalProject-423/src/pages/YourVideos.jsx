import { useState } from 'react';
import { ArrowRight, CheckSquare, Image as ImageIcon, Info, Play, Smartphone, Square, X } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { cn } from '../lib/utils.js';
import { useWorkspace } from '../context/WorkspaceContext.jsx';
import { WatermarkOverlay } from '../components/WatermarkedMedia.jsx';

export function YourVideos() {
  const { currentUser, companies, assets } = useWorkspace();
  const [filter, setFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  if (!currentUser) {
    return <Navigate to="/sign-in" replace />;
  }

  const company = companies.find((c) => c.id === currentUser.companyId) || companies[0];
  const videos = assets.filter(
    (a) => a.companyId === company.id && a.kind === 'video' && !a.removedByClient
  );

  const landscapeVideos = videos.filter((v) => v.aspect !== '9:16');
  const portraitVideos = videos.filter((v) => v.aspect === '9:16');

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
            <span>Videos</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
            Your Videos
          </h1>
          <p className="text-sm text-black/65 dark:text-white/65">
            Landscape stories and portrait-ready edits, organized by format and delivery status.
          </p>
        </header>

        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { id: 'all', label: `ALL VIDEOS · ${videos.length}` },
            { id: '16:9', label: `LANDSCAPE · ${landscapeVideos.length}` },
            { id: '9:16', label: `PORTRAIT · ${portraitVideos.length}` },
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

        {(filter === 'all' || filter === '16:9') && (
          <section className="space-y-5">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
              Landscape / 16:9
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {landscapeVideos.map((video) => {
                const isSelected = selectedIds.includes(video.id);
                const isReleased = video.visibility === 'visible' && video.releaseStatus === 'released';
                const isHidden = video.visibility === 'hidden' || video.releaseStatus === 'not_released';
                const showWatermark = !isReleased && !isHidden && company.watermarkEnabled;

                return (
                  <div
                    key={video.id}
                    className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 space-y-4"
                  >
                    <div
                      onClick={!isHidden ? () => setActiveVideo(video) : undefined}
                      className={cn(
                        'relative aspect-video w-full rounded-xl overflow-hidden bg-[#efeeea] dark:bg-[#181818] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center text-[#141414]/80 dark:text-white/75 p-4 text-center',
                        !isHidden && 'cursor-pointer hover:border-black/30 dark:hover:border-white/30 transition-colors'
                      )}
                    >
                      <div className="relative z-20 flex flex-col items-center">
                        <ImageIcon className="w-5 h-5 mb-2 opacity-45" />
                        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141414] dark:text-white/85">
                          {!isHidden && <Play size={12} />}
                          <span>{isHidden ? 'Video in preparation' : 'Landscape video preview'}</span>
                        </div>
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
                        <h3 className="text-sm font-medium text-[#141414] dark:text-white">{video.title}</h3>
                        <button
                          type="button"
                          onClick={() => toggleSelect(video.id)}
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
                        {video.formatLabel} ·{' '}
                        {isReleased ? 'Download ↓' : isHidden ? 'File withheld' : 'Play preview only'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {(filter === 'all' || filter === '9:16') && (
          <section className="space-y-5">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
              Portrait / 9:16
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {portraitVideos.map((video) => {
                const isSelected = selectedIds.includes(video.id);
                const isReleased = video.visibility === 'visible' && video.releaseStatus === 'released';
                const isHidden = video.visibility === 'hidden' || video.releaseStatus === 'not_released';
                const showWatermark = !isReleased && !isHidden && company.watermarkEnabled;

                return (
                  <div
                    key={video.id}
                    className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 space-y-4"
                  >
                    <div
                      onClick={!isHidden ? () => setActiveVideo(video) : undefined}
                      className={cn(
                        'relative aspect-[4/4] w-full rounded-xl bg-[#efeeea] dark:bg-[#181818] border border-black/10 dark:border-white/10 flex items-center justify-center p-4',
                        !isHidden && 'cursor-pointer hover:border-black/30 dark:hover:border-white/30 transition-colors'
                      )}
                    >
                      <div className="relative h-full aspect-[9/16] rounded-xl overflow-hidden border border-black/15 dark:border-white/10 bg-white dark:bg-[#141414] flex flex-col items-center justify-between py-4 px-3 text-center text-[#141414]/80 dark:text-white/75">
                        <Smartphone size={14} className="opacity-45 relative z-20" />
                        <div className="relative z-20">
                          <div className="inline-flex items-center gap-1 text-[11px] font-medium text-[#141414] dark:text-white/85">
                            {!isHidden && <Play size={10} />}
                            <span>{isHidden ? 'Video in preparation' : 'Portrait video preview'}</span>
                          </div>
                          <p className="text-[9px] text-black/50 dark:text-white/45 mt-1">9:16 · Portrait preview</p>
                        </div>
                        <span className="h-6" />
                        {showWatermark && (
                          <WatermarkOverlay
                            label="DCB NOW / PREVIEW"
                            position="bottom-center"
                            tone="surface"
                            compact
                          />
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-medium text-[#141414] dark:text-white">{video.title}</h3>
                        <button
                          type="button"
                          onClick={() => toggleSelect(video.id)}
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
                        {video.formatLabel} ·{' '}
                        {isReleased ? 'Download ↓' : isHidden ? 'File withheld' : 'Play preview only'}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                  Delivery guide
                </p>
                <h3 className="font-serif text-2xl text-[#141414] dark:text-white">
                  Preview is not release.
                </h3>
                <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                  Watermarked previews are available for review. They do not include a download action.
                </p>
                <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                  Not-yet-released videos remain unavailable until the studio shares them.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/25 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] transition-colors"
                >
                  Contact the Team <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-5 py-4 flex items-start gap-3">
          <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
          <div>
            <p className="text-xs font-medium text-[#141414] dark:text-white">
              Review now. Download when released.
            </p>
            <p className="text-[11px] text-black/55 dark:text-white/55 mt-0.5">
              Only released videos can be downloaded. Watermarks discourage misuse; they cannot prevent screenshots or saving.
            </p>
          </div>
        </section>
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-6 text-[#141414] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">{activeVideo.formatLabel}</p>
                <h3 className="font-serif text-xl">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-full border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#efeeea] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-6 text-center">
              <div className="relative z-20 flex flex-col items-center">
                <Play size={28} className="text-black/45 dark:text-white/45 mb-3" />
                <p className="text-sm text-[#141414] dark:text-white/85">{activeVideo.title}</p>
                <p className="text-xs text-black/50 dark:text-white/50 mt-1">
                  {activeVideo.releaseStatus === 'released'
                    ? 'Released master ready for delivery.'
                    : 'Watermarked client review preview.'}
                </p>
              </div>
              {activeVideo.releaseStatus !== 'released' && company.watermarkEnabled && (
                <WatermarkOverlay
                  label="DCB NOW / VIDEO PREVIEW"
                  position="center"
                  tone="surface"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
