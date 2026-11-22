import { useRef, type ReactNode } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Check, X, UserX, Globe2, PackageX, ShieldCheck, Bell, ScanSearch, Network, Send, Gavel, CircleCheck, Star, Camera, FileText, LineChart, Barcode } from 'lucide-react';
import { useTicker, card, ScrollStory, type StoryPhase } from './MarketplaceViz';

/* Brand Protection page visuals: the three threats, the six signals, the evidence pack and
   enforcement from alert to closed supply. Every figure is an illustration. */

/* ───────── Hero: example cases ───────── */

export function HeroCases() {
  const cases = [
    { sev: 'High', ch: 'Amazon UK', t: 'Unauthorised seller on Oat Bites 500g', d: 'QuickDeals Trading, £4.97 via FBA, not on your list' },
    { sev: 'High', ch: 'Temu', t: 'Grey market stock on Protein Bar 12 pack', d: 'Ships from Germany, 21% under your SRP' },
    { sev: 'Medium', ch: 'Temu', t: '3 new sellers listed your products', d: 'Listed this week, none on your authorised list' },
  ];
  return (
    <div className="p-4 grid gap-2">
      <div className="flex items-center justify-between"><span className="text-[13px] font-semibold">Loop Protect cases</span><span className="flex items-center gap-1.5 text-[12px] text-muted"><span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />Checked today</span></div>
      {cases.map((c, i) => (
        <motion.div key={c.t} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.18 }} className="flex gap-2.5 rounded-xl border border-line p-2.5">
          <span className={`text-[11px] font-semibold rounded px-1.5 py-0.5 h-fit ${c.sev === 'High' ? 'bg-red-tint text-danger' : 'bg-sunken text-warning'}`}>{c.sev}</span>
          <p className="text-[13px] leading-[18px] flex-1"><span className="font-medium">{c.t}</span><br /><span className="text-muted">{c.d}</span></p>
          <span className="text-[10.5px] font-medium text-muted whitespace-nowrap">{c.ch}</span>
        </motion.div>
      ))}
    </div>
  );
}

/* ───────── Three threats ───────── */

function UnauthViz() {
  const { ref, n } = useTicker(1200, 4);
  const list = ['Northfield Direct', 'Loopretail', 'Partner Foods Ltd'];
  return (
    <div ref={ref} className="h-[250px] p-4 grid grid-cols-[1fr_1fr] gap-3 items-center">
      <div className={`${card} p-3 text-[12px]`}>
        <div className="font-semibold mb-2">Your authorised list</div>
        {list.map((s) => <div key={s} className="flex items-center gap-1.5 py-0.5"><Check size={12} className="text-success" aria-hidden="true" />{s}</div>)}
      </div>
      <div className="relative">
        <div className={`${card} p-3 text-[12px] relative overflow-hidden`}>
          <div className="text-muted">New seller on your listing</div>
          <div className="font-semibold mt-0.5">QuickDeals Trading</div>
          <div className="text-muted">£4.97 · FBA · 40 units</div>
          {n < 2 && <motion.div className="absolute left-0 right-0 h-6 bg-gradient-to-b from-transparent via-brand-red/15 to-transparent" animate={{ top: ['-20%', '100%'] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }} />}
        </div>
        <AnimatePresence>
          {n >= 2 && (
            <motion.span initial={{ scale: 1.6, opacity: 0, rotate: -14 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} exit={{ opacity: 0 }}
              className="absolute -bottom-3 right-1 rounded-md border-2 border-brand-red text-brand-red bg-surface px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">Not on your list</motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function GreyViz() {
  const { ref, n } = useTicker(1500, 3);
  return (
    <div ref={ref} className="h-[250px] p-4 flex flex-col justify-center gap-3">
      <div className="flex items-center gap-2">
        <div className={`${card} px-3 py-2 text-[12px]`}><div className="font-semibold">Warehouse, Germany</div><div className="text-muted">Bought at EU trade price</div></div>
        <div className="relative flex-1 h-px">
          <div className="absolute inset-0 border-t-2 border-dashed border-warning/60" />
          <motion.span className="absolute -top-[5px] w-2.5 h-2.5 rounded-full bg-warning" animate={{ left: ['0%', '100%'] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
        <div className={`${card} px-3 py-2 text-[12px]`}><div className="font-semibold">Temu and Amazon UK</div><div className="text-muted">Your listings</div></div>
      </div>
      <div className={`${card} p-3 grid gap-2 text-[12px]`}>
        {[['Their price', 4.4, 0.63, 'bg-warning'], ['Your SRP', 6.99, 1, 'bg-ink/80']].map(([l, v, w, tone]) => (
          <div key={l as string} className="grid grid-cols-[72px_1fr_44px] items-center gap-2">
            <span className="text-muted">{l}</span>
            <div className="h-2 rounded-full bg-sunken overflow-hidden"><motion.div className={`h-full rounded-full ${tone}`} initial={{ width: 0 }} whileInView={{ width: `${(w as number) * 100}%` }} transition={{ duration: 0.9 }} /></div>
            <span className="tnum text-right font-medium">£{(v as number).toFixed(2)}</span>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.span key={n} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="self-start rounded-full px-2.5 py-1 text-[11px] font-semibold bg-warning/15 text-ink">
          {['Ships from DE', 'German label, no UK address', '37% under your SRP'][n]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function FakeViz() {
  const { ref, n } = useTicker(1000, 5);
  const diffs = ['Batch code does not exist', 'Hologram missing', 'Barcode printed off centre'];
  return (
    <div ref={ref} className="h-[250px] p-4 grid grid-cols-2 grid-rows-[1fr_auto] gap-3">
      {[{ t: 'Genuine', ok: true }, { t: 'Test buy', ok: false }].map((p) => (
        <div key={p.t} className={`${card} relative overflow-hidden p-3 flex flex-col items-center`}>
          <span className="self-start text-[11px] text-muted">{p.t}</span>
          <div className="mt-2 w-14 h-16 rounded-lg relative shadow-sm" style={{ background: p.ok ? 'linear-gradient(160deg,#1f6f5c,#0f4a3d)' : 'linear-gradient(160deg,#3c8a76,#2c6155)' }}>
            {p.ok && <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-white via-sky-200 to-amber-200" />}
            <span className="absolute bottom-2 left-1.5 right-1.5 h-2 rounded-sm bg-white/90" style={{ marginLeft: p.ok ? 0 : 6 }} />
          </div>
          <span className="mt-2 font-mono text-[10.5px] text-muted">{p.ok ? 'LOT 24-118' : 'LOT 99-000'}</span>
          {!p.ok && <motion.div className="absolute left-0 right-0 h-8 bg-gradient-to-b from-transparent via-brand-red/15 to-transparent" animate={{ top: ['-20%', '100%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} />}
        </div>
      ))}
      <div className="col-span-2 grid gap-1">
        {diffs.map((f, i) => (
          <motion.div key={f} animate={{ opacity: n > i ? 1 : 0.25 }} className="flex items-center gap-1.5 text-[11.5px]"><X size={12} className="text-brand-red shrink-0" aria-hidden="true" />{f}</motion.div>
        ))}
      </div>
    </div>
  );
}

const THREATS = [
  {
    icon: UserX, tag: 'Unauthorised seller', title: 'Genuine stock, sold by someone you never approved.',
    body: 'A retailer clearing stock, a distributor with overflow or a trade account that was never meant to sell online, now on your listings and setting your price.',
    spot: 'Seller checked against your authorised list every day, with price, fulfilment and stock level.',
    fix: ['Notice with the evidence first', 'Brand Registry report if they keep selling', 'The account that supplied them found and closed'],
    viz: <UnauthViz />,
  },
  {
    icon: Globe2, tag: 'Grey market stock', title: 'Your product, brought in by the back door.',
    body: 'Genuine stock bought cheaply in Europe or elsewhere and sold in the UK on Amazon or Temu without consent, often with the wrong labels and no UK contact details.',
    spot: 'Seller location and ship from country, price gaps against Amazon DE, FR, IT and ES, labels in test buys.',
    fix: ['Test buy to confirm the origin', 'Route traced back to the EU distributor', 'Removed under your distribution terms'],
    viz: <GreyViz />,
  },
  {
    icon: PackageX, tag: 'Counterfeit stock', title: 'Not your product at all.',
    body: 'Fakes sold on your listing or a copy of it. They fail on quality, carry your name, and the complaints and returns land on your brand.',
    spot: 'Batch codes that do not exist, missing security marks, packaging differences and quality complaints in reviews.',
    fix: ['Test buy with side by side photos', 'Counterfeit report to the marketplace with proof', 'Trading Standards referral where needed'],
    viz: <FakeViz />,
  },
];

export function ThreeThreats() {
  return (
    <div className="grid lg:grid-cols-3 gap-4">
      {THREATS.map((s, i) => {
        const I = s.icon;
        return (
          <motion.article key={s.tag} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.12, duration: 0.55 }}
            className="rounded-[22px] bg-canvas border border-line overflow-hidden flex flex-col">
            <div className="bg-surface/70 border-b border-line">{s.viz}</div>
            <div className="p-6 flex flex-col gap-3 flex-1">
              <span className="inline-flex items-center gap-2 self-start rounded-full bg-red-tint text-red-text px-2.5 py-1 text-[12px] font-semibold"><I size={14} aria-hidden="true" />{s.tag}</span>
              <h3 className="text-[21px] leading-[27px] font-semibold tracking-[-0.015em]">{s.title}</h3>
              <p className="text-[15px] leading-[23px] text-muted">{s.body}</p>
              <div className="rounded-xl bg-surface px-4 py-3 text-[13.5px] leading-[20px]"><span className="font-semibold">How we spot it: </span><span className="text-muted">{s.spot}</span></div>
              <ul className="grid gap-2 mt-1">
                {s.fix.map((f) => <li key={f} className="flex gap-2 text-[14px] leading-[20px]"><ShieldCheck size={16} className="text-success shrink-0 mt-[2px]" aria-hidden="true" />{f}</li>)}
              </ul>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

/* ───────── Six signals ───────── */

function SellerSig() {
  const { ref, n } = useTicker(1100, 5);
  const rows = [['Northfield Direct', 'Amazon UK', true], ['Loopretail', 'TikTok Shop', true], ['DealsHub_UK', 'Temu', false], ['ValueWorld', 'Temu', false]] as const;
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-1 px-4 text-[12.5px]">
      {rows.map(([s, ch, ok], i) => (
        <motion.div key={s} animate={{ opacity: ok || n > i - 1 ? 1 : 0, x: ok || n > i - 1 ? 0 : 12 }} className={`flex items-center justify-between rounded-md px-3 py-1.5 ${ok ? '' : 'bg-red-tint/60'}`}>
          <span className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${ok ? 'bg-success' : 'bg-brand-red'}`} />{s}</span>
          <span className="flex items-center gap-2 text-muted">{ch}{!ok && <span className="text-[10.5px] font-semibold text-danger">new</span>}</span>
        </motion.div>
      ))}
    </div>
  );
}
function PriceSig() {
  const { ref } = useTicker(2000, 2);
  return (
    <div ref={ref} className="h-full flex flex-col justify-center px-5">
      <div className="flex justify-between text-[11px] text-muted mb-1"><span>Last 30 days</span><span>SRP £6.99</span></div>
      <svg viewBox="0 0 240 90" preserveAspectRatio="none" className="w-full h-[96px]" aria-hidden="true">
        <line x1="0" x2="240" y1="30" y2="30" strokeDasharray="4 4" className="stroke-ink/30" vectorEffect="non-scaling-stroke" />
        <motion.path d="M0,28 L40,27 L80,29 L110,28 L130,52 L150,66 L170,62 L200,70 L240,68" fill="none" strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="stroke-brand-red"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: false }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
        <motion.circle cx="130" cy="52" r="5" className="fill-brand-red" initial={{ scale: 0 }} whileInView={{ scale: [0, 1.4, 1] }} transition={{ delay: 1, duration: 0.5 }} />
      </svg>
      <div className="text-[12px] font-medium mt-1">Dropped 23% under SRP on day 18</div>
    </div>
  );
}
function ListingSig() {
  const { ref, n } = useTicker(1400, 3);
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-2 px-4 text-[12.5px]">
      <div className={`${card} p-3`}>
        <div className="text-[11px] text-muted mb-1">Title on your listing</div>
        <div>Northfield Oat Bites 500g, <motion.span animate={{ backgroundColor: n > 0 ? 'rgba(230,25,43,0.12)' : 'rgba(0,0,0,0)' }} className={n > 0 ? 'line-through text-danger' : ''}>Northfield</motion.span>{n > 0 && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-danger font-medium"> Generic</motion.span>} Brand Snack</div>
      </div>
      <div className="flex gap-2">
        {['Image 1', 'Image 2', 'Image 3'].map((im, i) => (
          <motion.div key={im} animate={{ borderColor: n === 2 && i === 0 ? '#e6192b' : 'rgba(0,0,0,0.08)' }} className="flex-1 h-12 rounded-lg border-2 bg-sunken grid place-items-center text-[10px] text-muted">{n === 2 && i === 0 ? 'replaced' : im}</motion.div>
        ))}
      </div>
    </div>
  );
}
function StockSig() {
  const bars = [12, 14, 11, 13, 12, 96, 15];
  return (
    <div className="h-full flex flex-col justify-center px-5">
      <div className="text-[11px] text-muted mb-2">Units one seller holds, by day</div>
      <div className="flex items-end gap-2 h-[90px]">
        {bars.map((b, i) => (
          <motion.div key={i} className={`flex-1 rounded-t-md ${b > 50 ? 'bg-brand-red' : 'bg-ink/20'}`} initial={{ height: 0 }} whileInView={{ height: `${b}%` }} viewport={{ once: false }} transition={{ delay: i * 0.08, duration: 0.5 }} />
        ))}
      </div>
      <div className="text-[12px] font-medium mt-2">Sudden 960 units: likely a clearance lot</div>
    </div>
  );
}
function FakeSig() {
  const { ref, n } = useTicker(1100, 4);
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-2 px-4 text-[12.5px]">
      {[['Batch code', 'LOT 99-000', 'Not in your batch list'], ['Security label', 'Missing', 'Genuine packs carry one'], ['Barcode', '5060000000011', 'Matches']].map(([k, v, note], i) => {
        const bad = i < 2;
        return (
          <motion.div key={k} animate={{ opacity: n > i ? 1 : 0.3 }} className={`flex items-center justify-between rounded-lg px-3 py-2 border ${bad ? 'bg-red-tint/50 border-brand-red/25' : 'bg-surface border-line'}`}>
            <span><span className="text-muted">{k}: </span><span className="font-mono">{v}</span></span>
            <span className={`text-[10.5px] font-semibold ${bad ? 'text-danger' : 'text-success'}`}>{note}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
function ReviewSig() {
  const { ref, n } = useTicker(1500, 3);
  const r = [['Tastes stale, not like before', 'DealsHub_UK'], ['Box was a different colour', 'DealsHub_UK'], ['Seal was already broken', 'DealsHub_UK']];
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-1.5 px-4 text-[12.5px]">
      {r.map(([t, s], i) => (
        <motion.div key={t} animate={{ opacity: n >= i ? 1 : 0.25 }} className={`${card} px-3 py-2`}>
          <div className="flex items-center gap-0.5 text-warning">{[0, 1, 2, 3, 4].map((x) => <Star key={x} size={11} fill={x < 1 ? 'currentColor' : 'none'} aria-hidden="true" />)}</div>
          <div className="mt-0.5">{t} <span className="text-muted">· sold by {s}</span></div>
        </motion.div>
      ))}
    </div>
  );
}

const SIGNALS = [
  { title: 'Seller activity', body: 'Who sells your products on Amazon, Temu, eBay and TikTok Shop, and whether each one is authorised, unknown or grey market.', viz: <SellerSig /> },
  { title: 'Price movement', body: 'Sudden drops, undercutting and prices well under your SRP that damage what your product is worth.', viz: <PriceSig /> },
  { title: 'Listing changes', body: 'Wrong images, edited titles, hijacked listings, duplicate pages and keyword misuse.', viz: <ListingSig /> },
  { title: 'Stock behaviour', body: 'Odd quantities, old stock and clearance supply that point to a leak in your distribution.', viz: <StockSig /> },
  { title: 'Counterfeit signals', body: 'Listings and sellers that need a test buy, a packaging check or a batch code review.', viz: <FakeSig /> },
  { title: 'Reviews', body: 'Complaints about damaged, old or different product, traced back to the seller who shipped it.', viz: <ReviewSig /> },
];

export function SixSignals() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {SIGNALS.map((l, i) => (
        <motion.article key={l.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: (i % 3) * 0.1, duration: 0.45 }}
          className="rounded-[22px] bg-surface border border-line p-2 flex flex-col hover:border-ink/20 transition-colors">
          <div className="h-[178px] rounded-[16px] bg-canvas border border-line/70 overflow-hidden">{l.viz}</div>
          <div className="px-4 pt-5 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-[12px] font-semibold text-red-text tnum">0{i + 1}</span>
              <h3 className="text-[20px] leading-[26px] font-semibold tracking-[-0.015em]">{l.title}</h3>
            </div>
            <p className="mt-2 text-[15px] leading-[23px] text-muted">{l.body}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

/* ───────── Evidence pack ───────── */

export function EvidencePack({ photo }: { photo: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const items = [
    { icon: Camera, t: 'Test buy photos', d: 'Label, seal, batch code and packaging' },
    { icon: FileText, t: 'Seller record', d: 'Name, address, storefront screenshots' },
    { icon: LineChart, t: 'Price history', d: '90 days against your SRP' },
    { icon: Barcode, t: 'Batch and packaging check', d: 'Side by side with genuine stock' },
  ];
  return (
    <div ref={ref} className="relative">
      <div className="rounded-[22px] overflow-hidden aspect-[4/3] bg-sunken">{photo}</div>
      <div className="relative -mt-28 mx-4 sm:mx-0 sm:absolute sm:mt-0 sm:-right-6 sm:bottom-6 sm:w-[min(360px,80%)]">
        <div className="bg-surface rounded-2xl border border-line shadow-[0_24px_60px_-24px_rgba(18,22,20,0.4)] p-4">
          <div className="flex items-center justify-between mb-3"><span className="text-[13px] font-semibold">Evidence pack · case 1042</span><span className="text-[11px] text-muted">{seen ? '4 of 4' : '0 of 4'}</span></div>
          <div className="grid gap-2">
            {items.map((it, i) => {
              const I = it.icon;
              return (
                <motion.div key={it.t} initial={{ opacity: 0, y: 8 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.25 }} className="flex items-center gap-3 rounded-xl bg-canvas px-3 py-2">
                  <span className="w-8 h-8 rounded-lg bg-surface border border-line grid place-items-center shrink-0"><I size={15} aria-hidden="true" /></span>
                  <span className="text-[12.5px] leading-[17px] flex-1"><span className="font-medium block">{it.t}</span><span className="text-muted">{it.d}</span></span>
                  <motion.span initial={{ scale: 0 }} animate={seen ? { scale: 1 } : {}} transition={{ delay: 0.45 + i * 0.25, type: 'spring' }} className="w-5 h-5 rounded-full bg-success text-white grid place-items-center"><Check size={11} strokeWidth={3} /></motion.span>
                </motion.div>
              );
            })}
          </div>
          <motion.div initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ delay: 1.4 }} className="mt-3 rounded-lg bg-ink text-white text-center text-[12.5px] font-medium py-2">Ready to file</motion.div>
        </div>
      </div>
    </div>
  );
}

/* ───────── Enforcement: alert to closed supply ───────── */

function FlagViz() {
  return (
    <div className="h-full p-6 flex flex-col justify-center gap-3">
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring' }} className={`${card} p-4 flex gap-3 shadow-lg`}>
        <span className="w-9 h-9 rounded-xl bg-brand-red text-white grid place-items-center shrink-0"><Bell size={17} /></span>
        <div className="text-[13px]"><div className="font-semibold">New case: unauthorised seller</div><div className="text-muted">DealsHub_UK on Temu, Oat Bites 500g, £4.40</div><div className="text-[11px] text-muted mt-1">Emailed to your team · 07:02</div></div>
      </motion.div>
      {['Seller not on your authorised list', 'Price 37% under your SRP', 'Listed in the last 24 hours'].map((t, i) => (
        <motion.div key={t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.2 }} className="flex items-center gap-2 text-[13px] pl-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-red" />{t}</motion.div>
      ))}
    </div>
  );
}
function VerifyViz() {
  return (
    <div className="h-full p-6 grid grid-cols-2 gap-3 content-center">
      {[{ t: 'Genuine', ok: true }, { t: 'Test buy', ok: false }].map((p, i) => (
        <motion.div key={p.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }} className={`${card} p-4 flex flex-col items-center gap-2`}>
          <span className="self-start text-[11px] text-muted">{p.t}</span>
          <div className="w-16 h-20 rounded-lg" style={{ background: p.ok ? 'linear-gradient(160deg,#e6192b,#a40f1c)' : 'linear-gradient(160deg,#e6192b,#a40f1c)' }} />
          <span className="font-mono text-[11px]">{p.ok ? 'LOT 24-118' : 'LOT 23-406 (DE)'}</span>
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="col-span-2 rounded-xl bg-surface border border-line px-4 py-3 text-[13px]">
        <span className="font-semibold">Result: </span>genuine product, German batch. This is grey market stock, not a fake.
      </motion.div>
    </div>
  );
}
function TraceViz() {
  const chain = [
    { t: 'DealsHub_UK', d: 'Seller on Temu', tone: 'bg-brand-red text-white' },
    { t: 'EU Wholesale GmbH', d: 'Bought from, per invoice trail', tone: 'bg-surface' },
    { t: 'Your distributor, Germany', d: 'Batch 23-406 shipped here', tone: 'bg-surface' },
    { t: 'Your factory', d: 'Batch 23-406, March', tone: 'bg-ink text-white' },
  ];
  return (
    <div className="h-full p-6 flex flex-col justify-center">
      {chain.map((c, i) => (
        <div key={c.t} className="flex flex-col items-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.35 }}
            className={`w-full max-w-[320px] rounded-xl border border-line px-4 py-2.5 text-[13px] ${c.tone}`}>
            <div className="font-semibold">{c.t}</div><div className="opacity-70 text-[12px]">{c.d}</div>
          </motion.div>
          {i < chain.length - 1 && <motion.div initial={{ height: 0 }} animate={{ height: 18 }} transition={{ delay: i * 0.35 + 0.2 }} className="w-0.5 bg-brand-red/50" />}
        </div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="mt-3 self-center text-[12px] font-semibold text-red-text">Leak found: German distributor selling outside its territory</motion.div>
    </div>
  );
}
function NoticeViz() {
  return (
    <div className="h-full p-6 flex flex-col justify-center gap-3">
      <motion.div initial={{ opacity: 0, y: 16, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} className={`${card} p-4 text-[12.5px] leading-[19px] shadow-lg`}>
        <div className="text-[11px] text-muted">To: DealsHub_UK · Re: Northfield Oat Bites 500g</div>
        <div className="mt-2">You are listing Northfield products you are not authorised to sell in the UK. The attached evidence shows the stock entered the UK outside the brand's distribution agreement. Please remove the listings within 72 hours.</div>
        <div className="mt-2 flex gap-1.5">{['test-buy.jpg', 'batch-check.pdf', 'price-history.csv'].map((f) => <span key={f} className="rounded bg-sunken px-1.5 py-0.5 text-[10.5px] font-mono">{f}</span>)}</div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-2 text-[13px]"><Send size={14} className="text-success" />Sent · reply window 72 hours</motion.div>
    </div>
  );
}
function ReportViz() {
  const steps = ['Brand Registry report filed', 'Marketplace review', 'Listings removed'];
  return (
    <div className="h-full p-6 flex flex-col justify-center gap-3">
      {steps.map((s, i) => (
        <motion.div key={s} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.45 }} className={`${card} flex items-center gap-3 px-4 py-3 text-[13.5px]`}>
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.45 + 0.25, type: 'spring' }} className="w-6 h-6 rounded-full bg-success text-white grid place-items-center"><Check size={13} strokeWidth={3} /></motion.span>{s}
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="rounded-xl bg-surface border border-line px-4 py-3 text-[13px] flex items-center justify-between">
        <span>Sellers on the listing</span><span className="font-semibold tnum">4 → 1</span>
      </motion.div>
    </div>
  );
}
function CloseViz() {
  return (
    <div className="h-full p-6 flex flex-col justify-center items-center gap-4 text-center">
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="w-16 h-16 rounded-full bg-success text-white grid place-items-center"><CircleCheck size={30} /></motion.span>
      <div className="text-[17px] font-semibold">Case 1042 closed</div>
      <div className="grid gap-2 w-full max-w-[320px] text-[13px]">
        {['Distributor reminded of territory terms', 'Batch codes flagged for future checks', 'Seller watched for 90 days'].map((t, i) => (
          <motion.div key={t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.2 }} className={`${card} px-3 py-2`}>{t}</motion.div>
        ))}
      </div>
    </div>
  );
}

const ENFORCE: StoryPhase[] = [
  { icon: Bell, time: 'Day 0', title: 'Flag', viz: <FlagViz />, lead: 'The daily check opens a case the moment a seller, price or listing breaks your rules, and emails your team.', work: ['New sellers on Amazon, Temu, eBay and TikTok Shop', 'Prices well under your SRP', 'Listing edits, new copies and lookalikes', 'Severity set so urgent cases come first'], out: 'A case in your dashboard with everything found so far.' },
  { icon: ScanSearch, time: 'Day 1', title: 'Verify', viz: <VerifyViz />, lead: 'We confirm what the stock really is before anyone is accused of anything.', work: ['Seller checked against your authorised list', 'Test buy where the stock is in doubt', 'Labels, seals and batch codes compared with genuine stock', 'Decided: unauthorised, grey market or counterfeit'], out: 'The right label on the case, so the right fix follows.' },
  { icon: Network, time: 'Days 2 to 5', title: 'Trace the supply', tag: 'New', viz: <TraceViz />, lead: 'We work backwards from the seller to where they buy, so the same stock cannot simply come back next week.', work: ['Batch code matched to the shipment it left your factory in', 'Invoice trail and seller storefront checked for their supplier', 'The distributor or trade account behind the leak identified', 'A plan to close it with you: terms, allocation or account review'], out: 'The source of the leak, named, with the evidence behind it.' },
  { icon: Send, time: 'Within 72 hours', title: 'Notice', viz: <NoticeViz />, lead: 'The seller receives the evidence and a clear request to stop, before anything is reported.', work: ['Notice written for the case type', 'Evidence attached from the test buy and price history', 'Reply window tracked in the case', 'You approve before it goes'], out: 'Many sellers leave at this stage, with no report needed.' },
  { icon: Gavel, time: 'After the notice', title: 'Report and remove', viz: <ReportViz />, lead: 'If they keep selling, we take it to the marketplace with a pack it can act on.', work: ['Brand Registry or marketplace IP report filed', 'Counterfeit cases sent with side by side proof', 'Follow ups until the listing is removed', 'Trading Standards referral for serious fakes'], out: 'The seller off your listing and the Buy Box back with you.' },
  { icon: CircleCheck, time: 'Ongoing', title: 'Close and prevent', viz: <CloseViz />, lead: 'A case only closes when the seller is gone and the supply route is shut.', work: ['Supply leak closed with your distributor', 'Batch codes and seller names added to future checks', 'The seller watched for 90 days', 'Everything kept in your monthly report'], out: 'Fewer repeat sellers, month after month.' },
];

export function EnforcementStory() {
  return <ScrollStory phases={ENFORCE} step="Step" outLabel="Outcome" />;
}
