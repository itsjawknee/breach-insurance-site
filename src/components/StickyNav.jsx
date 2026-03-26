import { useState, useEffect } from 'react'
import { BREACH_URL, TOMORROW_URL, OEA_URL } from '../data/config'
import { assetUrl } from '../utils/assetUrl'

export default function StickyNav() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      data-print="hide"
      className={`fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border transition-transform duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <a href={TOMORROW_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
            <img src={assetUrl('/logos/tomorrow-logo.svg')} alt="Tomorrow" className="h-[18px]" />
          </a>
          <span className="text-border text-xs shrink-0">×</span>
          <a href={BREACH_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 hidden sm:block">
            <span className="font-sans text-sm font-semibold text-text">Breach</span>
          </a>
          <span className="text-border text-xs shrink-0 hidden sm:inline">×</span>
          <a href={OEA_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 hidden lg:block">
            <img src={assetUrl('/logos/oea-logo.svg')} alt="Onchain Estate Alliance" className="h-[26px]" />
          </a>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BREACH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 border border-border bg-bg text-text font-sans text-xs font-semibold rounded-lg hover:border-accent/40 transition-colors"
          >
            Learn more about Breach
          </a>
          <a
            href={TOMORROW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 bg-accent text-white font-sans text-xs font-semibold rounded-lg hover:bg-accent-light transition-colors"
          >
            Visit Tomorrow
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M2 6h8M6 2l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
