export default function InsuranceStack({ active }) {
  const tradItems = [
    'SIPC (brokerage)',
    'FDIC (deposits)',
    'Life insurance',
    'D&O coverage',
    'E&O coverage',
    'Custody insurance',
  ]

  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        Traditional Finance: Protection Everywhere
      </div>

      <div className="border border-accent/20 rounded-lg p-4 bg-accent-bg/20 mb-3">
        <p className="font-sans text-[10px] font-semibold text-accent uppercase tracking-wider mb-3">TradFi Insurance Stack</p>
        <div className="grid grid-cols-2 gap-1.5">
          {tradItems.map((item, i) => (
            <div
              key={item}
              className="bg-surface border border-border rounded px-2 py-1.5 transition-all duration-400"
              style={{
                transitionDelay: active ? `${i * 80}ms` : '0ms',
                opacity: active ? 1 : 0,
              }}
            >
              <span className="font-sans text-[10px] text-text/70">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="h-px flex-1 bg-border" />
        <span className="font-sans text-[10px] text-text/30 uppercase">vs</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="border border-danger/20 rounded-lg p-4 bg-danger-light/30">
        <p className="font-sans text-[10px] font-semibold text-danger uppercase tracking-wider mb-3">Crypto Insurance Stack</p>
        <div className="flex items-center justify-center h-12">
          <span className="font-sans text-sm text-danger/60 italic">Virtually empty</span>
        </div>
      </div>
    </div>
  )
}
