import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const founders = [
  {
    name: 'D',
    role: 'Co-Founder / Photo & Video (Vertical)',
    description:
      'Expert in vertical media formatting and agile capture techniques. Specializes in streamlining our internal operations and client sales.',
  },
  {
    name: 'C',
    role: 'Co-Founder / Photo & Video (Horizontal) / Technical Lead',
    description:
      'Brings high-fidelity mirrorless horizontal capture to the team. Leads on-site shoot setups and manages our primary lighting and cinema-grade gear.',
  },
  {
    name: 'B',
    role: 'Co-Founder / Web & Brand Design / Post-Production',
    description:
      'The creative backbone for digital design. Orchestrates website maintenance, logo development, and handles rigorous video editing and post-production grades.',
  },
];

export function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Hero Card */}
      <section className="rounded-3xl bg-[#efeeea] dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/55 mb-4">
          Digital Content Branding
        </p>
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-[#141414] dark:text-white mb-5">
          About Us
        </h1>
        <p className="text-sm md:text-base max-w-xl mx-auto text-black/65 dark:text-white/65 mb-8">
          Three friends. One creative vision. Photography, film, and digital design for local businesses.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/20 dark:border-white/25 bg-white dark:bg-transparent hover:bg-[#141414] hover:text-white dark:hover:bg-white dark:hover:text-[#0c0c0c] text-[11px] font-medium uppercase tracking-[0.16em] text-[#141414] dark:text-white transition-colors"
        >
          View Our Work <ArrowRight size={14} />
        </Link>
      </section>

      {/* Mission Statement */}
      <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-14 md:px-12 text-center">
        <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-[#141414] dark:text-white mb-3">
          A shared vision, brought to life.
        </h2>
        <p className="text-xs md:text-sm text-black/55 dark:text-white/55 mb-10">
          Quality multimedia. A seamless process. Content that captures what makes your business yours.
        </p>

        <div className="max-w-3xl mx-auto border border-black/10 dark:border-white/10 rounded-2xl p-8 md:p-10 bg-[#f7f6f3] dark:bg-[#111111]">
          <p className="text-[10px] uppercase tracking-[0.22em] text-black/45 dark:text-white/45 mb-5">
            Our Mission
          </p>
          <blockquote className="text-xl md:text-3xl font-light leading-relaxed text-[#141414] dark:text-white/90 mb-6">
            &ldquo;To provide clients with seamless, quality multimedia solutions that elevate their digital presence and brand marketing. We work directly with business clients to help capture their brand vision.&rdquo;
          </blockquote>
          <p className="text-xs md:text-sm text-black/60 dark:text-white/60">
            DCB stands for Digital Content Branding. We deliver photos, video, drone, websites, and logos/graphics with quality and fast, efficient turnaround.
          </p>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-14 md:px-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-[#141414] dark:text-white">
            Meet the Team
          </h2>
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mt-2">
            Meet the people behind DCB NOW.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {founders.map((founder) => (
            <div
              key={founder.name}
              className="rounded-2xl bg-[#f7f6f3] dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 p-6 text-center flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-2xl text-[#141414] dark:text-white mb-2">
                  {founder.name}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.16em] text-black/50 dark:text-white/50 mb-4 min-h-[32px]">
                  {founder.role}
                </p>
                <p className="text-xs md:text-sm text-black/65 dark:text-white/65 leading-relaxed">
                  {founder.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 px-6 py-14 md:px-12 text-center">
        <h2 className="text-3xl font-serif text-[#141414] dark:text-white mb-3">
          Our Story
        </h2>
        <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 dark:text-white/45 max-w-2xl mx-auto mb-6">
          Three best friends at a group photoshoot realized their cameras and equipment could help local businesses.
        </p>
        <p className="text-sm md:text-base text-black/70 dark:text-white/70 max-w-2xl mx-auto leading-relaxed">
          It started with a photoshoot among three best friends. We realized the cameras and equipment we used for ourselves could help local businesses tell their stories. A few days later, we began building Digital Content Branding — bringing photography, video, drone, and web design together with quality and efficient turnaround.
        </p>
      </section>
    </div>
  );
}
