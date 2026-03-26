const RISKS = [
  {
    category: 'Custodial Risk',
    color: 'accent',
    maturity: 'Established',
    items: ['Wallet hacking', 'Unauthorized access', 'Operational failure'],
  },
  {
    category: 'Protocol Risk',
    color: 'accent',
    maturity: 'Growing',
    items: ['Bridge exploits', 'Swap vulnerabilities', 'Intent platforms'],
  },
  {
    category: 'Platform Risk',
    color: 'accent',
    maturity: 'Active',
    items: ['Security failures', 'Technical failures', 'Operational risk'],
  },
  {
    category: 'Consumer Risk',
    color: 'accent',
    maturity: 'Frontier',
    items: ['Crypto debit/credit', 'Stablecoin wallets', 'Native protections'],
  },
]

export default function InsurableRisks({ active }) {
  return (
    <div className={`w-full max-w-sm mx-auto transition-all duration-700 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4 text-center">
        What Can Be Insured Today
      </div>

      <div className="space-y-2.5">
        {RISKS.map((r, i) => (
          <div
            key={r.category}
            className="border border-border rounded-lg p-3 bg-surface transition-all duration-500"
            style={{
              transitionDelay: active ? `${i * 120}ms` : '0ms',
              opacity: active ? 1 : 0,
              transform: active ? 'translateY(0)' : 'translateY(8px)',
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-sans text-sm font-semibold text-text">{r.category}</span>
              <span className={`font-sans text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                r.maturity === 'Established' ? 'bg-accent/10 text-accent' :
                r.maturity === 'Growing' ? 'bg-accent-bg text-accent' :
                r.maturity === 'Active' ? 'bg-accent-bg text-accent-light' :
                'bg-border text-text/50'
              }`}>
                {r.maturity}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {r.items.map((item) => (
                <span key={item} className="font-mono text-[10px] text-text/50 bg-bg px-1.5 py-0.5 rounded">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
