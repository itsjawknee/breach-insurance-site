export default function ProtectionGap({ active }) {
  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        Crypto Market vs. Insurance Coverage
      </div>

      <div className="relative flex items-end justify-center gap-8 h-64 mb-6">
        {/* Total market */}
        <div className="flex flex-col items-center">
          <div
            className="w-20 rounded-t-lg bg-accent transition-all duration-1000 ease-out"
            style={{ height: active ? '220px' : '0px' }}
          />
          <div className="font-mono text-xs font-semibold text-text mt-2">$2T+</div>
          <div className="font-sans text-[10px] text-text/50 mt-1">Total Value</div>
        </div>

        {/* Insured */}
        <div className="flex flex-col items-center">
          <div className="flex-1" />
          <div
            className="w-20 rounded-t-lg bg-danger transition-all duration-1000 delay-300 ease-out"
            style={{ height: active ? '3px' : '0px' }}
          />
          <div className="font-mono text-xs font-semibold text-danger mt-2">~1%</div>
          <div className="font-sans text-[10px] text-text/50 mt-1">Insured</div>
        </div>
      </div>

      <div className="border border-danger/20 bg-danger-light/50 rounded-lg p-3 text-center">
        <p className="font-sans text-xs text-danger font-semibold">The Protection Gap</p>
        <p className="font-sans text-[11px] text-text/60 mt-1">
          The same asset can face multiple distinct risks — each needing its own policy
        </p>
      </div>
    </div>
  )
}
