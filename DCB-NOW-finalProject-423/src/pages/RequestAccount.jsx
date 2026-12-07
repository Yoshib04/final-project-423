import { useState } from 'react';
import { ArrowRight, CheckSquare, Info, Square } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils.js';
import { useWorkspace } from '../context/WorkspaceContext.jsx';

const serviceOptions = [
  'Photography',
  'Video',
  'Drone',
  'Websites',
  'Logos & Graphics',
];

const businessTypes = [
  'Creative studio',
  'Real estate & architecture',
  'Hospitality & dining',
  'Local retail & service',
  'Events & entertainment',
  'Other',
];

export function RequestAccount() {
  const { submitAccountRequest } = useWorkspace();
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState([]);
  const [projectNotes, setProjectNotes] = useState('');
  const [error, setError] = useState(null);

  const toggleService = (svc) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!companyName.trim() || !businessType || !contactName.trim() || !contactEmail.trim()) {
      setError('Please complete all required fields marked with *.');
      return;
    }
    submitAccountRequest({
      companyName: companyName.trim(),
      businessType,
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      serviceNeeds: selectedServices.length > 0 ? selectedServices : ['Photography'],
      projectNotes: projectNotes.trim(),
    });
    navigate('/request-pending');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
          Client Access / Request an Account
        </p>
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-[#141414] dark:text-white">
          Let&apos;s make room for your brand.
        </h1>
        <p className="text-sm text-black/65 dark:text-white/65 max-w-2xl">
          Tell us about your company and the content you need. Our team reviews every request before opening a private workspace.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 md:p-8 space-y-6"
        >
          <h2 className="font-serif text-2xl md:text-3xl text-[#141414] dark:text-white">
            Request an Account
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="req-company" className="block text-xs font-medium text-[#141414] dark:text-white">
                Company name *
              </label>
              <input
                id="req-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Your company"
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/35 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="req-type" className="block text-xs font-medium text-[#141414] dark:text-white">
                Business type *
              </label>
              <select
                id="req-type"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm text-[#141414] dark:text-white focus:outline-none focus:border-black dark:focus:border-white"
              >
                <option value="">Select business type</option>
                {businessTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="req-name" className="block text-xs font-medium text-[#141414] dark:text-white">
                Contact name *
              </label>
              <input
                id="req-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/35 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="req-email" className="block text-xs font-medium text-[#141414] dark:text-white">
                Contact email *
              </label>
              <input
                id="req-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-2.5 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/35 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
              Service needs · Select all that apply
            </p>
            <div className="flex flex-wrap gap-2.5">
              {serviceOptions.map((svc) => {
                const active = selectedServices.includes(svc);
                return (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => toggleService(svc)}
                    className={cn(
                      'inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap',
                      active
                        ? 'bg-[#efeeea] text-[#141414] border-black/40 font-semibold dark:bg-white dark:text-[#0c0c0c] dark:border-white'
                        : 'bg-transparent text-black/75 dark:text-white/80 border-black/15 dark:border-white/20 hover:border-black/40 dark:hover:border-white/40'
                    )}
                  >
                    {active ? <CheckSquare size={12} /> : <Square size={12} />}
                    <span>{svc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="req-notes" className="block text-xs font-medium text-[#141414] dark:text-white">
              Tell us about your project
            </label>
            <textarea
              id="req-notes"
              rows={4}
              value={projectNotes}
              onChange={(e) => setProjectNotes(e.target.value)}
              placeholder="Share your goals, the content you need, and any helpful context."
              className="w-full rounded-xl bg-[#f7f6f3] dark:bg-[#1c1c1c] border border-black/15 dark:border-white/15 px-4 py-3 text-sm text-[#141414] dark:text-white placeholder:text-black/40 dark:placeholder:text-white/35 focus:outline-none focus:border-black dark:focus:border-white"
            />
          </div>

          <p className="text-[11px] text-black/45 dark:text-white/45">
            * Required fields. Please do not include passwords or sensitive information.
          </p>

          {error && (
            <p className="text-xs text-red-600 dark:text-red-400 rounded-xl bg-red-500/10 border border-red-500/20 p-3">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#efeeea] text-[#141414] border border-black/25 hover:bg-[#e5e3dc] dark:bg-white dark:text-[#0c0c0c] dark:border-white dark:hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              Submit Request <ArrowRight size={13} />
            </button>
            <Link
              to="/sign-in"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-black/20 dark:border-white/20 text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              Back to Sign In
            </Link>
          </div>
        </form>

        <aside className="lg:col-span-4 space-y-6">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 dark:text-white/50">
              What happens next
            </p>
            <h2 className="font-serif text-3xl text-[#141414] dark:text-white">
              A personal introduction.
            </h2>
            <div className="space-y-3 text-xs md:text-sm text-black/65 dark:text-white/65 leading-relaxed">
              <p>01 / We review your company details and service needs.</p>
              <p>02 / We may contact you to discuss the project or confirm account access.</p>
              <p>03 / If approved, you receive an invitation to set your own password.</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 flex items-start gap-3">
            <Info size={16} className="shrink-0 mt-0.5 text-black/55 dark:text-white/55" />
            <div>
              <p className="text-xs font-medium text-[#141414] dark:text-white">
                Your password stays yours
              </p>
              <p className="text-[11px] text-black/55 dark:text-white/55 mt-1 leading-relaxed">
                We never ask you to email a password, and no password is sent to staff.
              </p>
            </div>
          </div>

          <p className="text-xs text-black/50 dark:text-white/50 leading-relaxed">
            Project scope, contracts, and payment are arranged directly with DCB NOW — not through this website.
          </p>
        </aside>
      </div>
    </div>
  );
}
