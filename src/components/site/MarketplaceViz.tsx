import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Check, X, Globe2, Copy, UserX, ShieldCheck, Map as MapIcon, Wrench, Rocket, BarChart3 } from 'lucide-react';
import { FaAmazon, FaEbay } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

/* Marketplace Control page visuals: the three kinds of seller, the before and after comparison,
   and the four phases of a takeover. Every figure here is an illustration, labelled as such. */

/* A loop that ticks while the element is on screen, so the visuals replay as people scroll. */
export function useTicker(ms: number, steps: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setN((x) => (x + 1) % steps), ms);
    return () => clearInterval(t);
  }, [inView, ms, steps]);
  return { ref, n, inView };
}

export const card = 'rounded-[18px] bg-surface border border-line';

/* ───────── 1. Three kinds of seller ───────── */

function GreyViz() {
  const { ref, n } = useTicker(1400, 4);
  return (
    <div ref={ref} className="relative h-[250px] p-4 flex flex-col justify-center gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className={`${card} px-3 py-2 text-[12px]`}>
          <div className="font-semibold">Warehouse, Germany</div>
          <div className="text-muted">Bought at EU price</div>
        </div>
        <div className="relative flex-1 h-px mx-1">
          <div className="absolute inset-0 border-t-2 border-dashed border-brand-red/40" />
          <motion.div className="absolute -top-[5px] w-2.5 h-2.5 rounded-full bg-brand-red" animate={{ left: ['0%', '100%'] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
        <div className={`${card} px-3 py-2 text-[12px]`}>
          <div className="font-semibold">Your UK listing</div>
          <div className="text-muted">Amazon UK</div>
        </div>
      </div>
      <div className={`${card} p-3 grid gap-2 text-[12px]`}>
        {[
          { l: 'Amazon DE, in £', v: 4.47, w: 0.64, tone: 'bg-brand-red' },
          { l: 'Your UK price', v: 6.99, w: 1, tone: 'bg-ink/80' },
        ].map((r) => (
          <div key={r.l} className="grid grid-cols-[96px_1fr_44px] items-center gap-2">
            <span className="text-muted">{r.l}</span>
            <div className="h-2 rounded-full bg-sunken overflow-hidden"><motion.div className={`h-full rounded-full ${r.tone}`} initial={{ width: 0 }} whileInView={{ width: `${r.w * 100}%` }} viewport={{ once: false }} transition={{ duration: 0.9 }} /></div>
            <span className="tnum text-right font-medium">£{r.v.toFixed(2)}</span>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={n > 1 ? 'b' : 'a'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
          className="self-start rounded-full px-2.5 py-1 text-[11px] font-semibold bg-red-tint text-red-text">
          {n > 1 ? 'Ships from DE, seller based outside the UK' : '36% under your UK price'}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function LookalikeViz() {
  const { ref, n } = useTicker(1100, 5);
  const found = ['Logo missing from the pack', 'Different barcode', 'Reviews borrowed from yours'];
  return (
    <div ref={ref} className="relative h-[250px] p-4 grid grid-cols-2 grid-rows-[1fr_auto] gap-3">
      {[{ t: 'Your product', ok: true }, { t: 'On your listing', ok: false }].map((p) => (
        <div key={p.t} className={`${card} relative overflow-hidden p-3 flex flex-col items-center`}>
          <span className="self-start text-[11px] text-muted">{p.t}</span>
          <div className="mt-2 w-12 h-16 shrink-0 rounded-lg relative shadow-sm" style={{ background: p.ok ? 'linear-gradient(160deg,#e6192b,#a40f1c)' : 'linear-gradient(160deg,#d9534f,#8f2b28)' }}>
            {p.ok && <span className="absolute top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white/90" />}
            <span className="absolute bottom-3 left-2 right-2 h-1.5 rounded bg-white/70" />
            <span className="absolute bottom-6 left-2 right-5 h-1.5 rounded bg-white/50" />
          </div>
          <span className={`mt-2 text-[11px] font-semibold rounded px-1.5 py-0.5 ${p.ok ? 'bg-sunken text-success' : 'bg-red-tint text-danger'}`}>{p.ok ? 'Genuine' : 'Near copy'}</span>
          {!p.ok && <motion.div className="absolute left-0 right-0 h-8 bg-gradient-to-b from-transparent via-brand-red/15 to-transparent" animate={{ top: ['-20%', '100%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} />}
        </div>
      ))}
      <div className="col-span-2 grid gap-1 -mt-1">
        {found.map((f, i) => (
          <motion.div key={f} animate={{ opacity: n > i ? 1 : 0.25 }} className="flex items-center gap-1.5 text-[11.5px]">
            <X size={12} className="text-brand-red shrink-0" aria-hidden="true" />{f}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function HijackViz() {
  const { ref, n } = useTicker(1300, 4); // 0 calm, 1 joins, 2 takes Buy Box, 3 removed
  return (
    <div ref={ref} className="relative h-[250px] p-4 flex flex-col justify-center">
      <div className={`${card} p-3 text-[12px]`}>
        <div className="flex items-center justify-between mb-2"><span className="font-semibold">Sellers on this listing</span><span className="text-muted">live</span></div>
        <div className="grid gap-1.5">
          <div className="flex items-center justify-between rounded-lg px-2 py-1.5 bg-canvas">
            <span className="font-medium">Your authorised seller</span>
            <span className="flex items-center gap-2"><span className="tnum">£6.99</span>
              <motion.span animate={{ opacity: n === 1 || n === 2 ? 0.25 : 1 }} className="text-[10.5px] font-semibold rounded px-1.5 py-0.5 bg-sunken text-success">Buy Box</motion.span></span>
          </div>
          <AnimatePresence>
            {n >= 1 && (
              <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: n === 3 ? 0.45 : 1, x: 0 }} exit={{ opacity: 0, x: -24 }}
                className={`flex items-center justify-between rounded-lg px-2 py-1.5 border ${n === 3 ? 'border-line bg-surface line-through' : 'border-brand-red/40 bg-red-tint/50'}`}>
                <span className="font-medium">ZX Trading 88 <span className="no-underline text-muted font-normal">joined today</span></span>
                <span className="flex items-center gap-2"><span className="tnum">£4.10</span>
                  {n === 2 && <motion.span initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="text-[10.5px] font-semibold rounded px-1.5 py-0.5 bg-brand-red text-white">Buy Box</motion.span>}
                  {n === 3 && <span className="text-[10.5px] font-semibold rounded px-1.5 py-0.5 bg-ink text-white no-underline">Removed</span>}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-[12px] text-muted">
          {['Listing is clean: one seller, your price.', 'A new seller joins with unrelated stock.', 'They undercut and take the Buy Box.', 'Case filed, seller removed, Buy Box back.'][n]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

const SELLERS: { icon: typeof Globe2; tag: string; title: string; body: string; signal: string; fix: string[]; viz: ReactNode }[] = [
  {
    icon: Globe2, tag: 'Grey market stock', title: 'Genuine product, wrong route in.',
    body: 'Your real product, bought cheaply in Europe or elsewhere and sold into the UK without your permission. It undercuts your UK price and pulls your trade customers down with it.',
    signal: 'Seller based outside the UK, the same ASIN far cheaper on Amazon DE, FR, IT or ES, new FBA stock.',
    fix: ['Test buy to confirm where the stock came from', 'Supply chain traced and closed with your distributor', 'Seller removed under your distribution terms'],
    viz: <GreyViz />,
  },
  {
    icon: Copy, tag: 'Lookalikes', title: 'A near copy sold as yours.',
    body: 'A product that looks like yours, sold on your listing or on a copy of it. Shoppers think they bought your brand, so the bad reviews land on you.',
    signal: 'Different barcode or packaging in test buys, review complaints about quality, a second listing with your photos.',
    fix: ['Test buy and side by side evidence', 'Brand Registry report for counterfeit or trademark use', 'Copied photos and text taken down'],
    viz: <LookalikeViz />,
  },
  {
    icon: UserX, tag: 'Hijackers', title: 'Anyone who joins your listing.',
    body: 'Sellers who attach themselves to your listing with unrelated, old or poor stock, win the Buy Box on price and leave your brand to answer the complaints.',
    signal: 'A seller count spike, a new seller winning the Buy Box, price below your SRP.',
    fix: ['Seen the same day by the daily Keepa check', 'Notice sent and Brand Registry case filed', 'Buy Box recovered and the listing locked down'],
    viz: <HijackViz />,
  },
];

export function SellerTypes() {
  return (
    <div className="grid lg:grid-cols-3 gap-4">
      {SELLERS.map((s, i) => {
        const I = s.icon;
        return (
          <motion.article key={s.tag} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: i * 0.12, duration: 0.5 }}
            className="rounded-[22px] bg-surface border border-line overflow-hidden flex flex-col">
            <div className="bg-canvas border-b border-line">{s.viz}</div>
            <div className="p-6 flex flex-col gap-3 flex-1">
              <span className="inline-flex items-center gap-2 self-start rounded-full bg-red-tint text-red-text px-2.5 py-1 text-[12px] font-semibold"><I size={14} aria-hidden="true" />{s.tag}</span>
              <h3 className="text-[21px] leading-[27px] font-semibold tracking-[-0.015em]">{s.title}</h3>
              <p className="text-[15px] leading-[23px] text-muted">{s.body}</p>
              <div className="rounded-xl bg-canvas px-4 py-3 text-[13.5px] leading-[20px]"><span className="font-semibold">How we spot it: </span><span className="text-muted">{s.signal}</span></div>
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

/* ───────── 2. Before and after, animated ───────── */

const JAGGED = 'M0,40 L20,52 L40,30 L60,62 L80,44 L100,70 L120,38 L140,66 L160,50 L180,74 L200,58 L220,78 L240,60';
const STEADY = 'M0,30 L20,29 L40,30 L60,28 L80,29 L100,28 L120,27 L140,28 L160,27 L180,27 L200,26 L220,27 L240,26';

export function CompareLive({ rows }: { rows: { label: string; with: string; without: string }[] }) {
  const [side, setSide] = useState<'without' | 'with'>('without');
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  useEffect(() => {
    if (!auto || !inView) return;
    const t = setInterval(() => setSide((s) => (s === 'with' ? 'without' : 'with')), 3600);
    return () => clearInterval(t);
  }, [auto, inView]);
  const w = side === 'with';
  const pick = (s: 'with' | 'without') => { setAuto(false); setSide(s); };
  const sellers = w ? 1 : 7;
  return (
    <div ref={ref} className="grid gap-4">
      <div role="tablist" aria-label="Compare" className="inline-flex justify-self-start rounded-full bg-surface border border-line p-1">
        {(['without', 'with'] as const).map((s) => (
          <button key={s} role="tab" aria-selected={side === s} onClick={() => pick(s)}
            className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors ${side === s ? 'text-white' : 'text-muted hover:text-ink'}`}>
            {side === s && <motion.span layoutId="cmp-pill" className={`absolute inset-0 rounded-full ${s === 'with' ? 'bg-petrol' : 'bg-ink'}`} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className="relative">{s === 'with' ? 'With Loopretail' : 'Without an operator'}</span>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        <div className={`${card} p-5`}>
          <div className="text-[13px] text-muted">Sellers on your main listing</div>
          <div className="mt-2 text-[40px] leading-none font-semibold tracking-[-0.04em] tnum">{sellers}</div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {Array.from({ length: 7 }, (_, i) => (
              <motion.span key={i} animate={{ scale: i < sellers ? 1 : 0.4, opacity: i < sellers ? 1 : 0.15 }} transition={{ delay: i * 0.04 }}
                className={`w-5 h-5 rounded-full ${i === 0 ? 'bg-success' : 'bg-brand-red'}`} />
            ))}
          </div>
        </div>
        <div className={`${card} p-5`}>
          <div className="text-[13px] text-muted">Your price over 30 days</div>
          <div className="relative mt-3">
            <span className="absolute right-0 -top-1 text-[10.5px] text-muted">your SRP</span>
            <svg viewBox="0 0 240 90" preserveAspectRatio="none" className="w-full h-[78px]" aria-hidden="true">
              <line x1="0" x2="240" y1="34" y2="34" stroke="currentColor" className="text-ink/30" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
              <motion.path initial={false} animate={{ d: w ? STEADY : JAGGED }} transition={{ duration: 0.9, ease: 'easeInOut' }}
                fill="none" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className={w ? 'stroke-success' : 'stroke-brand-red'} />
            </svg>
          </div>
          <div className="text-[13px] font-medium mt-1">{w ? 'Holds close to your SRP' : 'Drops whenever a reseller clears stock'}</div>
        </div>
        <div className={`${card} p-5`}>
          <div className="text-[13px] text-muted">Buy Box held by your seller</div>
          <div className="mt-2 text-[40px] leading-none font-semibold tracking-[-0.04em] tnum"><motion.span key={side} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{w ? '96%' : '41%'}</motion.span></div>
          <div className="mt-4 h-2.5 rounded-full bg-sunken overflow-hidden"><motion.div className={`h-full rounded-full ${w ? 'bg-success' : 'bg-brand-red'}`} animate={{ width: w ? '96%' : '41%' }} transition={{ duration: 0.8 }} /></div>
        </div>
      </div>

      <div className={`${card} overflow-hidden`}>
        {rows.map((r, i) => (
          <div key={r.label} className="grid md:grid-cols-[1fr_1.4fr] gap-1 md:gap-6 px-5 py-4 border-t border-line first:border-0 items-center">
            <div className="text-[14px] font-medium">{r.label}</div>
            <AnimatePresence mode="wait">
              <motion.div key={side + i} initial={{ opacity: 0, x: w ? 12 : -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-start gap-2 text-[15px]">
                {w ? <Check size={17} className="text-success shrink-0 mt-[2px]" aria-hidden="true" /> : <X size={17} className="text-brand-red shrink-0 mt-[2px]" aria-hidden="true" />}
                <span className={w ? 'text-ink' : 'text-muted'}>{w ? r.with : r.without}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <p className="text-[12px] text-muted">The three figures above are an illustration of a typical listing, not a client result.</p>
    </div>
  );
}

/* ───────── 3. How we take over ───────── */

function MapViz() {
  const nodes = [[18, 22, 1], [80, 16, 0], [88, 62, 0], [64, 86, 1], [14, 74, 0], [42, 8, 1], [94, 38, 0]] as const;
  return (
    <div className="relative w-full h-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {nodes.map(([x, y, bad], i) => <motion.line key={i} x1="50" y1="50" x2={x} y2={y} stroke="currentColor" className={bad ? 'text-brand-red/35' : 'text-ink/20'} strokeWidth="1.5" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 + i * 0.12 }} />)}
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-ink text-white px-3 py-2 text-[12px] font-semibold shadow-lg">Your ASIN</div>
      {nodes.map(([x, y, bad], i) => (
        <motion.span key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 + i * 0.12, type: 'spring' }}
          className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full ring-4 ${bad ? 'bg-brand-red ring-brand-red/15' : 'bg-success ring-success/15'}`} style={{ left: `${x}%`, top: `${y}%` }} />
      ))}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="absolute bottom-3 left-3 rounded-lg bg-surface border border-line px-3 py-2 text-[12px] shadow-sm">
        <b>7 sellers found</b>, 3 not authorised
      </motion.div>
    </div>
  );
}

function FixViz() {
  const items = ['SRP agreed and tracked', 'Titles and keywords rewritten', 'Images and A+ content replaced', 'Takedowns filed for 3 sellers', 'Stock plan and first order agreed'];
  return (
    <div className="p-4 md:p-6 grid gap-2 md:gap-2.5 content-center h-full">
      {items.map((t, i) => (
        <motion.div key={t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.22 }}
          className="flex items-center gap-3 rounded-xl bg-surface border border-line px-3 py-2.5 text-[13.5px]">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.35 + i * 0.22, type: 'spring' }} className="w-5 h-5 rounded-full bg-success text-white grid place-items-center shrink-0"><Check size={12} strokeWidth={3} /></motion.span>
          {t}
        </motion.div>
      ))}
    </div>
  );
}

function LaunchViz() {
  const ch = [{ n: 'Amazon UK', I: FaAmazon }, { n: 'TikTok Shop', I: SiTiktok }, { n: 'eBay', I: FaEbay }, { n: 'Temu', I: null }];
  return (
    <div className="p-6 grid grid-cols-2 gap-3 content-center h-full">
      {ch.map(({ n, I }, i) => (
        <motion.div key={n} initial={{ opacity: 0.35 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.35 }}
          className="rounded-2xl bg-surface border border-line p-4 flex flex-col gap-3">
          <span className="w-9 h-9 rounded-lg bg-canvas grid place-items-center text-ink">{I ? <I size={18} /> : <span className="text-[13px] font-bold">T</span>}</span>
          <span className="text-[14px] font-semibold">{n}</span>
          <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.35 }} className="self-start inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-success">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />Live
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}

function RunViz() {
  const bars = [38, 44, 41, 52, 58, 63, 71, 78];
  return (
    <div className="p-6 h-full flex flex-col justify-center gap-4">
      <div className="grid grid-cols-3 gap-2">
        {[['Buy Box', '96%'], ['Sellers', '1'], ['ACoS', '18%']].map(([l, v], i) => (
          <motion.div key={l} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className="rounded-xl bg-surface border border-line px-3 py-2.5">
            <div className="text-[11px] text-muted">{l}</div><div className="text-[20px] font-semibold tnum">{v}</div>
          </motion.div>
        ))}
      </div>
      <div className="rounded-xl bg-surface border border-line p-4">
        <div className="text-[12px] text-muted mb-3">Weekly sales</div>
        <div className="flex items-end gap-2 h-24">
          {bars.map((b, i) => <motion.div key={i} className={`flex-1 rounded-t-md ${i === bars.length - 1 ? 'bg-brand-red' : 'bg-ink/15'}`} initial={{ height: 0 }} animate={{ height: `${b}%` }} transition={{ delay: 0.2 + i * 0.07, duration: 0.5 }} />)}
        </div>
      </div>
    </div>
  );
}

const PHASES: StoryPhase[] = [
  {
    icon: MapIcon, time: 'Week 1', title: 'Map', viz: <MapViz />,
    lead: 'We find every seller, listing and price gap across the channels you sell on, before anything changes.',
    work: ['Every seller on your ASINs, with authorised status and where they ship from', 'Price gaps against your SRP on each channel', 'Listing health per ASIN: content, images, reviews, Buy Box', 'Competitors and lookalikes built on your demand'],
    out: 'An audit with the first fixes ranked by money at stake.',
  },
  {
    icon: Wrench, time: 'Weeks 2 to 3', title: 'Fix', viz: <FixViz />,
    lead: 'We clean up price, content and sellers so the listings are worth scaling.',
    work: ['SRP agreed with you and tracked on every channel', 'Titles, images and A+ content rewritten for UK search', 'Notices and Brand Registry cases for unauthorised and grey sellers', 'Stock plan and the first purchase order'],
    out: 'Clean listings, one price, and a stock plan you have signed off.',
  },
  {
    icon: Rocket, time: 'Week 4', title: 'Launch', viz: <LaunchViz />,
    lead: 'We switch channels on in order of opportunity, with ads and monitoring from day one.',
    work: ['First channels live, starting where your category already sells', 'Sponsored Products and TikTok campaigns to a target ACoS you set', 'Daily seller and price checks with instant alerts', 'Brand Dashboard logins for your team'],
    out: 'First UK orders, and your dashboard live.',
  },
  {
    icon: BarChart3, time: 'Ongoing', title: 'Run', viz: <RunViz />,
    lead: 'One operator accountable for every number, every week.',
    work: ['Daily checks on sellers, prices and the Buy Box', 'A weekly report on sales, ads, stock and protection', 'A monthly review against the targets we agreed', 'The next channel planned when the current ones are steady'],
    out: 'A marketplace business that grows without you managing it.',
  },
];

/* Mounts its children only once scrolled into view, so their entrance animation is seen. */
function WhenSeen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  return <div ref={ref} className="absolute inset-0">{seen && children}</div>;
}

export type StoryPhase = { icon: typeof MapIcon; time: string; title: string; viz: ReactNode; lead: string; work: string[]; out: string; tag?: string };

export function TakeoverSteps() { return <ScrollStory phases={PHASES} />; }

/* A sticky visual on the left that changes as each phase on the right scrolls past. */
export function ScrollStory({ phases, step = 'Phase', outLabel = 'You get' }: { phases: StoryPhase[]; step?: string; outLabel?: string }) {
  const PHASES = phases;
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (vis) setActive(Number((vis.target as HTMLElement).dataset.i));
    }, { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid lg:grid-cols-[1fr_1.05fr] gap-8 lg:gap-14">
      <div className="hidden lg:block">
        <div className="sticky top-24">
          <div className="rounded-[24px] bg-canvas border border-line h-[440px] overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                {PHASES[active].viz}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-4 flex gap-1.5" aria-hidden="true">
            {PHASES.map((p, i) => <div key={p.title} className="flex-1 h-1 rounded-full bg-line overflow-hidden"><motion.div className="h-full bg-brand-red" animate={{ width: i <= active ? '100%' : '0%' }} /></div>)}
          </div>
        </div>
      </div>
      <ol className="grid gap-6 lg:gap-0">
        {PHASES.map((p, i) => {
          const I = p.icon;
          const on = i === active;
          return (
            <li key={p.title} ref={(el) => { refs.current[i] = el; }} data-i={i} className="lg:min-h-[62vh] lg:flex lg:items-center">
              <div className={`w-full rounded-[22px] border p-6 md:p-7 transition-colors duration-300 ${on ? 'bg-surface border-ink/15 shadow-[0_18px_50px_-30px_rgba(18,22,20,0.35)]' : 'bg-surface/60 border-line'}`}>
                <div className="lg:hidden rounded-2xl bg-canvas border border-line h-[340px] overflow-hidden mb-5 relative"><WhenSeen>{p.viz}</WhenSeen></div>
                <div className="flex items-center gap-3">
                  <span className={`w-10 h-10 rounded-xl grid place-items-center transition-colors ${on ? 'bg-brand-red text-white' : 'bg-canvas text-ink'}`}><I size={19} aria-hidden="true" /></span>
                  <div>
                    <div className="text-[12px] font-medium text-muted">{step} {i + 1} · {p.time}{p.tag && <span className="ml-2 rounded-full bg-red-tint text-red-text px-2 py-0.5 text-[11px] font-semibold">{p.tag}</span>}</div>
                    <h3 className="text-[24px] leading-[28px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  </div>
                </div>
                <p className="mt-4 text-[16px] leading-[25px] text-ink/85">{p.lead}</p>
                <ul className="mt-4 grid gap-2.5">
                  {p.work.map((w) => <li key={w} className="flex gap-2.5 text-[15px] leading-[22px]"><Check size={17} className="text-success shrink-0 mt-[3px]" aria-hidden="true" />{w}</li>)}
                </ul>
                <div className="mt-5 rounded-xl bg-canvas px-4 py-3 text-[14px]"><span className="font-semibold">{outLabel}: </span>{p.out}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ───────── What we control: six levers, each with a live view ───────── */

function PriceLever() {
  const { ref, n } = useTicker(1500, 3);
  const rows: [string, number, number][] = [['Amazon UK', 6.99, 6.99], ['TikTok Shop', 6.99, 6.99], ['eBay', 5.49, 6.99]];
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-1.5 px-4 text-[12.5px]">
      {rows.map(([ch, bad, good], i) => {
        const fixed = i < 2 || n === 2;
        const v = fixed ? good : bad;
        return (
          <div key={ch} className={`flex items-center justify-between rounded-lg px-3 py-2 border transition-colors ${fixed ? 'bg-surface border-line' : 'bg-red-tint/60 border-brand-red/30'}`}>
            <span className="font-medium">{ch}</span>
            <span className="flex items-center gap-2">
              <motion.span key={v} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="tnum font-semibold">£{v.toFixed(2)}</motion.span>
              {fixed ? <Check size={14} className="text-success" aria-hidden="true" /> : <span className="text-[10.5px] font-semibold text-danger">under SRP</span>}
            </span>
          </div>
        );
      })}
      <div className="text-[11px] text-muted pl-1">SRP £6.99, checked daily</div>
    </div>
  );
}

function ListingLever() {
  const { ref, n } = useTicker(900, 6);
  const items = ['Title', 'Images', 'A+ content', 'Keywords'];
  const done = Math.min(n, 4);
  const score = 54 + done * 10;
  const C = 2 * Math.PI * 26;
  return (
    <div ref={ref} className="h-full flex items-center gap-5 px-5">
      <div className="relative w-[72px] h-[72px] shrink-0">
        <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r="26" fill="none" strokeWidth="6" className="stroke-sunken" />
          <motion.circle cx="32" cy="32" r="26" fill="none" strokeWidth="6" strokeLinecap="round" className={score > 80 ? 'stroke-success' : 'stroke-brand-red'}
            strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - score / 100) }} transition={{ duration: 0.6 }} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-[17px] font-semibold tnum">{score}</div>
      </div>
      <ul className="grid gap-1.5 text-[12.5px]">
        {items.map((t, i) => (
          <li key={t} className="flex items-center gap-2">
            <motion.span animate={{ scale: i < done ? 1 : 0.7, opacity: i < done ? 1 : 0.35 }} className={`w-4 h-4 rounded-full grid place-items-center ${i < done ? 'bg-success text-white' : 'bg-sunken'}`}>{i < done && <Check size={10} strokeWidth={3} />}</motion.span>
            <span className={i < done ? 'text-ink' : 'text-muted'}>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StockLever() {
  const { ref, n } = useTicker(1200, 4); // 0..2 cover drops, 3 inbound lands
  const cover = [6, 4.5, 3, 7][n];
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-3 px-5 text-[12.5px]">
      <div className="flex items-baseline justify-between"><span className="text-muted">Weeks of stock cover</span><motion.span key={cover} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[22px] font-semibold tnum">{cover}</motion.span></div>
      <div className="relative h-3 rounded-full bg-sunken">
        <motion.div className={`h-full rounded-full ${cover < 4 ? 'bg-warning' : 'bg-success'}`} animate={{ width: `${(cover / 8) * 100}%` }} transition={{ duration: 0.7 }} />
        <div className="absolute top-[-4px] bottom-[-4px] w-0.5 bg-ink/50" style={{ left: '50%' }} />
      </div>
      <div className="flex justify-between text-[11px] text-muted"><span>0</span><span className="-ml-6">reorder point</span><span>8 weeks</span></div>
      <AnimatePresence mode="wait">
        <motion.div key={n === 3 ? 'in' : n === 2 ? 'po' : 'ok'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className={`self-start rounded-full px-2.5 py-1 text-[11px] font-semibold ${n === 3 ? 'bg-sunken text-success' : n === 2 ? 'bg-warning/15 text-ink' : 'bg-sunken text-muted'}`}>
          {n === 3 ? '1,200 units received' : n === 2 ? 'Purchase order raised' : 'Selling 140 a week'}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function SellersLever() {
  const { ref, n } = useTicker(1000, 6);
  const sellers = ['Your seller', 'QuickDeals', 'Bargain Hub', 'ZX Trading', 'Global Supply'];
  const left = Math.max(1, 5 - n);
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-1 px-4 text-[12.5px]">
      {sellers.map((s, i) => (
        <motion.div key={s} animate={{ opacity: i < left ? 1 : 0.3, x: i < left ? 0 : 8 }}
          className={`flex items-center justify-between rounded-md px-3 py-1 ${i === 0 ? 'bg-surface border border-line' : ''}`}>
          <span className={`flex items-center gap-2 ${i >= left ? 'line-through text-muted' : ''}`}><span className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-success' : 'bg-brand-red'}`} />{s}</span>
          {i === 0 ? <span className="text-[10.5px] font-semibold text-success">authorised</span> : i >= left && <span className="text-[10.5px] font-semibold text-ink">removed</span>}
        </motion.div>
      ))}
    </div>
  );
}

function CompetitorLever() {
  const { ref, n } = useTicker(1600, 3);
  const base = [
    { name: 'Rival Oat Clusters', price: 5.99, rank: [1240, 1180, 1105] },
    { name: 'Value Oat Bites', price: 4.49, rank: [2900, 2650, 2410] },
    { name: 'Crunch Co. Bites', price: 6.49, rank: [3300, 3420, 3510] },
  ];
  return (
    <div ref={ref} className="h-full flex flex-col justify-center gap-1.5 px-4 text-[12.5px]">
      {base.map((c, i) => {
        const r = c.rank[n], prev = c.rank[Math.max(0, n - 1)];
        const up = r < prev;
        return (
          <div key={c.name} className={`grid grid-cols-[1fr_auto_auto] items-center gap-3 rounded-lg px-3 py-2 border ${i === 1 ? 'bg-red-tint/50 border-brand-red/25' : 'bg-surface border-line'}`}>
            <span className="font-medium truncate">{c.name}</span>
            <span className="tnum">£{c.price.toFixed(2)}</span>
            <motion.span key={r} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`tnum text-[11.5px] font-semibold ${n === 0 ? 'text-muted' : up ? 'text-danger' : 'text-success'}`}>
              #{r.toLocaleString('en-GB')} {n > 0 && (up ? '↑' : '↓')}
            </motion.span>
          </div>
        );
      })}
      <div className="text-[11px] text-muted pl-1">Highlighted: cheaper than you and climbing</div>
    </div>
  );
}

function AdsLever() {
  const { ref, n } = useTicker(1000, 5);
  const acos = [34, 30, 27, 24, 22][n];
  const angle = -90 + (acos / 50) * 180;
  return (
    <div ref={ref} className="h-full flex items-center justify-center gap-5 px-5">
      <div className="relative w-[120px] h-[66px]">
        <svg viewBox="0 0 120 66" className="w-full h-full" aria-hidden="true">
          <path d="M10 60 A50 50 0 0 1 110 60" fill="none" strokeWidth="10" className="stroke-sunken" strokeLinecap="round" />
          <path d="M10 60 A50 50 0 0 1 60 10" fill="none" strokeWidth="10" className="stroke-success/60" strokeLinecap="round" />
          <motion.line x1="60" y1="60" x2="60" y2="18" strokeWidth="3" strokeLinecap="round" className="stroke-ink" style={{ originX: '60px', originY: '60px' }} animate={{ rotate: angle }} transition={{ type: 'spring', stiffness: 80, damping: 14 }} />
          <circle cx="60" cy="60" r="4" className="fill-ink" />
        </svg>
      </div>
      <div className="text-[12.5px]">
        <div className="text-muted">ACoS</div>
        <motion.div key={acos} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={`text-[26px] leading-none font-semibold tnum ${acos <= 25 ? 'text-success' : 'text-ink'}`}>{acos}%</motion.div>
        <div className="text-muted mt-1">target 25%</div>
      </div>
    </div>
  );
}

const LEVERS = [
  { title: 'Pricing', body: 'Prices tracked against your SRP on every listing and every channel, checked daily.', viz: <PriceLever /> },
  { title: 'Listings', body: 'Titles, images, A+ content and keywords written for how UK shoppers search.', viz: <ListingLever /> },
  { title: 'Stock', body: 'Demand forecasts and inbound plans so you never lose rank to a stock out.', viz: <StockLever /> },
  { title: 'Sellers', body: 'Unauthorised sellers found and removed before they undercut your price.', viz: <SellersLever /> },
  { title: 'Competitors', body: 'Every lookalike and compatible product built on your demand, with its price, rank and growth.', viz: <CompetitorLever /> },
  { title: 'Ads', body: 'Sponsored Products and TikTok campaigns managed to a target ACoS you set.', viz: <AdsLever /> },
];

export function ControlLevers() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {LEVERS.map((l, i) => (
        <motion.article key={l.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: (i % 3) * 0.1, duration: 0.45 }}
          className="group rounded-[22px] bg-canvas border border-line p-2 flex flex-col hover:border-ink/20 transition-colors">
          <div className="h-[178px] rounded-[16px] bg-surface/70 border border-line/70 overflow-hidden">{l.viz}</div>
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
