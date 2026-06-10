interface TeamMember {
  initials: string;
  name: string;
  title: string;
  location: string;
  bio: string;
  linkedin: string;
}

const team: TeamMember[] = [
  {
    initials: 'SS',
    name: 'Sam Shahin',
    title: 'CEO / Founder',
    location: 'Houston, TX',
    bio: 'Engineer-operator. Sets the engineering bar, signs every SLA, ships code on the platform side.',
    linkedin: '#',
  },
  {
    initials: 'TBD',
    name: 'Colorado CMO',
    title: 'CMO, Colorado Operations',
    location: 'Aurora, CO',
    bio: "Runs go-to-market and operator relationships for Peregrine IO's Aurora office.",
    linkedin: '#',
  },
  {
    initials: 'JW',
    name: 'Justin Washington',
    title: 'CMO (Aeopic operations)',
    location: 'Houston, TX',
    bio: 'Marketing strategist on the Texas-market entity (Aeopic LLC). Owns campaign performance + reporting.',
    linkedin: '#',
  },
  {
    initials: 'TS',
    name: 'Theron Smith',
    title: 'COO / Production (Aeopic operations)',
    location: 'Houston, TX',
    bio: 'Runs delivery production on Texas-market engagements. Keeps the shop on schedule and on SLA.',
    linkedin: '#',
  },
];

export function AboutTeam() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="team-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 04 — THE TEAM</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">{team.length} PEOPLE</span>
        </div>

        <h2 id="team-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          The team.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Engineer-led. Operator-minded. Available across both offices.
        </p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <article
              key={m.name}
              className="group bg-[#FAF6EE] border border-[#D8D2C2] hover:border-[#1A1B1E]/20 hover:shadow-paper rounded-lg p-6 transition-all duration-200"
            >
              {/* Initials monogram */}
              <div
                className="inline-flex items-center justify-center rounded-md bg-[#F4EFE0] border border-[#D8D2C2] text-[#1A1B1E]"
                style={{ width: 48, height: 48 }}
                aria-hidden="true"
              >
                <span className="num-mono text-[14px] font-bold">{m.initials}</span>
              </div>

              <h3
                className="font-display text-[#1A1B1E] mt-4"
                style={{ fontWeight: 600, fontSize: '18px', letterSpacing: '-0.015em' }}
              >
                {m.name}
              </h3>
              <p className="text-spec-s text-[#C2410C] mt-1">{m.title.toUpperCase()}</p>
              <p className="text-spec-s text-[#6B6C70] mt-0.5">{m.location.toUpperCase()}</p>

              <p className="mt-4 pt-4 border-t border-[#D8D2C2] text-body-s text-[#4A4B4F] leading-relaxed">
                {m.bio}
              </p>

              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 link-amber inline-flex items-center text-[14px] font-semibold text-[#1A1B1E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 rounded-sm min-h-0 min-w-0"
              >
                LinkedIn →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
