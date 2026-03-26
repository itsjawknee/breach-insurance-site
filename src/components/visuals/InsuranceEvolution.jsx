const GENERATIONS = [
  {
    gen: 'Gen 1',
    title: 'Retail',
    desc: 'Individual policies for exchange users',
    status: 'past',
  },
  {
    gen: 'Gen 2',
    title: 'Institutional',
    desc: 'Asset managers, custodians, exchanges',
    status: 'current',
  },
  {
    gen: 'Gen 3',
    title: 'Infrastructure',
    desc: 'Embedded into platforms and protocols',
    status: 'emerging',
  },
]

export default function InsuranceEvolution({ active }) {
  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        Evolution of Onchain Insurance
      </div>

      <div className="relative space-y-4">
        {/* Vertical line */}
        <div className="absolute left-[18px] top-4 bottom-4 w-px bg-border" />

        {GENERATIONS.map((g, i) => (
          <div
            key={g.gen}
            className="relative flex items-start gap-4 transition-all duration-500"
            style={{
              transitionDelay: active ? `${i * 200}ms` : '0ms',
              opacity: active ? 1 : 0,
              transform: active ? 'translateX(0)' : 'translateX(-12px)',
            }}
          >
            <div className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2 ${
              g.status === 'emerging'
                ? 'border-accent bg-accent text-white'
                : g.status === 'current'
                ? 'border-accent/40 bg-accent-bg text-accent'
                : 'border-border bg-surface text-text/40'
            }`}>
              <span className="font-mono text-[10px] font-bold">{i + 1}</span>
            </div>
            <div className={`flex-1 border rounded-lg p-3 ${
              g.status === 'emerging'
                ? 'border-accent/30 bg-accent-bg/30'
                : 'border-border bg-surface'
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px] text-accent font-semibold">{g.gen}</span>
                <span className="font-sans text-sm font-semibold text-text">{g.title}</span>
                {g.status === 'emerging' && (
                  <span className="font-sans text-[9px] bg-accent text-white px-1.5 py-0.5 rounded-full font-semibold">NOW</span>
                )}
              </div>
              <p className="font-sans text-xs text-text/60">{g.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 border border-border rounded-lg p-3 bg-surface text-center">
        <p className="font-sans text-[11px] text-text/60">
          Insurance brought in at design stage, not bolted on after launch
        </p>
      </div>
    </div>
  )
}
