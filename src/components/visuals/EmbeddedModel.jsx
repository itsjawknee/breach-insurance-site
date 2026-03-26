export default function EmbeddedModel({ active }) {
  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        Traditional vs. Embedded Insurance
      </div>

      {/* Traditional model */}
      <div className="border border-border rounded-lg p-4 mb-3 bg-surface">
        <p className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-wider mb-3">Traditional Model</p>
        <div className="flex items-center justify-between gap-2">
          {['User', 'Broker', 'MGA', 'Carrier', 'Reinsurer'].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className="bg-border/50 rounded px-2 py-1">
                <span className="font-mono text-[10px] text-text/60">{step}</span>
              </div>
              {i < 4 && <span className="text-text/30 text-xs">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Embedded model */}
      <div
        className="border-2 border-accent/30 rounded-lg p-4 bg-accent-bg/30 transition-all duration-700 delay-300"
        style={{ opacity: active ? 1 : 0, transform: active ? 'translateY(0)' : 'translateY(8px)' }}
      >
        <p className="font-sans text-[10px] font-semibold text-accent uppercase tracking-wider mb-3">Embedded Model</p>
        <div className="flex items-center justify-center gap-3">
          <div className="bg-accent/10 border border-accent/20 rounded-lg px-3 py-2 text-center">
            <span className="font-mono text-xs text-accent font-semibold">Platform</span>
            <p className="font-sans text-[10px] text-text/50 mt-0.5">Wallet · Exchange · DeFi</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-accent text-xs">←→</span>
            <span className="font-sans text-[9px] text-text/40">API</span>
          </div>
          <div className="bg-accent/10 border border-accent/20 rounded-lg px-3 py-2 text-center">
            <span className="font-mono text-xs text-accent font-semibold">Carrier</span>
            <p className="font-sans text-[10px] text-text/50 mt-0.5">Underwriting + Capacity</p>
          </div>
        </div>
        <p className="font-sans text-[11px] text-accent/80 text-center mt-3 font-medium">
          Insurance invisible to the user — just there
        </p>
      </div>

      {/* Flywheel */}
      <div
        className="mt-3 border border-border rounded-lg p-3 bg-surface text-center transition-all duration-700 delay-500"
        style={{ opacity: active ? 1 : 0 }}
      >
        <p className="font-sans text-[10px] text-text/50">
          More coverage → More confidence → More adoption → More scale → Better pricing
        </p>
      </div>
    </div>
  )
}
