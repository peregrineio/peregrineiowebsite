export function Origin() {
  return (
    <section
      className="relative bg-[#FAF6EE]"
      aria-labelledby="origin-headline"
    >
      <div className="container">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 07 — THE SHOP</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">2 CITIES · 1 SHOP</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left — copy (7 cols) */}
          <div className="lg:col-span-7">
            <h2 id="origin-headline" className="text-display-l text-[#1A1B1E]">
              Built where the work happens.
            </h2>

            <div className="mt-8 space-y-5 text-body-l text-[#4A4B4F] max-w-[640px]">
              <p>
                We run from <span className="text-[#1A1B1E] font-semibold">Aurora</span> and{' '}
                <span className="text-[#1A1B1E] font-semibold">Houston</span> — two cities where
                service businesses actually keep the lights on. Lawn crews. HVAC techs. Carpet
                cleaners. CPAs. Restoration teams. Mortgage brokers. Immigration attorneys.
              </p>
              <p>
                Most software shops in these spaces sell off-the-shelf CRMs to people who needed
                something built around their actual workflows. We do the opposite. We sit with the
                owner, map every step, then build the system around the shop.
              </p>
              <p>
                Then we stay. Most of our clients are on year three, four, or five with us. We
                don&rsquo;t hand off and disappear. We build, we ship, we retain.
              </p>
            </div>

            {/* Stats row */}
            <div className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-[#D8D2C2]">
              <div>
                <p className="num-mono text-[#1A1B1E] font-bold text-[28px] leading-none">2024</p>
                <p className="text-spec-s text-[#6B6C70] mt-2">ESTABLISHED</p>
              </div>
              <div>
                <p className="num-mono text-[#1A1B1E] font-bold text-[28px] leading-none">
                  3-5 YR
                </p>
                <p className="text-spec-s text-[#6B6C70] mt-2">AVG RETAINER</p>
              </div>
              <div>
                <p className="num-mono text-[#1A1B1E] font-bold text-[28px] leading-none">100%</p>
                <p className="text-spec-s text-[#6B6C70] mt-2">RETENTION</p>
              </div>
            </div>
          </div>

          {/* Right — map (5 cols) */}
          <div className="lg:col-span-5">
            <USMap />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------
   Hand-drawn-feel US map with Aurora + Houston dots and a dashed
   connecting line. Mono dimensional labels at edges.
   Coordinates picked for visual clarity, not GIS accuracy.
   ------------------------------------------------------------- */
function USMap() {
  // Aurora ~ 39.73°N 104.82°W → place upper-center-left
  // Houston ~ 29.76°N 95.37°W → place lower-center-right
  return (
    <div className="relative">
      {/* Frame */}
      <div className="relative bg-[#F4EFE0] border border-[#D8D2C2] rounded-xl overflow-hidden p-6">
        {/* Corner ticks */}
        {[
          { x: '8px', y: '8px' },
          { x: 'auto', y: '8px', right: '8px' },
          { x: '8px', y: 'auto', bottom: '8px' },
          { x: 'auto', y: 'auto', right: '8px', bottom: '8px' },
        ].map((pos, i) => (
          <svg
            key={i}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className="absolute text-[#06B6D4]"
            style={{
              top: pos.y === 'auto' ? undefined : pos.y,
              bottom: pos.bottom,
              left: pos.x === 'auto' ? undefined : pos.x,
              right: pos.right,
            }}
            aria-hidden="true"
          >
            <path d="M6 0 L6 12 M0 6 L12 6" stroke="currentColor" strokeWidth="1" />
          </svg>
        ))}

        <svg
          viewBox="0 0 500 380"
          className="w-full h-auto block"
          role="img"
          aria-label="Map showing Aurora, Colorado and Houston, Texas with the 1,036 mile connecting route between Peregrine IO offices"
        >
          {/* Simplified US outline (silhouette, not accurate) */}
          <path
            d="M 50 100
               L 90 80
               L 140 70
               L 200 65
               L 270 60
               L 340 65
               L 400 75
               L 440 90
               L 460 130
               L 450 170
               L 460 210
               L 440 240
               L 410 270
               L 380 290
               L 340 310
               L 300 320
               L 250 318
               L 200 310
               L 160 295
               L 130 280
               L 100 260
               L 80 230
               L 60 200
               L 50 160
               Z"
            fill="#FAF6EE"
            stroke="#1A1B1E"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Texas-ish protrusion */}
          <path
            d="M 250 280 L 280 320 L 290 340 L 270 350 L 250 340 L 240 320 Z"
            fill="#FAF6EE"
            stroke="#1A1B1E"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Dashed connection between Aurora and Houston */}
          <path
            d="M 220 145 Q 250 220 268 320"
            stroke="#F59E0B"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="4 5"
          />

          {/* Aurora dot — amber pulse */}
          <g>
            <circle cx="220" cy="145" r="18" fill="#F59E0B" opacity="0.12" />
            <circle cx="220" cy="145" r="11" fill="#F59E0B" opacity="0.25" />
            <circle cx="220" cy="145" r="5" fill="#F59E0B" />
            <text
              x="232"
              y="138"
              fill="#1A1B1E"
              fontFamily="monospace"
              fontSize="11"
              fontWeight="700"
            >
              AURORA
            </text>
            <text
              x="232"
              y="152"
              fill="#6B6C70"
              fontFamily="monospace"
              fontSize="8"
            >
              39.73°N · 104.82°W
            </text>
          </g>

          {/* Houston dot */}
          <g>
            <circle cx="268" cy="320" r="5" fill="#1A1B1E" />
            <text
              x="280"
              y="318"
              fill="#1A1B1E"
              fontFamily="monospace"
              fontSize="11"
              fontWeight="700"
            >
              HOUSTON
            </text>
            <text
              x="280"
              y="332"
              fill="#6B6C70"
              fontFamily="monospace"
              fontSize="8"
            >
              29.76°N · 95.37°W
            </text>
          </g>

          {/* Distance label — at midpoint, rotated slightly */}
          <g transform="translate(180,235) rotate(-12)">
            <rect x="-30" y="-9" width="60" height="18" rx="2" fill="#FAF6EE" stroke="#F59E0B" strokeWidth="1" />
            <text
              x="0"
              y="3"
              fill="#1A1B1E"
              fontFamily="monospace"
              fontSize="10"
              fontWeight="700"
              textAnchor="middle"
            >
              1,036 mi
            </text>
          </g>

          {/* Dimension marks on edges */}
          <line x1="40" y1="40" x2="60" y2="40" stroke="#06B6D4" strokeWidth="1" />
          <line x1="50" y1="35" x2="50" y2="45" stroke="#06B6D4" strokeWidth="1" />
          <text x="65" y="44" fill="#06B6D4" fontFamily="monospace" fontSize="8">
            N
          </text>

          <line x1="460" y1="340" x2="460" y2="360" stroke="#06B6D4" strokeWidth="1" />
          <line x1="455" y1="350" x2="465" y2="350" stroke="#06B6D4" strokeWidth="1" />
        </svg>

        {/* Caption */}
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-dashed border-[#D8D2C2]">
          <span className="text-spec-s text-[#6B6C70]">FIG. 01 — OPERATING REGION</span>
          <span className="text-spec-s text-[#C2410C]">REV. 2026.06</span>
        </div>
      </div>
    </div>
  );
}
