export function SocialProof() {
  const logos = ['Dirt Free Carpet', 'GreenBee Lawn Care', 'Allstar AC', 'Kubin Automotive', '+ more'];

  return (
    <section className="bg-slate-50 !py-12" aria-label="Trusted by">
      <div className="container">
        <p
          className="text-center text-slate-500 uppercase mb-8"
          style={{
            fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
            fontWeight: 500,
            fontSize: '11px',
            letterSpacing: '0.15em',
          }}
        >
          TRUSTED BY OPERATORS ACROSS COLORADO + TEXAS
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 grayscale">
          {logos.map((label) => (
            <div
              key={label}
              className="flex items-center justify-center border border-slate-200 rounded-md bg-white"
              style={{ width: 120, height: 40 }}
            >
              <span className="text-slate-400 text-[11px] font-normal">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
