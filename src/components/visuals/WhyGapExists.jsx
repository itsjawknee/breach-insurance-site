const REASONS = [
  {
    icon: '⟳',
    title: 'Risks keep changing',
    desc: 'Each cycle introduces new categories that didn\'t exist 18 months ago',
  },
  {
    icon: '⏳',
    title: 'Structures too slow',
    desc: 'MGA → Fronting carrier → Reinsurer coordination takes years',
  },
  {
    icon: '◇',
    title: 'Limited capacity',
    desc: 'Major reinsurers enter and exit crypto opportunistically',
  },
  {
    icon: '∅',
    title: 'No native product',
    desc: 'Traditional distribution doesn\'t fit onchain platforms',
  },
]

export default function WhyGapExists({ active }) {
  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        Why Crypto Remains Underinsured
      </div>

      <div className="space-y-3">
        {REASONS.map((r, i) => (
          <div
            key={r.title}
            className="flex items-start gap-3 border border-border rounded-lg p-3 bg-surface transition-all duration-500"
            style={{
              transitionDelay: active ? `${i * 150}ms` : '0ms',
              opacity: active ? 1 : 0,
              transform: active ? 'translateX(0)' : 'translateX(-12px)',
            }}
          >
            <span className="font-mono text-lg text-accent shrink-0 w-8 text-center">{r.icon}</span>
            <div>
              <p className="font-sans text-sm font-semibold text-text">{r.title}</p>
              <p className="font-sans text-xs text-text/60 mt-0.5">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
