import { AUTHOR, BREACH_URL, TOMORROW_URL, OEA_URL } from '../data/config'
import { assetUrl } from '../utils/assetUrl'

const AUTHORS = [
  {
    name: AUTHOR.name,
    title: 'Founder & CEO, Tomorrow',
    linkedin: AUTHOR.linkedin,
    photo: assetUrl('/authors/johnny-reinsch.jpg'),
    bio: 'Serial entrepreneur and Founder & CEO of Tomorrow, the estate planning infrastructure company for digital assets. Previously CEO of Tradable (tokenized $1.4B in private credit) and Qwil (FastCompany Most Innovative Companies, 2019). Executive Director of the Tokenized Asset Coalition and a crypto investor and advisor since 2013. His work has been featured in the WSJ, Reuters, NYT, and Bloomberg.',
  },
]

const ORGS = [
  {
    logo: null,
    logoText: 'Breach Insurance',
    logoClass: '',
    logoStyle: {},
    name: 'Breach Insurance',
    url: BREACH_URL,
    description: 'Breach Insurance is one of the first regulated insurance carriers dedicated to digital assets. From retail crypto policies to embedded platform coverage, Breach provides the actuarial models, regulatory infrastructure, and claims-paying capacity the onchain economy needs.',
  },
  {
    logo: assetUrl('/logos/tomorrow-logo.svg'),
    logoText: null,
    logoClass: 'h-[22px]',
    logoStyle: {},
    name: 'Tomorrow',
    url: TOMORROW_URL,
    description: 'Tomorrow builds estate planning infrastructure for digital assets — the first wallet designed so that if something happens to you, your crypto actually reaches the people you intended it for. Built for the full spectrum of holders, from everyday investors to founders with complex estate structures.',
  },
  {
    logo: assetUrl('/logos/oea-logo.svg'),
    logoText: null,
    logoClass: 'h-[36px]',
    logoStyle: {},
    name: 'Onchain Estate Alliance',
    url: OEA_URL,
    description: 'A cross-disciplinary industry group dedicated to establishing best practices, standards, policy advocacy, and education for the secure, tax-optimized, and legally robust transfer of crypto assets across generations. Tomorrow is a founding member.',
  },
]

export default function AboutSection() {
  return (
    <div className="max-w-4xl mx-auto px-6 mb-20">
      {/* Author */}
      <div className="mb-16">
        <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-8">
          About the Author
        </div>
        <div className="flex gap-6">
          {AUTHORS.map((author) => (
            <div key={author.name} className="flex gap-5">
              <img
                src={author.photo}
                alt={author.name}
                className="w-16 h-16 rounded-full object-cover shrink-0"
              />
              <div>
                <a
                  href={author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-semibold text-text hover:text-accent transition-colors"
                >
                  {author.name}
                </a>
                <div className="font-sans text-xs text-text/50 mt-0.5 mb-2">{author.title}</div>
                <p className="font-sans text-xs text-text/60 leading-relaxed max-w-xl">{author.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border" />

      {/* Organizations */}
      <div className="mt-16">
        <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-8">
          About the Organizations
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ORGS.map((org) => (
            <div key={org.name}>
              <a href={org.url} target="_blank" rel="noopener noreferrer" className="inline-block mb-3">
                {org.logo ? (
                  <img
                    src={org.logo}
                    alt={org.name}
                    className={org.logoClass}
                    style={org.logoStyle}
                  />
                ) : (
                  <span className="font-sans text-lg font-bold text-text">{org.logoText}</span>
                )}
              </a>
              <p className="font-sans text-xs text-text/60 leading-relaxed">{org.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
