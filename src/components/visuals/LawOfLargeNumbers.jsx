export default function LawOfLargeNumbers({ active }) {
  const tiers = [
    { label: 'Custodial', width: '85%', delay: 0 },
    { label: 'Protocol', width: '55%', delay: 150 },
    { label: 'Platform', width: '45%', delay: 300 },
    { label: 'Bridges', width: '25%', delay: 450 },
    { label: 'Smart Contract', width: '12%', delay: 600 },
  ]

  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        Scale Unlocks Insurability
      </div>

      <div className="space-y-3 mb-6">
        {tiers.map((t) => (
          <div key={t.label}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-sans text-xs text-text/70">{t.label}</span>
              <span className="font-mono text-[10px] text-accent">{t.width}</span>
            </div>
            <div className="h-3 bg-border/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: active ? t.width : '0%',
                  transitionDelay: active ? `${t.delay}ms` : '0ms',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border border-accent/20 bg-accent-bg/30 rounded-lg p-3 text-center">
        <p className="font-sans text-[11px] text-accent font-medium">
          More premium volume → More capacity → More exotic risks insurable
        </p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: 'Transparent', desc: 'Onchain data' },
          { label: 'Observable', desc: 'Public risk events' },
          { label: 'Composable', desc: 'Scale via platforms' },
        ].map((item) => (
          <div key={item.label} className="border border-border rounded-lg p-2 bg-surface text-center">
            <p className="font-mono text-[10px] text-accent font-semibold">{item.label}</p>
            <p className="font-sans text-[9px] text-text/50 mt-0.5">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
