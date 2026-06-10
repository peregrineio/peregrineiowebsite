'use client';

import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface Post {
  title: string;
  excerpt: string;
  category: 'Engineering' | 'Operations' | 'Marketing' | 'Compliance' | 'Colorado';
  author: string;
  date: string;
  readTime: string;
}

const featured: Post = {
  title: 'Why your CRM should be custom (and when it absolutely shouldn’t be)',
  excerpt:
    'The "buy vs build" decision for ops software, framed by what your business actually needs to track — and the two cases where Salesforce is still the right answer.',
  category: 'Operations',
  author: 'Sam Shahin',
  date: 'June 1, 2026',
  readTime: '7 min',
};

const posts: Post[] = [
  {
    title: "What 'WCAG 2.1 AA' actually means for a small business website",
    excerpt:
      'The accessibility standard everyone references, in plain terms — with a 12-item checklist your team can run today.',
    category: 'Compliance',
    author: 'Sam Shahin',
    date: 'May 24, 2026',
    readTime: '6 min',
  },
  {
    title: 'Aurora’s new business license process, step by step',
    excerpt:
      'A walkthrough for service operators relocating to or expanding into Aurora — with the exact forms, fees, and timeline.',
    category: 'Colorado',
    author: 'Colorado CMO',
    date: 'May 17, 2026',
    readTime: '8 min',
  },
  {
    title: 'Why we left no-code (and what we use instead)',
    excerpt:
      'The migration story behind moving 14 client builds off no-code platforms — what broke, what didn’t, and the stack we settled on.',
    category: 'Engineering',
    author: 'Sam Shahin',
    date: 'May 10, 2026',
    readTime: '9 min',
  },
  {
    title: 'The honest math on Meta ads for HVAC contractors in 2026',
    excerpt:
      'A worked example for an HVAC shop — CAC, AOV, and the breakeven point where Meta stops being the right channel.',
    category: 'Marketing',
    author: 'Justin Washington',
    date: 'May 3, 2026',
    readTime: '7 min',
  },
  {
    title: 'Colorado Privacy Act for the operator who didn’t read it',
    excerpt:
      'A practical overview of CPA obligations for service businesses operating in Colorado — what to disclose, who to email, and the GPC question.',
    category: 'Colorado',
    author: 'Sam Shahin',
    date: 'April 26, 2026',
    readTime: '10 min',
  },
  {
    title: 'How we structure SLAs that don’t blow up at month six',
    excerpt:
      'The exact SLA template we use, including the change-order ledger and the auto-renewal language that survived our last legal review.',
    category: 'Operations',
    author: 'Sam Shahin',
    date: 'April 19, 2026',
    readTime: '8 min',
  },
];

const filters = ['All', 'Engineering', 'Operations', 'Marketing', 'Compliance', 'Colorado'] as const;

function Pill({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        'inline-flex items-center justify-center h-9 px-4 rounded-full border text-[13px] font-medium transition-colors min-h-0 min-w-0',
        active
          ? 'bg-[#F59E0B] text-[#1A1B1E] border-[#F59E0B]'
          : 'bg-transparent text-[#4A4B4F] border-[#D8D2C2] hover:bg-[#F4EFE0] hover:text-[#1A1B1E]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

export function ResourcesPage() {
  const [active, setActive] = useState<(typeof filters)[number]>('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const visiblePosts = useMemo(
    () => (active === 'All' ? posts : posts.filter((p) => p.category === active)),
    [active],
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#FAF6EE]" aria-labelledby="resources-hero-headline">
        <div className="container">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-eyebrow text-[#C2410C]">§ RESOURCES</span>
            <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
            <span className="text-eyebrow text-[#6B6C70]">{posts.length + 1} POSTS · ONE / WEEK</span>
          </div>

          <div className="max-w-4xl">
            <h1 id="resources-hero-headline" className="text-display-xl text-[#1A1B1E]">
              Plainspoken posts on running a serious operation.
            </h1>
            <p className="mt-8 text-body-xl text-[#4A4B4F] max-w-2xl">
              Engineering, operations, marketing, compliance — plus a growing library of
              Colorado-specific guides for operators in Aurora and Denver Metro.
            </p>
          </div>
        </div>
      </section>

      {/* Filter bar — sticky */}
      <div className="sticky top-[72px] z-30 bg-[#FAF6EE]/95 backdrop-blur-[6px] border-y border-[#D8D2C2]">
        <div className="container py-4 flex flex-wrap items-center gap-3">
          <span className="text-eyebrow text-[#6B6C70] mr-2">§ FILTER</span>
          {filters.map((f) => (
            <Pill key={f} label={f} active={active === f} onClick={() => setActive(f)} />
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="bg-[#FAF6EE] !py-14">
        <div className="container">
          <article className="bg-[#F4EFE0] border border-[#D8D2C2] border-l-4 border-l-[#F59E0B] rounded-lg p-8 md:p-10">
            <div className="flex items-center gap-3">
              <span className="text-eyebrow text-[#C2410C]">§ FEATURED</span>
              <span aria-hidden="true" className="text-[#D8D2C2]">·</span>
              <span className="text-eyebrow text-[#6B6C70]">{featured.category.toUpperCase()}</span>
            </div>
            <h2 className="text-display-m text-[#1A1B1E] mt-5">{featured.title}</h2>
            <p className="mt-5 text-body-l text-[#4A4B4F] max-w-3xl">{featured.excerpt}</p>
            <div className="mt-6 flex items-center flex-wrap gap-x-4 gap-y-2 text-spec text-[#6B6C70]">
              <span className="num-mono text-[#1A1B1E]">{featured.author.toUpperCase()}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.date.toUpperCase()}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.readTime.toUpperCase()} READ</span>
            </div>
            <a
              href="#"
              aria-disabled="true"
              title="Coming soon"
              className="mt-6 link-amber inline-flex items-center gap-1 text-[14px] font-semibold text-[#1A1B1E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
            >
              Read post
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      {/* Post grid */}
      <section className="bg-[#FAF6EE] !pt-0">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePosts.map((p) => (
              <article
                key={p.title}
                className="group bg-[#FAF6EE] border border-[#D8D2C2] rounded-lg overflow-hidden flex flex-col hover:border-[#1A1B1E]/20 hover:shadow-lift transition-all duration-200"
              >
                {/* Category band */}
                <div className="bg-[#F4EFE0] border-b border-[#D8D2C2] px-5 py-3 flex items-center justify-between">
                  <span className="text-eyebrow text-[#C2410C]">{p.category.toUpperCase()}</span>
                  <span className="text-spec-s text-[#6B6C70]">{p.readTime.toUpperCase()}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-display-s text-[#1A1B1E]" style={{ fontSize: '20px', lineHeight: 1.2 }}>
                    {p.title}
                  </h3>
                  <p className="mt-3 text-body-s text-[#4A4B4F] leading-relaxed flex-1">{p.excerpt}</p>
                  <p className="mt-4 pt-4 border-t border-[#D8D2C2] text-spec-s text-[#6B6C70] flex items-center gap-2">
                    <span className="text-[#1A1B1E]">{p.author.toUpperCase()}</span>
                    <span aria-hidden="true">·</span>
                    <span>{p.date.toUpperCase()}</span>
                  </p>
                </div>
              </article>
            ))}
            {visiblePosts.length === 0 && (
              <p className="text-[#6B6C70] text-spec">No posts in this category yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="bg-[#F4EFE0] border-y border-[#D8D2C2]">
        <div className="container max-w-2xl mx-auto text-center">
          <p className="text-eyebrow text-[#C2410C] mb-4">§ ONE POST PER WEEK</p>
          <h2 className="text-display-m text-[#1A1B1E]">Get one post a week. Nothing else.</h2>
          {subscribed ? (
            <p className="mt-8 text-body-l text-[#1A1B1E]">
              Thanks. We&rsquo;ll be in touch.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <label htmlFor="resources-subscribe" className="sr-only">
                Email
              </label>
              <input
                id="resources-subscribe"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@operator.com"
                className="flex-1 h-12 rounded-md border border-[#D8D2C2] bg-[#FAF6EE] px-4 text-[15px] text-[#1A1B1E] placeholder:text-[#6B6C70] focus:outline-none focus:border-[#F59E0B] focus:ring-4 focus:ring-[#F59E0B]/15 transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-5 text-spec-s text-[#6B6C70]">
            ONE EMAIL PER WEEK · UNSUBSCRIBE IN ONE CLICK · YOUR EMAIL IS NEVER SOLD ·{' '}
            <a href="/privacy" className="text-[#06B6D4] hover:text-[#0891B2] underline underline-offset-2 min-h-0 min-w-0">
              PRIVACY POLICY
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
