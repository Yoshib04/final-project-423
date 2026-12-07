import { ArrowRight, Instagram, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/55 mb-4">
          Contact
        </p>
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#141414] dark:text-white mb-5">
          Contact Us
        </h1>
        <p className="text-sm md:text-base max-w-lg mx-auto text-black/65 dark:text-white/65 mb-8">
          Let&apos;s talk about your next project. Photography, film, websites, and design — all in one place.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white transition-colors"
        >
          Explore Our Work <ArrowRight size={14} />
        </Link>
      </section>

      <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-12 md:px-10 text-center space-y-10">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-[#141414] dark:text-white">
            Let&apos;s create something together.
          </h2>
          <p className="text-xs md:text-sm text-black/60 dark:text-white/60">
            Tell us what you have in mind, and we&apos;ll explore how DCB NOW can help.
          </p>
          <p className="text-xs md:text-sm text-black/65 dark:text-white/65 leading-relaxed pt-2">
            Ready to elevate your digital presence? Reach out to discuss how we can work together. DCB works directly with local business clients across photography, videography, drone, websites, logos, and graphic design. We handle contracts directly and do not collect payment through this website.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[#f7f6f3] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 p-8 flex flex-col items-center text-center space-y-4">
            <MapPin className="h-5 w-5 text-black/45 dark:text-white/45" />
            <div>
              <h3 className="font-serif text-xl text-[#141414] dark:text-white mb-1.5">Office</h3>
              <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                411 W Walnut, Suite 1
                <br />
                Chicago / Northbrook Area
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#f7f6f3] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 p-8 flex flex-col items-center text-center space-y-4">
            <Mail className="h-5 w-5 text-black/45 dark:text-white/45" />
            <div>
              <h3 className="font-serif text-xl text-[#141414] dark:text-white mb-1.5">Email</h3>
              <a
                href="mailto:hello@dcbnow.test"
                className="text-xs text-black/65 dark:text-white/65 hover:text-black dark:hover:text-white transition-colors"
              >
                hello@dcbnow.test
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-[#f7f6f3] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 p-8 flex flex-col items-center text-center space-y-4">
            <Instagram className="h-5 w-5 text-black/45 dark:text-white/45" />
            <div>
              <h3 className="font-serif text-xl text-[#141414] dark:text-white mb-1.5">Social</h3>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-black/65 dark:text-white/65 hover:text-black dark:hover:text-white transition-colors"
              >
                @dcbnow
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
