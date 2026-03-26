import { BREACH_URL, TOMORROW_URL, OEA_URL, AUTHOR, CONTRIBUTORS } from './data/config'
import { assetUrl } from './utils/assetUrl'
import { useScrollObserver } from './hooks/useScrollObserver'
import VisualPanel from './components/VisualPanel'
import StickyNav from './components/StickyNav'
import AboutSection from './components/AboutSection'
import TableOfContents from './components/TableOfContents'

import TwoKinds from './components/visuals/TwoKinds'
import ProtectionGap from './components/visuals/ProtectionGap'
import InsuranceStack from './components/visuals/InsuranceStack'
import WhyGapExists from './components/visuals/WhyGapExists'
import EmbeddedModel from './components/visuals/EmbeddedModel'
import InsuranceEvolution from './components/visuals/InsuranceEvolution'
import InsurableRisks from './components/visuals/InsurableRisks'
import LawOfLargeNumbers from './components/visuals/LawOfLargeNumbers'
import SecurityStack from './components/visuals/SecurityStack'

// ─── Helpers ────────────────────────────────────────────────────────────────

function Section({ id, registerRef, children }) {
  return (
    <section
      ref={registerRef(id)}
      data-section={id}
      id={id}
      className="mb-40 scroll-mt-20"
    >
      {children}
    </section>
  )
}

function SectionLabel({ children }) {
  return (
    <p className="font-sans text-xs font-semibold uppercase tracking-widest text-accent mb-3">
      {children}
    </p>
  )
}

function SectionHeading({ children }) {
  return (
    <h2 className="font-serif text-2xl font-semibold text-text leading-snug mb-4">
      {children}
    </h2>
  )
}

function MobileVisual({ children }) {
  return <div className="lg:hidden my-8">{children}</div>
}

// ─── App ────────────────────────────────────────────────────────────────────

function App() {
  const SECTION_IDS = [
    'hero', 'two-kinds', 'protection-gap', 'why-gap-exists',
    'embedded-insurance', 'retail-to-infra', 'what-insured-today',
    'law-of-large-numbers', 'broader-security-stack', 'what-comes-next',
  ]
  const { activeSection, registerRef } = useScrollObserver(SECTION_IDS)

  const visualMap = {
    'hero': null,
    'two-kinds': <TwoKinds active={activeSection === 'two-kinds'} />,
    'protection-gap': <ProtectionGap active={activeSection === 'protection-gap'} />,
    'why-gap-exists': <WhyGapExists active={activeSection === 'why-gap-exists'} />,
    'embedded-insurance': <EmbeddedModel active={activeSection === 'embedded-insurance'} />,
    'retail-to-infra': <InsuranceEvolution active={activeSection === 'retail-to-infra'} />,
    'what-insured-today': <InsurableRisks active={activeSection === 'what-insured-today'} />,
    'law-of-large-numbers': <LawOfLargeNumbers active={activeSection === 'law-of-large-numbers'} />,
    'broader-security-stack': <SecurityStack active={activeSection === 'broader-security-stack'} />,
    'what-comes-next': null,
  }

  const activeVisual = visualMap[activeSection] ?? null

  return (
    <>
      <StickyNav />

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <header data-print="hero" className="max-w-4xl mx-auto px-6 pt-16 md:pt-24 min-h-screen flex flex-col">

        <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] mb-6">
          Securing the Future: Why Insurance Is the Missing Layer in Onchain Finance
        </h1>

        <p className="text-lg md:text-xl text-text/50 max-w-2xl leading-relaxed mb-8">
          As more wealth moves onchain, protection infrastructure hasn't kept pace. This paper examines why the crypto market remains radically underinsured, what a native insurance layer looks like, and why embedded insurance is emerging as critical infrastructure for the next phase of adoption.
        </p>

        {/* Byline */}
        <div className="font-sans text-sm mb-8 space-y-1">
          <div className="text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-2">By</div>
          {[AUTHOR, ...CONTRIBUTORS].map((person) => (
            <div key={person.name} className="text-text/50">
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="text-text font-semibold hover:text-accent transition-colors">
                {person.name}
              </a>
              <span className="text-border mx-2">·</span>
              {person.title}
            </div>
          ))}
          <div className="text-text/40 text-xs pt-1">~12 min read</div>
        </div>

        <div className="flex-[2]" />

        {/* Co-publisher lockup */}
        <div className="border-t border-border pt-6 mb-8">
          <div className="font-sans text-[10px] font-semibold text-text/40 uppercase tracking-[0.2em] mb-4">
            Published by
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={BREACH_URL} target="_blank" rel="noopener noreferrer">
              <span className="font-sans text-lg font-bold text-text hover:text-accent transition-colors">Breach Insurance</span>
            </a>
            <span className="text-border font-sans">×</span>
            <a href={TOMORROW_URL} target="_blank" rel="noopener noreferrer">
              <img src={assetUrl('/logos/tomorrow-logo.svg')} alt="Tomorrow" className="h-[26px]" />
            </a>
            <span className="text-border font-sans">×</span>
            <a href={OEA_URL} target="_blank" rel="noopener noreferrer">
              <img src={assetUrl('/logos/oea-logo.svg')} alt="Onchain Estate Alliance" className="h-[44px]" />
            </a>
          </div>
        </div>

        <div className="flex-[1]" />

        {/* Scroll arrow */}
        <div data-print="hide" className="pb-10 flex justify-center">
          <div className="animate-bounce text-text/30">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </div>

      </header>

      <TableOfContents />

      {/* ── Two-column layout ─────────────────────────────────────────────────── */}
      <div
        data-layout="two-col"
        className="max-w-[1200px] mx-auto px-6 lg:grid lg:gap-16"
        style={{ gridTemplateColumns: '1fr 42%' }}
      >
        {/* ── Left: narrative ───────────────────────────────────────────────── */}
        <article className="min-w-0">

          {/* Section 1: Two Kinds of Protection */}
          <Section id="two-kinds" registerRef={registerRef}>
            <SectionLabel>Section 1 — Introduction</SectionLabel>
            <SectionHeading>Two kinds of protection</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              As more wealth moves onchain, two questions become urgent. The first is: <strong>what happens to my assets if something goes wrong today?</strong> The second is: <strong>what happens to my assets if something happens to me?</strong>
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              Traditional finance answers both of these questions with deep, mature infrastructure. Brokerage accounts carry SIPC insurance. Bank deposits are FDIC insured. Life insurance policies fund trust distributions. Estate plans route assets to beneficiaries through probate courts and fiduciaries. The entire system is wired for protection, from the moment you deposit a dollar to the moment it passes to your heirs.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              Onchain finance has built extraordinary tools for creating and growing wealth. Algorithmic markets, permissionless lending, 24/7 trading, self-custody, composable financial products. But it has built almost nothing for protecting that wealth. No native insurance layer. No standardized succession infrastructure. No safety net.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              This paper focuses on the first of those gaps: <strong>insurance</strong>. It examines why the crypto market remains radically underinsured, what a native insurance layer for onchain finance looks like, and why embedded insurance is emerging as critical infrastructure for the next phase of adoption.
            </p>
            <MobileVisual>
              <TwoKinds active />
            </MobileVisual>
          </Section>

          {/* Section 2: The Protection Gap */}
          <Section id="protection-gap" registerRef={registerRef}>
            <SectionLabel>Section 2 — The Protection Gap</SectionLabel>
            <SectionHeading>Roughly 1% of the total crypto market is insured</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              Consider the current state of onchain insurance. Roughly 1% of the total crypto market capitalization is insured today. And that figure overstates the actual coverage, because the same underlying asset can face multiple distinct risks (custodial failure, smart contract exploit, bridge vulnerability, protocol insolvency), each of which would require its own policy. Measured against total risk exposure, the coverage is far less than 1%.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              Compare this to traditional finance, where there is no aspect of the system that does not have insurance embedded into it. Custody is insured. Clearing is insured. Lending is insured. Trading errors are insured. Directors and officers carry liability policies. Even the regulators themselves operate under insurance frameworks. Protection is not an add-on. It is foundational infrastructure.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              The crypto market has over $2 trillion in total value. The instruments for creating, trading, and leveraging that value are sophisticated and improving rapidly. But the instruments for protecting it remain primitive. This is the protection gap, and it represents one of the largest structural risks in the ecosystem.
            </p>
            <MobileVisual>
              <ProtectionGap active />
            </MobileVisual>
          </Section>

          {/* Section 3: Why the Gap Exists */}
          <Section id="why-gap-exists" registerRef={registerRef}>
            <SectionLabel>Section 3 — Why the Gap Exists</SectionLabel>
            <SectionHeading>Insuring crypto is genuinely hard</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The protection gap is not the result of indifference. It exists because insuring crypto is genuinely hard, and the traditional insurance industry has been slow to develop the expertise, products, and risk models required.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>The risks keep changing.</strong> In the early days, the primary concern was centralized exchange hacks. Then DeFi introduced smart contract risk. Then came bridge exploits, oracle manipulation, MEV attacks, and novel protocol failures. Each cycle introduces new categories of risk that didn't exist 18 months earlier. Traditional insurers, who spend years developing and filing a single product, cannot keep pace with a market that reinvents itself every cycle.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>Traditional insurance structures are too slow.</strong> Building an insurance product in the traditional model requires coordinating three parties: a managing general agency (MGA) that designs the product and handles distribution, a fronting carrier that holds the regulatory filings and takes on primary liability, and a reinsurer that provides the capital backing. Aligning all three takes time. By the time a product reaches market, the risk landscape may have shifted entirely. Breach Insurance, one of the first regulated insurers focused on crypto, experienced this firsthand: their initial retail product took two years to bring to market, and by the time it launched, DeFi had fundamentally changed the risk profile of the industry.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>Capacity is limited.</strong> The major reinsurers have been cautious about crypto exposure, entering and exiting the market opportunistically. There is not yet a deep, stable pool of insurance capital dedicated to onchain risks. Building that capacity requires specialized carriers with the technical knowledge to underwrite crypto-native risks and the actuarial models to price them.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              <strong>The product hasn't existed.</strong> Perhaps most importantly, there simply has not been a native insurance product designed for onchain platforms and protocols. Traditional insurance is built for traditional distribution: brokers selling policies to businesses and individuals. Onchain finance needs insurance that is embedded directly into the platforms where users already transact. That requires a fundamentally different product architecture.
            </p>
            <MobileVisual>
              <WhyGapExists active />
            </MobileVisual>
          </Section>

          {/* Section 4: What Embedded Insurance Looks Like */}
          <Section id="embedded-insurance" registerRef={registerRef}>
            <SectionLabel>Section 4 — What Embedded Insurance Looks Like</SectionLabel>
            <SectionHeading>Insurance as a native feature of the platform</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The breakthrough in onchain insurance is not just underwriting crypto risks. It is embedding insurance directly into the products and protocols that users already interact with.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              In the traditional model, insurance is a separate purchase. You buy a policy from a broker, manage it independently, and file claims through a separate process. In the embedded model, insurance becomes a native feature of the platform itself. When you open a wallet, deposit into a protocol, or use a DeFi application, insurance coverage is built into the experience.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              This can take several forms. A platform might fund baseline coverage for all users, so that every wallet with a minimum balance automatically carries a certain amount of protection. Alternatively, a platform might subsidize a base layer of coverage and allow users to purchase additional protection at reduced rates. Or coverage might be offered as an opt-in feature during onboarding, presented alongside other security settings.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The economics work differently too. In the traditional insurance stack, the MGA earns a commission (typically 15–30% of premiums) for product design and distribution, the fronting carrier takes a smaller share (roughly 5–7%) for regulatory infrastructure, and the reinsurer retains the balance to cover claims and generate underwriting profit. In the embedded model, the platform itself becomes part of the distribution chain, and insurance becomes a component of the platform's value proposition and revenue model rather than a standalone product.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              This matters because it aligns incentives. The platform wants its users to feel secure. The insurer wants access to a large, well-defined risk pool. The user wants protection without having to seek it out independently. Embedded insurance creates a flywheel: more coverage drives more user confidence, which drives more adoption, which creates the scale needed to insure increasingly complex risks.
            </p>
            <MobileVisual>
              <EmbeddedModel active />
            </MobileVisual>
          </Section>

          {/* Section 5: From Retail to Infrastructure */}
          <Section id="retail-to-infra" registerRef={registerRef}>
            <SectionLabel>Section 5 — From Retail to Infrastructure</SectionLabel>
            <SectionHeading>Three generations of crypto insurance</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The evolution of onchain insurance mirrors the maturation of the industry itself.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>The first generation</strong> of crypto insurance products was retail-focused. Individual users could purchase policies covering the loss, theft, or destruction of crypto assets held on exchanges. These products were important as proof of concept. They demonstrated that crypto risks could be underwritten by rated, regulated insurers and that real insurance policies could be issued for digital assets. But they had inherent limitations: high customer acquisition costs, uncertain renewal rates, and a risk landscape that shifted faster than retail products could adapt.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>The second generation</strong> moved to institutional and commercial coverage. Asset managers, companies holding crypto on their balance sheets, custodians, and exchanges needed professional-grade insurance. This required deeper underwriting expertise, larger capacity, and the ability to assess complex, interconnected risks. It also required the insurer to operate as a fully licensed carrier rather than as an MGA dependent on third-party infrastructure, because the range and pace of risks demanded the flexibility to underwrite directly.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              <strong>The third generation</strong>, now emerging, treats insurance as platform infrastructure. Instead of selling policies to end users or institutions, the insurer partners directly with protocols, wallets, exchanges, and DeFi applications to embed coverage into their products. The insurer provides backend APIs, integrations, and the capacity to scale coverage up or down as the platform grows. The platform handles the user experience. The result is insurance that is invisible to the end user in the best sense: it is simply there, as a feature of the product they already use.
            </p>
            <MobileVisual>
              <InsuranceEvolution active />
            </MobileVisual>
          </Section>

          {/* Section 6: What Can Be Insured Today */}
          <Section id="what-insured-today" registerRef={registerRef}>
            <SectionLabel>Section 6 — What Can Be Insured Today</SectionLabel>
            <SectionHeading>The range of insurable onchain risks is expanding rapidly</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>Custodial risk</strong> is the most established category. Assets held in wallets, on exchanges, or with custodians can be insured against loss from hacking, unauthorized access, and operational failures. This is where the industry started and where the deepest capacity exists.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>Protocol risk</strong> is newer but growing. Specific protocols and their associated infrastructure, including bridges, swap technologies, and intent-based execution platforms, are now being underwritten by specialized carriers. Near's intent platform, for example, carries insurance coverage — a product that was brought to market in roughly three weeks by a carrier with the technical knowledge to assess the risk.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>Platform risk</strong> covers the broader exposure of platforms and protocols to operational, technical, and security failures. This is where commercial and institutional policies operate, providing coverage for the entities building onchain infrastructure.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>Embedded consumer risk</strong> is the frontier. Debit and credit card offerings in crypto, stablecoin wallets, and other consumer-facing products are beginning to integrate native insurance. Not traditional add-ons like trip cancellation or rental car coverage, but crypto-native protections covering the specific risks that onchain users face.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              The governing principle is straightforward: every risk is insurable at a price and at scale. The question is not whether a given risk can be insured, but whether the market has enough data, enough premium volume, and enough specialized capacity to price it accurately. As the onchain insurance market grows, the range of insurable risks grows with it.
            </p>
            <MobileVisual>
              <InsurableRisks active />
            </MobileVisual>
          </Section>

          {/* Section 7: The Law of Large Numbers */}
          <Section id="law-of-large-numbers" registerRef={registerRef}>
            <SectionLabel>Section 7 — The Law of Large Numbers</SectionLabel>
            <SectionHeading>Insurance is fundamentally a game of scale</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The actuarial models that allow insurers to price risk accurately depend on large pools of similar exposures. The more policies in force, the more predictable aggregate losses become, and the more confidently an insurer can extend coverage to novel or complex risks.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              This is why the growth of the onchain insurance market matters for everyone in the ecosystem, not just for insurers. A larger market means more premium volume, which means more capacity, which means more exotic and granular risks can be underwritten. Bridges that are uninsurable today become insurable when there are enough data points and enough premium dollars to build a credible actuarial model around them.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The crypto market is uniquely well-suited to this dynamic. Onchain data is transparent and auditable. Risk events are publicly observable. Transaction histories provide a rich dataset for actuarial analysis. And the composable nature of DeFi means that insurance can be distributed at massive scale through platform partnerships rather than one policy at a time.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              What the market needs now is not a single dominant insurer, but a competitive ecosystem of specialized carriers, each developing expertise in different risk categories, each contributing to the aggregate data and capacity that makes the entire market more robust. The goal is an insurance layer as deep and diverse as the financial activity it protects.
            </p>
            <MobileVisual>
              <LawOfLargeNumbers active />
            </MobileVisual>
          </Section>

          {/* Section 8: Broader Security Stack */}
          <Section id="broader-security-stack" registerRef={registerRef}>
            <SectionLabel>Section 8 — Insurance as Part of a Broader Security Stack</SectionLabel>
            <SectionHeading>Insurance is half the answer. Estate planning is the other half.</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              Insurance addresses what happens when something goes wrong today. But a complete security framework for onchain wealth must also address what happens over time: succession, estate planning, and the long-term disposition of digital assets.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              These are complementary problems. Insurance protects against acute risks (hacks, exploits, operational failures). Estate and succession infrastructure protects against lifecycle risks (incapacity, death, the transfer of wealth across generations). Together, they form the foundation of what it means to truly secure onchain assets.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The traditional financial system solved both of these problems decades ago, not through any single product but through layers of interlocking infrastructure: insurance policies, trust structures, fiduciary duties, probate courts, beneficiary designations. Onchain finance needs its own version of this stack, built natively for self-custodied, programmable assets on permissionless networks.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed">
              The Onchain Estate Alliance exists to build this stack. By bringing together the practitioners, protocols, and platforms working on insurance, estate planning, and asset protection, the Alliance aims to create the infrastructure that makes onchain wealth not just possible to accumulate, but possible to keep and to pass on.
            </p>
            <MobileVisual>
              <SecurityStack active />
            </MobileVisual>
          </Section>

          {/* Section 9: What Comes Next */}
          <Section id="what-comes-next" registerRef={registerRef}>
            <SectionLabel>Section 9 — What Comes Next</SectionLabel>
            <SectionHeading>The era of onchain finance without a safety net is ending</SectionHeading>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The crypto industry is entering a phase where security and protection are no longer optional. Institutional adoption demands it. Regulatory frameworks assume it. And users, increasingly sophisticated and increasingly holding real wealth onchain, expect it.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              The embedded insurance model is ready. The carriers exist. The products exist. The platform integrations exist. What remains is adoption: more platforms embedding coverage, more users benefiting from protection, and more premium volume creating the scale that unlocks the next tier of insurable risks.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-4">
              <strong>For builders</strong>, the message is clear: insurance is no longer something your users have to go find on their own. It is something you can offer them natively, as part of your product, funded or subsidized if you choose, and backed by regulated carriers with real actuarial models and real claims-paying ability.
            </p>
            <p className="font-serif text-base text-text/85 leading-relaxed mb-8">
              <strong>For users</strong>, the message is equally clear: the era of onchain finance without a safety net is ending. The tools to protect your assets, both today and across your lifetime, are being built now.
            </p>

            {/* Dual CTA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              <a
                href={BREACH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-border p-5 hover:border-accent/40 transition-colors group"
              >
                <span className="font-sans text-lg font-bold text-text block mb-2">Breach Insurance</span>
                <p className="font-sans text-sm font-semibold text-text mb-1">Explore embedded insurance</p>
                <p className="font-sans text-xs text-text/55 mb-3">Regulated crypto insurance for platforms and protocols.</p>
                <span className="font-sans text-xs font-semibold text-accent group-hover:underline">
                  Learn more →
                </span>
              </a>
              <a
                href={TOMORROW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-accent/30 bg-accent/5 p-5 hover:border-accent/50 transition-colors group"
              >
                <img src={assetUrl('/logos/tomorrow-logo.svg')} alt="Tomorrow" className="h-[18px] mb-2" />
                <p className="font-sans text-sm font-semibold text-text mb-1">Secure your succession</p>
                <p className="font-sans text-xs text-text/55 mb-3">Crypto wallet with built-in estate planning.</p>
                <span className="font-sans text-xs font-semibold text-accent group-hover:underline">
                  Visit Tomorrow →
                </span>
              </a>
            </div>
          </Section>

        </article>

        {/* ── Right: sticky visual panel ────────────────────────────────────── */}
        <aside data-print="hide" className="hidden lg:block">
          <div className="sticky top-8 h-[calc(100vh-4rem)] flex items-center">
            <VisualPanel active={!!activeVisual}>
              {activeVisual}
            </VisualPanel>
          </div>
        </aside>
      </div>

      {/* ── About ────────────────────────────────────────────────────────────── */}
      <div data-print="hide">
        <AboutSection />
      </div>

      {/* ── Bottom CTA ───────────────────────────────────────────────────────── */}
      <div data-print="hide" className="max-w-2xl mx-auto px-6 my-12">
        <div className="border border-border rounded-2xl p-8 bg-surface text-center">
          <p className="font-sans text-base font-semibold text-text mb-1">Ready to close the protection gap?</p>
          <p className="font-sans text-sm text-text/50 leading-relaxed mb-6 max-w-sm mx-auto">
            Embedded insurance for platforms. Estate planning for individuals. The onchain security stack starts here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={BREACH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-bg text-text font-sans text-sm font-semibold rounded-lg hover:border-accent/40 transition-colors"
            >
              Breach Insurance
            </a>
            <a
              href={TOMORROW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white font-sans text-sm font-semibold rounded-lg hover:bg-accent-light transition-colors"
            >
              <img src={assetUrl('/logos/tomorrow-logo.svg')} alt="" className="h-[11px] invert" />
              Visit Tomorrow
            </a>
          </div>
        </div>
      </div>

      {/* ── Disclaimer ───────────────────────────────────────────────────────── */}
      <div className="max-w-[1200px] mx-auto px-6 pb-16">
        <p className="font-sans text-[11px] text-text/35 leading-relaxed max-w-[640px]">
          <strong className="font-semibold">Disclaimer:</strong> This content is for educational and
          informational purposes only. It does not constitute legal, tax, financial, or insurance advice.
          Insurance needs vary by individual circumstance and jurisdiction. Consult with qualified
          professionals before making insurance or estate planning decisions. Breach Insurance and
          Tomorrow are independent companies offering complementary services.
        </p>
        <p className="font-sans text-[11px] text-text/25 mt-4">
          Published by the Onchain Estate Alliance
        </p>
      </div>
    </>
  )
}

export default App
