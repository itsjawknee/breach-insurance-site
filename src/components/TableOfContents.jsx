import { useState } from 'react'

const TOC_ITEMS = [
  {
    num: 'I',
    label: 'Two Kinds of Protection',
    id: 'two-kinds',
    sub: [
      { label: 'What happens today vs. what happens to you', id: 'two-kinds' },
    ],
  },
  {
    num: 'II',
    label: 'The Protection Gap',
    id: 'protection-gap',
    sub: [
      { label: 'Roughly 1% of crypto is insured', id: 'protection-gap' },
    ],
  },
  {
    num: 'III',
    label: 'Why the Gap Exists',
    id: 'why-gap-exists',
    sub: [
      { label: 'Changing risks, slow structures, limited capacity', id: 'why-gap-exists' },
    ],
  },
  {
    num: 'IV',
    label: 'What Embedded Insurance Looks Like',
    id: 'embedded-insurance',
    sub: [
      { label: 'Insurance as a native platform feature', id: 'embedded-insurance' },
    ],
  },
  {
    num: 'V',
    label: 'From Retail to Infrastructure',
    id: 'retail-to-infra',
    sub: [
      { label: 'Three generations of crypto insurance', id: 'retail-to-infra' },
    ],
  },
  {
    num: 'VI',
    label: 'What Can Be Insured Today',
    id: 'what-insured-today',
    sub: [
      { label: 'Custodial, protocol, platform, and consumer risk', id: 'what-insured-today' },
    ],
  },
  {
    num: 'VII',
    label: 'The Law of Large Numbers',
    id: 'law-of-large-numbers',
    sub: [
      { label: 'Why scale unlocks better coverage', id: 'law-of-large-numbers' },
    ],
  },
  {
    num: 'VIII',
    label: 'Insurance as Part of a Broader Security Stack',
    id: 'broader-security-stack',
    sub: [
      { label: 'Insurance + estate planning = full protection', id: 'broader-security-stack' },
    ],
  },
  {
    num: 'IX',
    label: 'What Comes Next',
    id: 'what-comes-next',
    sub: [
      { label: 'The safety net is being built now', id: 'what-comes-next' },
    ],
  },
]

export default function TableOfContents() {
  const [open, setOpen] = useState(true)

  const half = Math.ceil(TOC_ITEMS.length / 2)

  return (
    <div className="max-w-[1200px] mx-auto px-6 mb-12">
      <div className="border border-border rounded-2xl bg-surface overflow-hidden">
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-bg transition-colors"
          aria-expanded={open}
        >
          <span className="font-sans text-xs font-semibold text-accent uppercase tracking-[0.2em]">
            Table of Contents
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`text-text/40 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            <path d="M3 6l5 5 5-5" />
          </svg>
        </button>

        {open && (
          <div className="px-6 pb-6 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 pt-5">
              <div>
                {TOC_ITEMS.slice(0, half).map((item) => (
                  <div key={item.num} className="mb-5">
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 font-sans text-sm font-semibold text-text hover:text-accent transition-colors group"
                    >
                      <span className="font-mono text-xs text-accent shrink-0 w-7">{item.num}.</span>
                      <span className="group-hover:underline underline-offset-2">{item.label}</span>
                    </a>
                    {item.sub && (
                      <div className="mt-1.5 ml-9 space-y-1">
                        {item.sub.map((s, i) => (
                          <a
                            key={i}
                            href={`#${s.id}`}
                            className="block font-sans text-xs text-text/50 hover:text-accent transition-colors"
                          >
                            {s.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div>
                {TOC_ITEMS.slice(half).map((item) => (
                  <div key={item.num} className="mb-5">
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 font-sans text-sm font-semibold text-text hover:text-accent transition-colors group"
                    >
                      <span className="font-mono text-xs text-accent shrink-0 w-7">{item.num}.</span>
                      <span className="group-hover:underline underline-offset-2">{item.label}</span>
                    </a>
                    {item.sub && (
                      <div className="mt-1.5 ml-9 space-y-1">
                        {item.sub.map((s, i) => (
                          <a
                            key={i}
                            href={`#${s.id}`}
                            className="block font-sans text-xs text-text/50 hover:text-accent transition-colors"
                          >
                            {s.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
