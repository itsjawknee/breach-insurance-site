export default function TwoKinds({ active }) {
  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        Two Questions Every Holder Must Answer
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div
          className="border-2 border-accent/30 rounded-xl p-4 bg-accent-bg/20 transition-all duration-600"
          style={{
            opacity: active ? 1 : 0,
            transform: active ? 'translateX(0)' : 'translateX(-12px)',
          }}
        >
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-3">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
              <path d="M10 2L2 7v6c0 4 3.5 6 8 9 4.5-3 8-5 8-9V7l-8-5z" />
            </svg>
          </div>
          <p className="font-sans text-sm font-semibold text-text mb-1">What if something goes wrong today?</p>
          <p className="font-sans text-[11px] text-text/50">Hacks, exploits, operational failures</p>
          <div className="mt-3 border-t border-accent/20 pt-2">
            <span className="font-mono text-[10px] text-accent font-semibold">→ Insurance</span>
          </div>
        </div>

        <div
          className="border-2 border-accent/30 rounded-xl p-4 bg-accent-bg/20 transition-all duration-600 delay-200"
          style={{
            opacity: active ? 1 : 0,
            transform: active ? 'translateX(0)' : 'translateX(12px)',
          }}
        >
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-3">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
              <path d="M4 18V8m0 0l6-6 6 6m-6-6v16" />
              <path d="M1 18h18" />
            </svg>
          </div>
          <p className="font-sans text-sm font-semibold text-text mb-1">What if something happens to me?</p>
          <p className="font-sans text-[11px] text-text/50">Death, incapacity, succession</p>
          <div className="mt-3 border-t border-accent/20 pt-2">
            <span className="font-mono text-[10px] text-accent font-semibold">→ Estate Planning</span>
          </div>
        </div>
      </div>

      <div className="border border-border rounded-lg p-3 bg-surface text-center">
        <p className="font-sans text-[11px] text-text/60">
          TradFi answers both. Crypto has built almost nothing for either.
        </p>
      </div>
    </div>
  )
}
