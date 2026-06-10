export function AboutPresence() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="presence-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 03 — WHERE TO FIND US</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">2 OFFICES</span>
        </div>

        <h2 id="presence-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          Two physical offices.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Aurora for Colorado / Front Range. Houston for Texas. Same SLA, same engineering bar.
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {/* Colorado office */}
          <address className="not-italic group bg-[#FAF6EE] border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper rounded-lg p-7 transition-all duration-200">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-eyebrow text-[#C2410C]">§ COLORADO OFFICE</span>
              <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
              <span className="text-spec-s text-[#06B6D4]">39.73°N · 104.82°W</span>
            </div>
            <p className="text-display-s text-[#1A1B1E]" style={{ fontSize: '22px' }}>
              Aurora, CO 80012
            </p>
            <p className="text-body-s text-[#6B6C70] mt-2">[Street address — TBD]</p>
            <div className="mt-6 pt-5 border-t border-dashed border-[#D8D2C2] space-y-1">
              <p className="text-body-s text-[#1A1B1E]">By appointment only.</p>
              <p className="text-spec-s text-[#6B6C70]">
                SERVING AURORA · DENVER METRO · COLORADO FRONT RANGE
              </p>
            </div>
          </address>

          {/* Texas office */}
          <address className="not-italic group bg-[#FAF6EE] border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper rounded-lg p-7 transition-all duration-200">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-eyebrow text-[#C2410C]">§ TEXAS OFFICE</span>
              <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
              <span className="text-spec-s text-[#06B6D4]">29.76°N · 95.37°W</span>
            </div>
            <p className="text-display-s text-[#1A1B1E]" style={{ fontSize: '22px' }}>
              1919 Taylor St Ste F
            </p>
            <p className="text-body-s text-[#6B6C70] mt-2">Houston, TX 77007</p>
            <div className="mt-6 pt-5 border-t border-dashed border-[#D8D2C2] space-y-1">
              <p className="text-body-s text-[#1A1B1E]">Active production office.</p>
              <p className="text-spec-s text-[#6B6C70]">
                SERVING HOUSTON METRO · TEXAS SERVICE MARKETS
              </p>
            </div>
          </address>
        </div>

        <p className="mt-8 text-spec-s text-[#6B6C70]">
          COLORADO BUSINESS REGISTRATION: PENDING &nbsp;·&nbsp; TEXAS ENTITY: AEOPIC LLC &nbsp;·&nbsp;{' '}
          <a href="/terms#entities" className="text-[#06B6D4] hover:text-[#0891B2] underline underline-offset-2 min-h-0 min-w-0">
            ENTITY DISCLOSURES
          </a>
        </p>
      </div>
    </section>
  );
}
