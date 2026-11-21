import { CTA, contactHref } from '../components/CTA';
import { SitePage, PageHero, Section, CardGrid, FAQ, CTABand, Related } from '../components/site/Page';
import { SellerTypes, CompareLive, TakeoverSteps } from '../components/site/MarketplaceViz';

function ListingProof() {
  const rows: [string, string, string, string][] = [
    ['Loopretail (authorised)', '£5.49', 'FBA', 'Buy Box'],
    ['QuickDeals Trading', '£4.97', 'FBA', 'Below minimum'],
    ['Global Supply Hub', '£5.20', 'Merchant', 'Not authorised'],
  ];
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3"><span className="text-[13px] font-semibold">Sellers on Oat Bites 500g</span><span className="text-[12px] text-muted">Amazon UK, today</span></div>
      <table className="w-full text-[13px]">
        <tbody>
          {rows.map(([s, p, f, st], i) => (
            <tr key={s} className="border-t border-line first:border-0">
              <td className="py-2 pr-2 font-medium">{s}</td>
              <td className="py-2 pr-2 tnum">{p}</td>
              <td className="py-2 pr-2 text-muted">{f}</td>
              <td className="py-2 text-right"><span className={`text-[11px] font-semibold rounded px-1.5 py-0.5 ${i === 0 ? 'bg-sunken text-success' : 'bg-red-tint text-danger'}`}>{st}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MarketplaceControl() {
  return (
    <SitePage>
      <PageHero
        crumb={{ label: 'What we do', to: '/services' }}
        eyebrow="Marketplace Control"
        title="Own your listings, your price and your sellers."
        lead="We run Amazon, TikTok Shop, eBay and Temu for you: listings, pricing, ads, stock and the Buy Box. One accountable operator instead of a crowd of resellers."
        ctas={<><CTA to={contactHref('marketplace-audit')} label="Get a marketplace audit" id="mc-hero" /><CTA to="/portal/demo/channels" label="See the channel view" tone="outline-dark" id="mc-hero-demo" /></>}
        image="analytics"
        imageAlt="Sales and traffic charts on a laptop"
        aside={<ListingProof />}
      />

      <Section tone="panel" eyebrow="What we control" title="Five things decide who wins a marketplace listing."
        lead="We take ownership of all five, on every channel we run for you.">
        <CardGrid cols={3} items={[
          { title: 'Pricing', body: 'Your minimum advertised price applied on every listing and every channel, checked daily.' },
          { title: 'Listings', body: 'Titles, images, A+ content and keywords written for how UK shoppers search.' },
          { title: 'Stock', body: 'Demand forecasts and inbound plans so you never lose rank to a stock out.' },
          { title: 'Sellers', body: 'Unauthorised sellers found and removed before they undercut your price.' },
          { title: 'Competitors', body: 'Every lookalike and compatible product built on your demand, with its price, rank and growth.' },
          { title: 'Ads', body: 'Sponsored Products and TikTok campaigns managed to a target ACoS you set.' },
        ]} />
      </Section>

      <Section eyebrow="The seller problem" title="Three kinds of seller erode a listing."
        lead="Each one takes the Buy Box at a lower price and leaves your brand with the reviews. We work out which kind you have before deciding how to deal with it, because each needs a different fix.">
        <SellerTypes />
      </Section>

      <Section tone="panel" eyebrow="Before and after" title="Same demand. Fewer sellers. A price that holds."
        lead="Switch between the two to see what changes when one operator runs the listing.">
        <CompareLive rows={[
          { label: 'Sellers on your main listings', with: 'One authorised seller, plus partners you approve', without: 'Anyone who can buy your stock' },
          { label: 'Price', with: 'Held at or above your minimum', without: 'Set by whoever wants to clear stock' },
          { label: 'Buy Box', with: 'Held by the authorised seller', without: 'Rotates between resellers' },
          { label: 'Listing content', with: 'Controlled and kept consistent', without: 'Edited by any seller' },
          { label: 'Stock', with: 'Forecast and replenished before it runs out', without: 'Runs out, and rank goes with it' },
          { label: 'Reporting', with: 'Daily dashboard and weekly report', without: 'None' },
        ]} />
      </Section>

      <Section eyebrow="Getting started" title="How we take over a marketplace."
        lead="Four phases, about a month from first call to running. You see each step in your dashboard as it happens.">
        <TakeoverSteps />
        <div className="mt-10 grid md:grid-cols-[1fr_1.4fr] gap-6 rounded-[22px] bg-canvas border border-line p-6 md:p-8">
          <div>
            <h3 className="text-[20px] font-semibold tracking-[-0.015em]">What we need from you</h3>
            <p className="mt-2 text-[15px] text-muted">Most brands have all of this in a day. We send a checklist after the first call.</p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3">
            {['Your ASINs or SKU list', 'Who is authorised to sell, and where', 'Minimum and recommended prices', 'Brand Registry access, or the trademark details', 'Stock levels and lead times', 'Any channels you want kept out'].map((t) => (
              <li key={t} className="flex gap-2.5 text-[15px] leading-[22px]"><span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="panel" eyebrow="Questions" title="Marketplace Control FAQ">
        <FAQ items={[
          { q: 'Do we keep our own seller account?', a: 'Your choice. In the authorised partner model we sell from our account; in the managed model we run yours.' },
          { q: 'Which channels do you cover?', a: 'Amazon UK, TikTok Shop, eBay and Temu, plus your own Shopify store. We start with the channel where your category already sells.' },
          { q: 'Can you remove every other seller?', a: 'We remove sellers who break your distribution terms or sell grey market or non genuine stock. Sellers with a legitimate right to resell are handled through pricing and supply agreements instead.' },
          { q: 'What does it cost?', a: 'Either a margin on agreed trade terms or a monthly fee, set after the audit shows what the work involves.' },
        ]} />
      </Section>

      <CTABand title="Find out who is selling your products today." body="Send us your ASINs. We come back with the seller list, price gaps and the first fixes." topic="marketplace-audit" label="Get a marketplace audit" />
      <Related links={[
        { to: '/brand-protection', label: 'Brand Protection', body: 'Unauthorised sellers and grey stock.' },
        { to: '/tools/competitor-analysis', label: 'Competitor Analysis', body: 'Who is cheaper and who is growing.' },
        { to: '/how-it-works', label: 'How it works', body: 'Partnership models and onboarding.' },
      ]} />
    </SitePage>
  );
}
