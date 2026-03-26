export default function SecurityStack({ active }) {
  const layers = [
    {
      label: 'Estate & Succession',
      desc: 'Lifecycle risks: death, incapacity, generational transfer',
      partner: 'Tomorrow',
      delay: 400,
    },
    {
      label: 'Insurance',
      desc: 'Acute risks: hacks, exploits, operational failures',
      partner: 'Breach',
      delay: 200,
    },
    {
      label: 'Onchain Assets',
      desc: 'Self-custodied, programmable assets on permissionless networks',
      partner: null,
      delay: 0,
    },
  ]

  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        The Complete Security Stack
      </div>

      <div className="space-y-2">
        {layers.map((layer, i) => (
          <div
            key={layer.label}
            className={`border rounded-lg p-4 transition-all duration-600 ${
              i === 0 ? 'border-accent/30 bg-accent-bg/30' :
              i === 1 ? 'border-accent/20 bg-accent-bg/20' :
              'border-border bg-surface'
            }`}
            style={{
              transitionDelay: active ? `${layer.delay}ms` : '0ms',
              opacity: active ? 1 : 0,
              transform: active ? 'translateY(0)' : 'translateY(8px)',
            }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-sans text-sm font-semibold text-text">{layer.label}</span>
              {layer.partner && (
                <span className="font-mono text-[10px] text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                  {layer.partner}
                </span>
              )}
            </div>
            <p className="font-sans text-xs text-text/60">{layer.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <div className="h-px flex-1 bg-border" />
        <span className="font-sans text-[10px] text-text/40 uppercase tracking-wider">Onchain Estate Alliance</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="mt-3 text-center">
        <p className="font-sans text-[11px] text-text/50">
          Possible to accumulate, keep, and pass on onchain wealth
        </p>
      </div>
    </div>
  )
}
