
import { motion } from 'motion/react';
import { CTA, contactHref } from '../components/CTA';
import { SitePage, PageHero, Section, FAQ, CTABand, Related, Eyebrow, H2, WRAP, Photo } from '../components/site/Page';
import { HeroCases, ThreeThreats, SixSignals, EvidencePack, EnforcementStory } from '../components/site/ProtectViz';

/* Brand Protection service page: three threats, six signals, the evidence pack and enforcement through to the supply route. */

function SignalRadar() {
  const dots = [
    { label: 'Authorised seller', x: 26, y: 26, color: '#4cc79a' },
    { label: 'Price below SRP', x: 80, y: 40, color: '#ff6b77' },
    { label: 'Ships from abroad', x: 40, y: 78, color: '#f0a54a' },
  ];
  return (
    <div className="relative mx-auto aspect-square w-[min(100%,360px)]" role="img" aria-label="Radar showing an authorised seller, a price breach and a seller shipping from abroad">
      {[100, 66, 33].map((s) => (
        <div key={s} className="absolute rounded-full border border-white/15" style={{ width: `${s}%`, height: `${s}%`, left: `${(100 - s) / 2}%`, top: `${(100 - s) / 2}%` }} />
      ))}
      <motion.div className="absolute inset-0 rounded-full" animate={{ rotate: 360 }} transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        style={{ background: 'conic-gradient(from 0deg, rgba(230,25,43,0.5), rgba(230,25,43,0) 60deg, transparent 360deg)' }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white grid place-items-center">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E6192B" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" /></svg>
      </div>
      {dots.map((d) => (
        <div key={d.label} className="absolute" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
          <span className="block w-3 h-3 -ml-1.5 -mt-1.5 rounded-full ring-4 ring-white/10" style={{ background: d.color }} />
          <span className="absolute left-3 -top-2.5 whitespace-nowrap text-[12px] font-medium text-white bg-white/10 rounded px-1.5 py-0.5">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function BrandProtection() {
  return (
    <SitePage>
      <PageHero
        crumb={{ label: 'What we do', to: '/services' }}
        eyebrow="Brand Protection"
        title="Keep your price and your listings yours."
        lead="We check every listing on Amazon, Temu, eBay and TikTok Shop daily, find unauthorised sellers, grey market and counterfeit stock, trace where it came from and take it down. You see every case in your dashboard."
        ctas={<><CTA to={contactHref('protection-audit')} label="Get a free seller audit" id="bp-hero" /><CTA to="/portal/demo/protection" label="Open example cases" tone="outline-dark" id="bp-hero-demo" /></>}
        image="inspect"
        imageAlt="Someone checking stock against a clipboard in a warehouse"
        aside={<HeroCases />}
        full
      />

      <Section tone="panel" eyebrow="Three threats" title="Three problems that look the same on a listing."
        lead="Each one starts in a different place, so each gets its own rules, its own evidence and its own fix.">
        <ThreeThreats />
      </Section>

      <section className="px-2 md:px-3 my-3">
        <div className="rounded-[24px] bg-petrol text-white overflow-hidden">
          <div className={`${WRAP} py-12 md:py-[72px] grid lg:grid-cols-[1fr_1fr] gap-10 items-center`}>
            <div className="flex flex-col gap-4">
              <Eyebrow dark>Loop Protect</Eyebrow>
              <h2 className={H2}>Your brand creates the demand. We watch who tries to take it.</h2>
              <p className="text-[16px] leading-[25px] text-white/80 max-w-[500px]">A new seller, a lookalike pack, a genuine product from an unclear supply route. Loop Protect puts the evidence in one case so the next step is clear.</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <CTA to="/portal/demo/protection" label="Open example cases" tone="light" id="bp-radar-demo" />
              </div>
            </div>
            <SignalRadar />
          </div>
        </div>
      </section>

      <Section eyebrow="What we watch" title="Six signals, checked every day."
        lead="Amazon UK data comes from Keepa daily. Temu, eBay and TikTok Shop come from our own checks and your weekly sheets.">
        <SixSignals />
      </Section>

      <Section tone="panel">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <EvidencePack photo={<Photo k="testbuy" alt="Hands opening a test buy parcel" w={1000} h={750} />} />
          <div className="flex flex-col gap-4 min-w-0">
            <Eyebrow>Evidence before action</Eyebrow>
            <h2 className={H2}>We build the case before we send the notice.</h2>
            <p className="text-[16px] leading-[25px] text-muted max-w-[520px]">Marketplaces act on evidence. Every case we escalate carries what Amazon, Temu or the seller needs to see, kept in your dashboard so you can review it before anything is sent.</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-2">
              {[['Test buys', 'Real orders, photographed on arrival'], ['Seller records', 'Who they are and where they ship from'], ['Price history', '90 days against your SRP'], ['Batch checks', 'Codes matched to your own shipments']].map(([t, d]) => (
                <div key={t} className="rounded-xl bg-canvas px-4 py-3"><div className="text-[14px] font-semibold">{t}</div><div className="text-[13px] text-muted">{d}</div></div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Enforcement" title="From alert to a closed supply route."
        lead="Six steps. You approve each action, we do the work, and nothing closes until we know where the stock came from.">
        <EnforcementStory />
      </Section>

      <Section tone="panel" eyebrow="Questions" title="Brand protection FAQ">
        <FAQ items={[
          { q: 'Do we need Amazon Brand Registry?', a: 'For reports to Amazon, yes. We can still monitor, test buy and send notices before it is in place, and we help you get registered.' },
          { q: 'Can you stop a seller who bought genuine stock?', a: 'Often, through your distribution terms and who you supply. Where a seller has a legal right to resell, we deal with it through supply and pricing rather than takedowns.' },
          { q: 'What happens before our authorised list is uploaded?', a: 'Seller alerts stay off so you are not flooded with false cases. Price, Buy Box and listing checks still run.' },
          { q: 'How do you find out where a seller buys from?', a: 'From the test buy: batch codes, labels and packaging tell us which shipment the stock left your factory in. With the seller storefront and invoice trail, that points to the distributor or trade account behind the leak.' },
          { q: 'Can you make sellers keep to our SRP?', a: 'No one can force a reseller to keep to a price in the UK: resale price maintenance is not allowed. Your SRP is a suggestion. What we act on is who is allowed to sell, where the stock came from and whether it is genuine, and we report prices against your SRP so you can see the damage.' },
        ]} />
      </Section>

      <CTABand title="Who is selling your products right now?" body="Send us your ASINs. You get the seller list, price breaches and grey market signals back as a short report." topic="protection-audit" label="Get a free seller audit" />
      <Related links={[
        { to: '/tools/loop-protect', label: 'Loop Protect', body: 'The tool behind the service.' },
        { to: '/marketplace-control', label: 'Marketplace Control', body: 'Run the channel, not just guard it.' },
        { to: '/uk-market-entry', label: 'UK Market Entry', body: 'Protection from your first UK sale.' },
      ]} />
    </SitePage>
  );
}
