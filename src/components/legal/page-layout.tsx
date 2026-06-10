'use client';

import { useState } from 'react';
import { ChevronDown, Printer } from 'lucide-react';

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  eyebrow?: string;
  title: string;
  lastUpdated: string;
  effective: string;
  sections: LegalSection[];
  children?: React.ReactNode;
}

function handlePrint() {
  if (typeof window !== 'undefined') window.print();
}

export function LegalPageLayout({
  eyebrow = 'LEGAL',
  title,
  lastUpdated,
  effective,
  sections,
  children,
}: LegalPageLayoutProps) {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <section className="bg-[#FAF6EE] !py-12 md:!py-16 border-b border-[#D8D2C2]">
        <div className="container max-w-6xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-eyebrow text-[#C2410C]">§ {eyebrow}</span>
            <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
            <span className="text-eyebrow text-[#6B6C70]">EFF. {effective.toUpperCase()}</span>
          </div>
          <h1 className="text-display-l text-[#1A1B1E]">{title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-spec text-[#6B6C70]">
            <span>
              LAST UPDATED: <strong className="text-[#1A1B1E]">{lastUpdated.toUpperCase()}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              EFFECTIVE: <strong className="text-[#1A1B1E]">{effective.toUpperCase()}</strong>
            </span>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 text-[#06B6D4] hover:text-[#0891B2] transition-colors text-spec focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              PRINT
            </button>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-[#FAF6EE]">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 lg:gap-12">
            {/* TOC — desktop sticky */}
            <aside className="hidden lg:block">
              <nav
                aria-label="Table of contents"
                className="sticky top-[96px] bg-[#F4EFE0] border border-[#D8D2C2] rounded-lg p-5 max-h-[calc(100vh-120px)] overflow-y-auto"
              >
                <p className="text-eyebrow text-[#C2410C] mb-4">§ ON THIS PAGE</p>
                <ol className="space-y-2.5">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="group flex items-start gap-2 text-[#1A1B1E] hover:text-[#C2410C] text-[13px] leading-snug min-h-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm transition-colors"
                      >
                        <span className="num-mono text-[#6B6C70] group-hover:text-[#C2410C] text-[11px] mt-0.5 shrink-0 transition-colors">
                          {s.number}
                        </span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            {/* TOC — mobile accordion */}
            <details
              className="lg:hidden bg-[#F4EFE0] border border-[#D8D2C2] rounded-lg"
              open={mobileTocOpen}
              onToggle={(e) => setMobileTocOpen((e.target as HTMLDetailsElement).open)}
            >
              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer text-[#1A1B1E] text-spec">
                § ON THIS PAGE
                <ChevronDown
                  className={'w-4 h-4 transition-transform text-[#6B6C70] ' + (mobileTocOpen ? 'rotate-180' : '')}
                  aria-hidden="true"
                />
              </summary>
              <ol className="px-4 pb-4 space-y-2.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      className="flex items-start gap-2 text-[#1A1B1E] hover:text-[#C2410C] text-[13px] block min-h-0 min-w-0"
                    >
                      <span className="num-mono text-[#6B6C70] text-[11px] mt-0.5 shrink-0">{s.number}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            {/* Main content */}
            <article className="max-w-[760px]">
              {sections.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="mt-14 first:mt-0 scroll-mt-[96px]"
                >
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="num-mono text-[#C2410C] text-[14px] font-bold">
                      § {s.number}
                    </span>
                    <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
                  </div>
                  <h2 className="text-display-s text-[#1A1B1E]">{s.title}</h2>
                  <div className="mt-5 text-[#1A1B1E] text-[16px] leading-relaxed space-y-4 legal-prose">
                    {s.content}
                  </div>
                </section>
              ))}

              {children}
            </article>
          </div>
        </div>
      </section>

      <style>{`
        .legal-prose h3 {
          font-family: var(--font-display), system-ui, sans-serif;
          font-weight: 600;
          font-size: 20px;
          color: #1A1B1E;
          margin-top: 1.5rem;
          letter-spacing: -0.01em;
        }
        .legal-prose p { color: #4A4B4F; }
        .legal-prose strong { color: #1A1B1E; }
        .legal-prose ul { padding-left: 1.25rem; }
        .legal-prose ul > li { position: relative; padding-left: 1rem; margin-top: 0.5rem; color: #4A4B4F; }
        .legal-prose ul > li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 5px;
          height: 5px;
          border-radius: 999px;
          background: #F59E0B;
        }
        .legal-prose a {
          color: #C2410C;
          text-decoration: underline;
          text-decoration-color: #F59E0B;
          text-underline-offset: 3px;
        }
        .legal-prose a:hover { color: #9A3412; }
        .legal-prose table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
          margin: 1rem 0;
        }
        .legal-prose th,
        .legal-prose td {
          border: 1px solid #D8D2C2;
          padding: 10px 12px;
          text-align: left;
          vertical-align: top;
        }
        .legal-prose th {
          background: #F4EFE0;
          color: #1A1B1E;
          font-weight: 600;
          font-family: var(--font-mono), ui-monospace, monospace;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .legal-prose td { color: #4A4B4F; }
        .legal-prose code {
          font-family: var(--font-mono), ui-monospace, monospace;
          background: #F4EFE0;
          padding: 1px 6px;
          border-radius: 3px;
          font-size: 13px;
          color: #1A1B1E;
        }
      `}</style>
    </>
  );
}
