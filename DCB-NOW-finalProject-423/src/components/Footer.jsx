import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/15 bg-[#f7f6f3] dark:bg-[#0c0c0c] mt-16 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-4 flex justify-center md:justify-start text-center md:text-left">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
              Inquiries
            </span>
            <a
              href="mailto:hello@dcbnow.test"
              className="text-xs font-medium text-black dark:text-white hover:opacity-75 transition-opacity"
            >
              hello@dcbnow.test
            </a>
            <span className="text-[10px] text-black/40 dark:text-white/40">
              Prototype contact · not a verified live address
            </span>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col items-center justify-center gap-2">
          <Link
            to="/"
            className="text-sm font-semibold tracking-[0.18em] uppercase text-black dark:text-white flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 bg-black dark:bg-white rounded-full inline-block" />
            <span>DCB NOW</span>
          </Link>
          <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
            Digital Content Branding
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col items-center md:items-end text-center md:text-right gap-2">
          <p className="text-[11px] text-black/45 dark:text-white/45">
            &copy; {new Date().getFullYear()} DCB NOW, LLC.
          </p>
          <div className="flex items-center gap-2 text-[11px] text-black/65 dark:text-white/65">
            <Link to="/about" className="hover:text-black dark:hover:text-white transition-colors">
              About
            </Link>
            <span aria-hidden="true" className="opacity-35">/</span>
            <Link to="/work" className="hover:text-black dark:hover:text-white transition-colors">
              Our Work
            </Link>
            <span aria-hidden="true" className="opacity-35">/</span>
            <Link to="/faq" className="hover:text-black dark:hover:text-white transition-colors">
              FAQ
            </Link>
            <span aria-hidden="true" className="opacity-35">/</span>
            <Link to="/contact" className="hover:text-black dark:hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
