import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export function RequestPending() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
          Account Request / Submitted
        </p>
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
          You&apos;re on our radar.
        </h1>
        <p className="text-sm text-black/65 dark:text-white/65">
          Your request has been submitted for review. Account access is not active yet.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="w-10 h-10 rounded-full border border-black/15 dark:border-white/20 flex items-center justify-center text-black/70 dark:text-white/80">
              <Clock size={18} />
            </div>
            <span className="px-3.5 py-1 rounded-full border border-black/15 dark:border-white/15 text-[11px] text-black/70 dark:text-white/75">
              Pending approval
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
              Thanks for introducing your business.
            </h2>
            <p className="text-xs md:text-sm text-black/60 dark:text-white/60 leading-relaxed">
              The DCB NOW team will review your details and may reach out for more information. There is nothing else you need to submit right now.
            </p>
          </div>

          <hr className="border-black/10 dark:border-white/10" />

          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Next steps
            </p>
            <ol className="space-y-2.5 text-xs md:text-sm text-black/75 dark:text-white/80">
              <li>1. Watch the inbox used for your request.</li>
              <li>2. If approved, open your account invitation.</li>
              <li>3. Set your password and access your private company content.</li>
            </ol>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
            >
              Return to Home <ArrowRight size={13} />
            </Link>
            <Link
              to="/sign-in"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-black/20 dark:border-white/20 text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              Back to Sign In
            </Link>
          </div>
        </section>

        <aside className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
            Before you sign in
          </p>
          <h2 className="font-serif text-2xl text-[#141414] dark:text-white leading-snug">
            Access starts with an invitation.
          </h2>
          <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
            Submitting a request does not create an active account. Please wait for an approval email before trying to sign in.
          </p>
          <hr className="border-black/10 dark:border-white/10" />
          <p className="text-xs text-black/55 dark:text-white/55 leading-relaxed">
            Need to correct your details? Contact the DCB NOW team through Contact Us.
          </p>
          <p className="text-[11px] text-black/45 dark:text-white/45 leading-relaxed">
            No password is emailed to our staff. You choose it yourself after approval.
          </p>
        </aside>
      </div>
    </div>
  );
}
