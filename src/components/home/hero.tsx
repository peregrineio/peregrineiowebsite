import Link from 'next/link';

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-[#FAF6EE] min-h-[680px] md:min-h-[760px] pt-16 md:pt-20 lg:pt-24 pb-24 md:pb-32"
      aria-labelledby="hero-headline"
    >
      {/* Background video — Field Light duotone */}
      <div className="absolute inset-0 z-0 motion-reduce:hidden" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'grayscale(85%) contrast(108%) brightness(0.92) saturate(110%)' }}
        >
          <source src="/herovid.mp4" type="video/mp4" />
        </video>

        {/* Amber duotone wash */}
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            background:
              'linear-gradient(135deg, rgba(245,158,11,0.28) 0%, rgba(194,65,12,0.22) 60%, rgba(26,27,30,0.20) 100%)',
          }}
        />

        {/* Cream readability wash — keeps Field Light feel */}
        <div className="absolute inset-0 bg-[#FAF6EE]/55" />

        {/* Left readability gradient — protects headline contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(250,246,238,0.94) 0%, rgba(250,246,238,0.70) 38%, rgba(250,246,238,0.28) 70%, rgba(250,246,238,0.10) 100%)',
          }}
        />

        {/* Bottom fade — protects trust-line readability */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,246,238,0) 0%, rgba(250,246,238,0.85) 60%, #FAF6EE 100%)',
          }}
        />

        {/* Top fade — softens against the header */}
        <div
          className="absolute top-0 left-0 right-0 h-32"
          style={{
            background:
              'linear-gradient(0deg, rgba(250,246,238,0) 0%, rgba(250,246,238,0.85) 60%, #FAF6EE 100%)',
          }}
        />
      </div>

      <div className="container relative z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-10 md:mb-14">
          <span className="text-eyebrow text-[#C2410C]">§ 01 — AURORA · HOUSTON</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#1A1B1E]/15" />
          <span className="text-eyebrow text-[#6B6C70]">EST. 2024</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left — text (8 cols, wider now that the video carries the visual right) */}
          <div className="lg:col-span-8">
            <h1 id="hero-headline" className="text-display-xl text-[#1A1B1E]">
              Software that&nbsp;
              <span className="relative inline-block">
                pays
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 14"
                  className="absolute left-0 -bottom-2 w-full h-3 text-[#F59E0B]"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2,10 C40,4 80,12 110,7 C140,2 170,10 198,5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
              &nbsp;for itself.
            </h1>

            <p className="text-body-xl text-[#1A1B1E]/80 mt-8 max-w-[620px]">
              We build operations platforms, client portals, and marketing systems for service
              businesses. No theme templates. No generic CRMs. Just software designed around how you
              actually work.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-14 px-7 rounded-full bg-[#F59E0B] hover:bg-[#D97706] active:bg-[#B45309] text-[#1A1B1E] font-semibold text-[15px] shadow-paper transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                Start a project →
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center h-14 px-7 rounded-full bg-[#FAF6EE]/85 backdrop-blur-[2px] border border-[#1A1B1E]/25 text-[#1A1B1E] hover:bg-[#F4EFE0] font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                See the work
              </Link>
            </div>

            {/* Trust line — hairline above */}
            <div className="mt-12 pt-6 border-t border-[#1A1B1E]/15 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="text-spec text-[#1A1B1E]">
                <span className="num-mono text-[#C2410C]">CUSTOM-SCOPED</span>
                <span className="text-[#4A4B4F]"> · NO PACKAGES</span>
              </span>
              <span aria-hidden="true" className="text-[#1A1B1E]/20">·</span>
              <span className="text-spec text-[#1A1B1E]">
                <span className="num-mono text-[#C2410C]">CODE</span>
                <span className="text-[#4A4B4F]"> YOU OWN</span>
              </span>
              <span aria-hidden="true" className="text-[#1A1B1E]/20">·</span>
              <span className="text-spec text-[#1A1B1E]">
                <span className="num-mono text-[#C2410C]">4–12 WK</span>
                <span className="text-[#4A4B4F]"> TO LIVE</span>
              </span>
            </div>
          </div>

          {/* Right — dimensional caption sitting over the video */}
          <div className="lg:col-span-4 hidden lg:flex justify-end items-end">
            <div
              className="bg-[#FAF6EE]/90 backdrop-blur-[2px] border border-[#1A1B1E]/15 px-4 py-2.5 rounded shadow-paper"
              style={{ transform: 'rotate(-1.2deg)' }}
            >
              <span className="text-spec-s text-[#6B6C70]">
                REF: <span className="text-[#1A1B1E]">PEREGRINE · HERO · 10s LOOP</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reduced-motion fallback — static cream wash, no video */}
      <div
        className="absolute inset-0 z-0 hidden motion-reduce:block"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 80% 30%, rgba(245,158,11,0.18) 0%, transparent 55%), #FAF6EE',
        }}
      />
    </section>
  );
}
