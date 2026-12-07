import { useState } from 'react';
import { ChevronDown, Info, Lock, MessageSquare, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../lib/utils.js';
import { useWorkspace } from '../context/WorkspaceContext.jsx';

const faqGroups = [
  {
    group: 'Our Services',
    items: [
      {
        question: 'Do you work with businesses outside of real estate?',
        answer:
          "Yes. While real estate, architectural, and hospitality clients are our core focus, we regularly work with local businesses of all kinds — restaurants, retail, events, and more. We offer photography, videography, drone coverage, website creation and reworks, logos, and graphic design. Reach out to discuss your project and we'll let you know if we're a good fit.",
      },
      {
        question: 'What media services do you offer?',
        answer:
          'We deliver professional ground photography, landscape and vertical videography, drone coverage, custom website creation and redesigns, and logos & graphic identity packages.',
      },
      {
        question: 'Do you offer drone photography and videography?',
        answer:
          'Yes. Aerial photography and video can be bundled with any commercial, hospitality, or local business shoot to give your brand broader context.',
      },
      {
        question: 'What equipment do you shoot with?',
        answer:
          'We utilize professional mirrorless bodies including Sony A7V and A6700 with GM II lenses, stabilized gimbals, cinema lighting, and DaVinci Resolve Studio color pipelines.',
      },
      {
        question: 'How long does post-production typically take?',
        answer:
          'Our standardized capture-to-delivery pipeline delivers edited review previews in 48–72 hours depending on project scope.',
      },
    ],
  },
  {
    group: 'Process & Contracts',
    items: [
      {
        question: 'Can I pay through the website?',
        answer:
          'No. Project scope, contracts, and payment are arranged directly with the DCB NOW team — never through this website.',
      },
      {
        question: 'How are contracts handled?',
        answer:
          'All contracts and payment terms are handled personally with a written agreement between your business and DCB NOW.',
      },
      {
        question: 'Do you offer ongoing social media content retainers?',
        answer:
          'We evaluate retainer requests on a case-by-case basis depending on capacity and scope. These are arranged directly through a contract — not through the website. Reach out to start the conversation.',
      },
    ],
  },
  {
    group: 'Client Access & Deliverables',
    items: [
      {
        question: 'How do I access my content after the shoot?',
        answer:
          'Open Your Content while signed in with your approved company account. Your company collection is private to its approved contacts.',
      },
      {
        question: 'Will my previews be watermarked?',
        answer:
          'Previews are shared for review before release with a DCB NOW watermark. Downloads are offered only for released files, which are delivered unwatermarked.',
      },
      {
        question: 'Can I select, favorite, or delete my files from the portal?',
        answer:
          "Yes. Inside Your Photos, you can favorite the shots you want to keep or remove unwanted photos from your company's collection without deleting the studio archive.",
      },
    ],
  },
];

export function FAQ() {
  const { currentUser, reviews, submitReview } = useWorkspace();
  const [openKey, setOpenKey] = useState(null);
  const [showAllQuestions, setShowAllQuestions] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (rating < 1 || !reviewText.trim()) return;
    submitReview(rating, reviewText);
    setRating(0);
    setReviewText('');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3500);
  };

  if (currentUser) {
    return (
      <div className="pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 space-y-10">
          <header className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
              FAQ / Client Feedback Hub
            </p>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
              Answers &amp; honest feedback.
            </h1>
            <p className="text-sm text-black/65 dark:text-white/65">
              A little clarity about the process, and a place for {currentUser.companyName} to share its experience.
            </p>
          </header>

          <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#141414] dark:text-white pb-4 border-b border-black/10 dark:border-white/10">
              Common questions
            </h2>
            <div className="divide-y divide-black/10 dark:divide-white/10">
              <div className="py-4">
                <h3 className="text-sm font-medium text-[#141414] dark:text-white">
                  How do I access my company&apos;s content?
                </h3>
                <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-1.5">
                  Open Your Content while signed in. Your company collection is private to its approved contacts.
                </p>
              </div>
              <div className="py-4">
                <h3 className="text-sm font-medium text-[#141414] dark:text-white">
                  Why are some previews watermarked?
                </h3>
                <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-1.5">
                  Previews are shared for review before release. Downloads are offered only for released files. Watermarks discourage misuse; they cannot prevent screenshots or saving.
                </p>
              </div>
              <div className="py-4">
                <h3 className="text-sm font-medium text-[#141414] dark:text-white">
                  Can I pay or sign a contract here?
                </h3>
                <p className="text-xs md:text-sm text-black/60 dark:text-white/60 mt-1.5">
                  No. Project scope, contracts, and payment are arranged directly with the DCB NOW team.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowAllQuestions((prev) => !prev)}
                aria-expanded={showAllQuestions}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white cursor-pointer select-none transition-colors"
              >
                <span>View all service &amp; process questions</span>
                <ChevronDown
                  size={15}
                  className={cn(
                    'transition-transform duration-300 ease-out',
                    showAllQuestions && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {showAllQuestions && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 space-y-6">
                      {faqGroups.map((grp) => (
                        <div key={grp.group} className="space-y-2">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                            {grp.group}
                          </p>
                          <div className="divide-y divide-black/10 dark:divide-white/10">
                            {grp.items.map((item, idx) => {
                              const key = `${grp.group}-${idx}`;
                              const isOpen = openKey === key;
                              return (
                                <div key={key} className="py-3">
                                  <button
                                    type="button"
                                    onClick={() => setOpenKey(isOpen ? null : key)}
                                    aria-expanded={isOpen}
                                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
                                  >
                                    <span className="text-sm font-medium text-[#141414] dark:text-white group-hover:opacity-80 transition-opacity">
                                      {item.question}
                                    </span>
                                    <ChevronDown
                                      size={16}
                                      className={cn(
                                        'shrink-0 text-black/50 dark:text-white/50 transition-transform duration-300 ease-out',
                                        isOpen && 'rotate-180'
                                      )}
                                    />
                                  </button>
                                  <AnimatePresence initial={false}>
                                    {isOpen && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                      >
                                        <p className="text-xs md:text-sm text-black/65 dark:text-white/65 pt-2 pb-1 leading-relaxed">
                                          {item.answer}
                                        </p>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleReviewSubmit}
              className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mb-1">
                    Write a review
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
                    Share your experience
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] text-black/70 dark:text-white/75 whitespace-nowrap">
                  Signed in · {currentUser.companyName}
                </span>
              </div>

              <p className="text-xs md:text-sm text-black/60 dark:text-white/60">
                Your review is associated with your company account. Please share your own experience and avoid private project details.
              </p>

              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.18em] text-black/55 dark:text-white/55">
                  Rating *
                </label>
                <div className="flex items-center gap-4">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className="flex flex-col items-center gap-1 group cursor-pointer"
                    >
                      <Star
                        size={22}
                        className={cn(
                          'transition-colors',
                          num <= rating
                            ? 'fill-[#141414] text-[#141414] dark:fill-white dark:text-white'
                            : 'text-black/30 dark:text-white/30 group-hover:text-black/70 dark:group-hover:text-white/70'
                        )}
                      />
                      <span className="text-[10px] tabular-nums text-black/50 dark:text-white/50">
                        {num}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-black/45 dark:text-white/45">
                  {rating > 0 ? `${rating} out of 5 stars selected` : 'No rating selected · Choose 1–5 stars'}
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="review-text"
                  className="block text-xs font-medium text-[#141414] dark:text-white"
                >
                  Your review *
                </label>
                <textarea
                  id="review-text"
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="What was it like working with DCB NOW?"
                  className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1a1a1a] border border-black/15 dark:border-white/15 px-4 py-3 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40 focus:outline-none focus:border-black dark:focus:border-white"
                />
              </div>

              {submittedNotice && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  Thank you — your review has been added to Client reviews.
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={rating < 1 || !reviewText.trim()}
                  className="px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] disabled:opacity-40 cursor-pointer transition-colors"
                >
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRating(0);
                    setReviewText('');
                  }}
                  className="px-6 py-2.5 rounded-full border border-black/20 dark:border-white/20 text-[11px] font-medium uppercase tracking-[0.16em] text-black/75 dark:text-white/80 hover:border-black/40 dark:hover:border-white/40 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>

            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl text-[#141414] dark:text-white">
                  Client reviews
                </h2>
                <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/65 dark:text-white/65">
                  {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </span>
              </div>

              {reviews.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <MessageSquare className="w-6 h-6 mx-auto text-black/30 dark:text-white/30" />
                  <h3 className="font-serif text-xl text-[#141414] dark:text-white">No reviews yet.</h3>
                  <p className="text-xs text-black/55 dark:text-white/55 max-w-xs mx-auto leading-relaxed">
                    Authentic client feedback will appear here after it is submitted.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl bg-[#f7f6f3] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#141414] dark:text-white">
                          {rev.companyName}
                        </span>
                        <span className="text-[11px] text-black/45 dark:text-white/45">{rev.createdAt}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            size={12}
                            className={cn(
                              n <= rev.rating
                                ? 'fill-[#141414] text-[#141414] dark:fill-white dark:text-white'
                                : 'text-black/20 dark:text-white/20'
                            )}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-black/70 dark:text-white/75 leading-relaxed">
                        {rev.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="rounded-2xl bg-[#f7f6f3] dark:bg-[#181818] border border-black/10 dark:border-white/10 p-4 flex items-start gap-3">
                <Info size={16} className="shrink-0 mt-0.5 text-black/50 dark:text-white/50" />
                <div>
                  <p className="text-xs font-medium text-[#141414] dark:text-white">Your voice matters</p>
                  <p className="text-[11px] text-black/55 dark:text-white/55 mt-1 leading-relaxed">
                    Share honest feedback from your project. Submitted reviews appear directly in Client reviews above.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-14 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/55 mb-3">
          Queries
        </p>
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#141414] dark:text-white mb-4">
          FAQ
        </h1>
        <p className="text-xs md:text-sm max-w-md mx-auto text-black/65 dark:text-white/65">
          Common questions about our media services, process, and client access.
        </p>
      </section>

      <section className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-[#141414] dark:text-white">
            Everything You Need to Know
          </h2>
          <p className="text-xs text-black/55 dark:text-white/55 mt-1.5">
            If your question isn&apos;t listed here, reach out directly — we&apos;re happy to talk through your project.
          </p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-8">
          {faqGroups.map((grp) => (
            <div key={grp.group} className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                {grp.group}
              </p>
              <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-black/10 dark:border-white/10">
                {grp.items.map((item, idx) => {
                  const key = `${grp.group}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={key} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
                      >
                        <span className="font-serif text-lg md:text-xl text-[#141414] dark:text-white group-hover:opacity-80 transition-opacity">
                          {item.question}
                        </span>
                        <ChevronDown
                          size={18}
                          className={cn(
                            'shrink-0 text-black/45 dark:text-white/45 transition-transform duration-300 ease-out',
                            isOpen && 'rotate-180'
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-xs md:text-sm text-black/65 dark:text-white/65 leading-relaxed max-w-2xl">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center space-y-2">
          <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            Clients Only
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-[#141414] dark:text-white">
            Client Feedback Hub
          </h2>
          <p className="text-xs text-black/55 dark:text-white/55 max-w-md mx-auto">
            Verified clients can share their experience working with DCB NOW. Sign in to leave a review or read what others have said.
          </p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-8">
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                Write a review
              </p>
              <h3 className="font-serif text-xl md:text-2xl text-[#141414] dark:text-white mt-1">
                Share your experience
              </h3>
            </div>

            <div className="rounded-2xl border border-dashed border-black/20 dark:border-white/20 bg-[#f7f6f3] dark:bg-[#171717] p-8 md:p-10 text-center space-y-4">
              <div className="w-10 h-10 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center mx-auto text-black/55 dark:text-white/60">
                <Lock size={16} />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif text-lg text-[#141414] dark:text-white">
                  Sign in to write a review
                </h4>
                <p className="text-xs text-black/55 dark:text-white/55 max-w-sm mx-auto leading-relaxed">
                  Reviews are only available to verified clients with an active account. If you&apos;ve worked with us and don&apos;t have access, contact us to get set up.
                </p>
              </div>
              <Link
                to="/sign-in"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>

          <hr className="border-black/10 dark:border-white/10" />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                  Client reviews
                </p>
                <h3 className="font-serif text-xl md:text-2xl text-[#141414] dark:text-white mt-1">
                  What clients say
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] tabular-nums text-black/60 dark:text-white/60">
                {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>

            {reviews.length === 0 ? (
              <div className="rounded-2xl bg-[#f7f6f3] dark:bg-[#171717] border border-black/10 dark:border-white/10 p-8 text-center space-y-2">
                <MessageSquare className="w-5 h-5 mx-auto text-black/35 dark:text-white/35" />
                <h4 className="font-serif text-lg text-[#141414] dark:text-white">No reviews yet</h4>
                <p className="text-xs text-black/55 dark:text-white/55 max-w-xs mx-auto">
                  Be the first to share your experience. Reviews from signed-in clients will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl bg-[#f7f6f3] dark:bg-[#171717] border border-black/10 dark:border-white/10 p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#141414] dark:text-white">{rev.companyName}</span>
                      <span className="text-[11px] text-black/45 dark:text-white/45">{rev.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={12}
                          className={cn(
                            n <= rev.rating
                              ? 'fill-[#141414] text-[#141414] dark:fill-white dark:text-white'
                              : 'text-black/20 dark:text-white/20'
                          )}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-black/70 dark:text-white/75 leading-relaxed">{rev.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
