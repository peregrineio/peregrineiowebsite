interface ProofTile {
  industry: string;
  geo: string;
  stat: string;
  statLabel: string;
  build: string;
}

const tiles: ProofTile[] = [
  {
    industry: 'LAWN CARE OPERATOR',
    geo: 'DENVER METRO',
    stat: '$991K',
    statLabel: 'BUSINESS IMPACT',
    build: 'ops + portal + scheduling',
  },
  {
    industry: 'HVAC SERVICE CO',
    geo: 'HOUSTON',
    stat: '5 YR',
    statLabel: 'RETAINER',
    build: 'ops + booking + comms',
  },
  {
    industry: 'CARPET CLEANING',
    geo: 'HOUSTON',
    stat: '3-5×',
    statLabel: 'CYCLE IMPROVEMENT',
    build: 'ops + scheduling',
  },
  {
    industry: 'CPA PRACTICE',
    geo: 'HOUSTON',
    stat: 'RED',
    statLabel: 'COMPLIANCE TIER',
    build: 'CRM + portal + web',
  },
  {
    industry: 'RESTORATION FIRM',
    geo: 'HOUSTON',
    stat: '35 PR',
    statLabel: 'PROMPT BUILD',
    build: 'ops + portal',
  },
];

export function ProofWall() {
  return (
    <section
      className="relative bg-[#FAF6EE]"
      aria-labelledby="proof-headline"
    >
      <div className="container">
        {/* Eyebrow row */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 02 — TRACK RECORD</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">{tiles.length} OF MANY</span>
        </div>

        <h2 id="proof-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          Shipped. Retained. Still running.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          The work below is real. Client names are withheld out of respect for the relationships.
          Receipts available on a discovery call.
        </p>

        {/* Tile grid — 5 across desktop, 2 / 1 mobile */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#D8D2C2] border border-[#D8D2C2] rounded-lg overflow-hidden">
          {tiles.map((tile) => (
            <article
              key={`${tile.industry}-${tile.geo}`}
              className="group bg-[#FAF6EE] hover:bg-[#F4EFE0] p-6 flex flex-col gap-4 transition-colors duration-200 relative"
            >
              {/* Industry header */}
              <div>
                <p className="text-spec-s text-[#C2410C]">{tile.industry}</p>
                <p className="text-spec-s text-[#6B6C70] mt-1">{tile.geo}</p>
              </div>

              {/* Hairline */}
              <div className="h-px bg-[#D8D2C2]" />

              {/* Stat */}
              <div className="flex-1 flex flex-col justify-end">
                <p
                  className="num-mono text-[#1A1B1E] leading-none"
                  style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 700 }}
                >
                  {tile.stat}
                </p>
                <p className="text-spec-s text-[#6B6C70] mt-2">{tile.statLabel}</p>
              </div>

              {/* Build composition */}
              <p className="text-spec text-[#4A4B4F] mt-1">{tile.build}</p>
            </article>
          ))}
        </div>

        {/* Footnote */}
        <p className="mt-6 text-spec-s text-[#6B6C70]">
          BUSINESS-IMPACT FIGURES ARE CLIENT-REPORTED OVER 12+ MONTHS POST-LAUNCH. RESULTS VARY BY
          OPERATION SIZE, MARKET, AND IMPLEMENTATION TIMELINE.
        </p>
      </div>
    </section>
  );
}
