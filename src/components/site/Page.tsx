import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { useLenis, useInReveal, Rise, EASE } from '../home/Smooth';
import { NavBar } from '../NavBar';
import { Footer } from '../Footer';
import { CTA, contactHref } from '../CTA';

/* Building blocks for every public page.
   Light canvas, white panels, Geist, one red action per view, petrol for the quiet dark band.
   Spacing: sections 72px top and bottom on desktop, 48px on phones. Heroes size to content. */

/* Photography: Unsplash (free licence), served from their CDN at the size we need. */
export const PHOTO = {
  rack: '1627309366653-2dedc084cdf1',
  floor: '1586528116022-aeda1613c63d',
  van: '1755599604342-186a96a57570',
  amazon: '1739249276548-d0f37f4c6b4a',
  shelves: '1627915589334-14a3c3e3a741',
  aisle: '1553413077-190dd305871c',
  parcel: '1786026632781-5d580ee117c6',
  carry: '1770013413878-2530e2c3d82b',
  boxes: '1782405183431-893f08e24b1a',
  analytics: '1551288049-bebda4e38f71',
  phone: '1768987439370-bd60d3d0b28b',
  team: '1542744173-8e7e53415bb0',
  port: '1784914184564-8ff5a6c546ef',
  loading: '1648747067192-790595bc6d5e',
  forklift: '1740914994657-f1cdffdc418e',
  ops: '1664382953403-fc1ac77073a0',
  inspect: '1700727448575-6f1680cd7d75',
  testbuy: '1607687441627-27b17d7e44e4',
  stacked: '1684695749267-233af13276d0',
  card: '1596843720750-7de9329da5d7',
} as const;
export type PhotoKey = keyof typeof PHOTO;
export const photo = (k: PhotoKey, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${PHOTO[k]}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=70`;

export function Photo({ k, alt, className = '', w = 1200, h, eager = false }: { k: PhotoKey; alt: string; className?: string; w?: number; h?: number; eager?: boolean }) {
  return (
    <img
      src={photo(k, w, h)}
      srcSet={`${photo(k, Math.round(w / 2), h ? Math.round(h / 2) : undefined)} ${Math.round(w / 2)}w, ${photo(k, w, h)} ${w}w`}
      sizes="(max-width: 768px) 100vw, 50vw"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export const WRAP = 'max-w-[1248px] mx-auto px-4 md:px-6';
export const H2 = 'font-semibold tracking-[-0.03em] text-balance text-[28px] leading-[32px] md:text-[38px] md:leading-[42px]';

export function SitePage({ children }: { children: ReactNode }) {
  useLenis(); // smooth scrolling on every public page
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }), 80);
    return () => window.clearTimeout(t);
  }, [hash]);
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <NavBar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

/** Small label above a heading: sentence case with the red dot. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-[14px] font-medium ${dark ? 'text-white/80' : 'text-muted'}`}>
      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-brand-red" />
      {children}
    </span>
  );
}

export function PageHero({ eyebrow, title, lead, ctas, image, imageAlt = '', aside, meta, crumb, full = false }: {
  eyebrow: string;
  /** Kept for older pages; not shown. */
  tag?: string;
  title: ReactNode;
  lead: ReactNode;
  ctas?: ReactNode;
  image?: PhotoKey;
  imageAlt?: string;
  /** A proof card that sits over the photo (a dashboard panel, a case, a number). */
  aside?: ReactNode;
  meta?: { k: string; v: string }[];
  crumb?: { label: string; to: string };
  /** Full width photo behind the copy, like the home page hero. */
  full?: boolean;
}) {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 700], [0, 110]);
  const copyY = useTransform(scrollY, [0, 500], [0, -40]);
  const photoY = useTransform(scrollY, [0, 700], [0, 50]);
  if (full && image) return (
    <section className="px-2 md:px-3 pt-2">
      <div className="relative rounded-[28px] overflow-hidden min-h-[600px] md:min-h-[640px] flex items-center">
        <motion.img style={{ y: imgY }} src={photo(image, 2200, 1300)} alt="" aria-hidden="true"
          className="absolute -inset-y-16 inset-x-0 w-full h-[calc(100%+8rem)] object-cover object-[72%_50%]"
          initial={{ scale: 1.12 }} animate={{ scale: 1.03 }} transition={{ duration: 12, ease: 'easeOut' }} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/92 to-canvas/25 md:via-canvas/80 md:to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas/70 to-transparent" />
        <div className={`${WRAP} relative w-full py-12 md:py-16 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center`}>
          <motion.div style={{ y: copyY }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="flex flex-col gap-6 min-w-0 max-w-[640px]">
            {crumb && (
              <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
                <Link to={crumb.to} className="hover:text-ink">{crumb.label}</Link> <span aria-hidden="true">/</span> <span className="text-ink">{eyebrow}</span>
              </nav>
            )}
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="font-semibold tracking-[-0.045em] text-balance text-[40px] leading-[44px] md:text-[64px] md:leading-[64px]">{title}</h1>
            <p className="text-[17px] md:text-[19px] leading-[28px] md:leading-[30px] text-ink/75 max-w-[560px] text-pretty">{lead}</p>
            {ctas && <div className="flex flex-wrap gap-3">{ctas}</div>}
          </motion.div>
          {aside && (
            <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
              className="lg:justify-self-end w-full max-w-[460px]">
              <div className="bg-surface/95 backdrop-blur rounded-2xl border border-line shadow-[0_30px_70px_-28px_rgba(18,22,20,0.45)]">{aside}</div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
  return (
    <section className={`${WRAP} pt-8 md:pt-12 pb-12 md:pb-16`}>
      {crumb && (
        <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-muted">
          <Link to={crumb.to} className="hover:text-ink">{crumb.label}</Link> <span aria-hidden="true">/</span> <span className="text-ink">{eyebrow}</span>
        </nav>
      )}
      <div className="grid lg:grid-cols-[1.02fr_1fr] gap-10 lg:gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="flex flex-col gap-6 min-w-0">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-semibold tracking-[-0.04em] text-balance text-[38px] leading-[42px] md:text-[54px] md:leading-[56px]">{title}</h1>
          <p className="text-[17px] md:text-[18px] leading-[28px] text-muted max-w-[540px] text-pretty">{lead}</p>
          {ctas && <div className="flex flex-wrap gap-3">{ctas}</div>}
          {meta && (
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line rounded-xl overflow-hidden border border-line mt-1">
              {meta.map((m) => (
                <div key={m.k} className="bg-surface px-4 py-3">
                  <dt className="text-[12px] text-muted">{m.k}</dt>
                  <dd className="text-[14px] font-semibold mt-0.5">{m.v}</dd>
                </div>
              ))}
            </dl>
          )}
        </motion.div>
        {(image || aside) && (
          <div className="relative min-w-0">
            {image ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE }} className="rounded-[24px] overflow-hidden aspect-[5/4] bg-sunken">
                <motion.div style={{ y: photoY }} className="h-[112%] -mt-[6%]"><Photo k={image} alt={imageAlt} w={1100} h={980} eager /></motion.div>
              </motion.div>
            ) : null}
            {aside && (
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
                className={image ? 'relative -mt-24 mx-4 sm:mx-0 sm:absolute sm:mt-0 sm:-left-8 sm:bottom-6 sm:w-[min(400px,85%)]' : ''}>
                <div className="bg-surface rounded-2xl border border-line shadow-[0_24px_60px_-24px_rgba(18,22,20,0.35)]">{aside}</div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

type Tone = 'white' | 'off' | 'dark' | 'petrol' | 'ink' | 'canvas' | 'panel';
const norm = (t: Tone): 'panel' | 'canvas' | 'petrol' | 'ink' =>
  t === 'white' || t === 'panel' ? 'panel' : t === 'off' || t === 'canvas' ? 'canvas' : t === 'dark' || t === 'petrol' ? 'petrol' : 'ink';
const ToneCtx = createContext<'panel' | 'canvas' | 'petrol' | 'ink'>('canvas');
const useTone = () => useContext(ToneCtx);
const isDark = (t: string) => t === 'petrol' || t === 'ink';

export function SectionHead({ eyebrow, title, lead, dark = false }: { eyebrow?: string; title?: ReactNode; lead?: ReactNode; dark?: boolean }) {
  if (!eyebrow && !title && !lead) return null;
  return (
    <div className="mb-8 md:mb-10 grid md:grid-cols-[1.25fr_1fr] gap-4 md:gap-12 md:items-end">
      <div className="flex flex-col gap-3">
        {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
        {title && <h2 className={H2}>{title}</h2>}
      </div>
      {lead && <p className={`text-[16px] leading-[25px] max-w-[460px] md:justify-self-end text-pretty ${dark ? 'text-white/75' : 'text-muted'}`}>{lead}</p>}
    </div>
  );
}

export function Section({ tone = 'canvas', eyebrow, title, lead, children, id }: {
  tone?: Tone; eyebrow?: string; title?: ReactNode; lead?: ReactNode; children?: ReactNode; id?: string;
}) {
  const t = norm(tone);
  const dark = isDark(t);
  const bg = t === 'panel' ? 'bg-surface' : t === 'petrol' ? 'bg-petrol text-white' : t === 'ink' ? 'bg-ink text-white' : '';
  const inside = useInReveal();
  const head = <SectionHead eyebrow={eyebrow} title={title} lead={lead} dark={dark} />;
  const inner = (
    <div className={`${WRAP} py-12 md:py-[72px]`}>
      {inside ? head : (
        <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: EASE }}>{head}</motion.div>
      )}
      <ToneCtx.Provider value={t}>
        {inside ? children : (
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.85, delay: 0.08, ease: EASE }}>{children}</motion.div>
        )}
      </ToneCtx.Provider>
    </div>
  );
  if (t === 'canvas') return <section id={id} className="scroll-mt-20">{inner}</section>;
  return (
    <section id={id} className="px-2 md:px-3 my-3 scroll-mt-20">
      <div className={`rounded-[24px] ${bg}`}>{inner}</div>
    </section>
  );
}

export interface CardItem { title: string; body: string; tag?: string; href?: string; points?: string[]; image?: PhotoKey; imageAlt?: string }

export function CardGrid({ items, cols = 3 }: { items: CardItem[]; cols?: 2 | 3 | 4; dark?: boolean }) {
  const t = useTone();
  const dark = isDark(t);
  const grid = cols === 2 ? 'md:grid-cols-2' : cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
  const card = dark ? 'bg-white/[0.07]' : t === 'panel' ? 'bg-canvas' : 'bg-surface border border-line';
  return (
    <div className={`grid ${grid} gap-3 md:gap-4`}>
      {items.map((it, idx) => {
        const body = (
          <>
            {it.image && (
              <div className="-mx-6 -mt-6 mb-5 aspect-[16/10] overflow-hidden rounded-t-2xl bg-sunken">
                <div className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"><Photo k={it.image} alt={it.imageAlt ?? ''} w={720} h={450} /></div>
              </div>
            )}
            {it.tag && <span className={`self-start text-[12px] font-medium rounded-md px-2 py-0.5 mb-4 ${dark ? 'bg-white/10 text-white/85' : 'bg-red-tint text-red-text'}`}>{it.tag}</span>}
            <h3 className="text-[19px] leading-[25px] font-semibold tracking-[-0.015em]">{it.title}</h3>
            <p className={`mt-2 text-[15px] leading-[23px] ${dark ? 'text-white/75' : 'text-muted'}`}>{it.body}</p>
            {it.points && (
              <ul className="mt-4 grid gap-2">
                {it.points.map((p) => (
                  <li key={p} className={`flex gap-2.5 text-[14px] leading-[20px] ${dark ? 'text-white/85' : 'text-ink'}`}>
                    <Check size={16} className="text-brand-red shrink-0 mt-0.5" aria-hidden="true" />{p}
                  </li>
                ))}
              </ul>
            )}
            {it.href && (
              <span className={`mt-auto pt-5 inline-flex items-center gap-1.5 text-[14px] font-medium ${dark ? 'text-white' : 'text-red-text'}`}>
                Read more <span className="sr-only">about {it.title}</span><ArrowUpRight size={15} aria-hidden="true" />
              </span>
            )}
          </>
        );
        const cls = `group h-full flex flex-col rounded-2xl p-6 overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-26px_rgba(18,22,20,0.4)] ${card} ${it.href ? 'hover:border-ink/30' : ''}`;
        return (
          <Rise key={it.title} i={idx} className="h-full">
            {it.href ? <Link to={it.href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}
          </Rise>
        );
      })}
    </div>
  );
}

/** A real sequence: numbered rows with a time tag. */
export function Steps({ steps }: { steps: { title: string; body: string; time?: string }[]; dark?: boolean }) {
  const t = useTone();
  const dark = isDark(t);
  const row = dark ? 'bg-white/[0.07]' : t === 'panel' ? 'bg-canvas' : 'bg-surface border border-line';
  return (
    <ol className="grid gap-2">
      {steps.map((s, i) => (
        <motion.li key={s.title} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }} className={`grid grid-cols-[36px_1fr] md:grid-cols-[48px_220px_1fr_auto] gap-x-4 gap-y-1 items-start md:items-center rounded-xl px-4 md:px-5 py-4 ${row}`}>
          <span className={`w-8 h-8 rounded-full grid place-items-center text-[13px] font-semibold tnum ${i === 0 ? 'bg-brand-red text-white' : dark ? 'bg-white/15 text-white' : 'bg-sunken text-ink'}`}>{i + 1}</span>
          <h3 className="text-[16px] font-semibold leading-[22px] self-center">{s.title}</h3>
          <p className={`col-start-2 md:col-start-auto text-[15px] leading-[22px] ${dark ? 'text-white/75' : 'text-muted'}`}>{s.body}</p>
          {s.time && <span className={`col-start-2 md:col-start-auto justify-self-start md:justify-self-end text-[13px] font-medium whitespace-nowrap ${dark ? 'text-white/70' : 'text-red-text'}`}>{s.time}</span>}
        </motion.li>
      ))}
    </ol>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const t = useTone();
  return (
    <div className="grid md:grid-cols-2 gap-x-10 border-t border-line">
      {items.map((it, i) => {
        const o = open === i;
        return (
          <div key={it.q} className="border-b border-line">
            <button type="button" onClick={() => setOpen(o ? null : i)} aria-expanded={o} className="w-full flex items-start justify-between gap-6 py-5 text-left">
              <span className="text-[16px] font-semibold leading-[22px]">{it.q}</span>
              <span className={`w-7 h-7 rounded-full grid place-items-center shrink-0 transition-transform duration-300 ${o ? 'rotate-180' : ''} ${o ? 'bg-ink text-white' : t === 'panel' ? 'bg-canvas' : 'bg-surface border border-line'}`}>{o ? <Minus size={14} /> : <Plus size={14} />}</span>
            </button>
            <AnimatePresence initial={false}>
              {o && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                  <p className="-mt-1 pb-5 pr-10 text-[15px] leading-[23px] text-muted">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function Compare({ columns, rows, highlight = 0 }: { columns: string[]; rows: { label: string; cells: (boolean | string)[] }[]; highlight?: number }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full min-w-[680px] text-[14px] border-collapse">
        <thead>
          <tr className="bg-canvas">
            <th className="text-left font-medium text-muted px-5 py-3.5 w-[30%]"><span className="sr-only">Feature</span></th>
            {columns.map((c, i) => <th key={c} className={`text-left px-5 py-3.5 font-semibold ${i === highlight ? 'text-ink' : 'text-ink/80'}`}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-line align-top">
              <th scope="row" className="text-left font-medium px-5 py-3.5">{r.label}</th>
              {r.cells.map((c, i) => (
                <td key={i} className="px-5 py-3.5 text-muted">
                  {c === true ? <Check size={17} className="text-success" aria-label="Yes" /> : c === false ? <Minus size={17} className="text-control" aria-label="No" /> : c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Photo and text side by side. */
export function Split({ image, imageAlt, eyebrow, title, body, points, reverse = false, children }: {
  image: PhotoKey; imageAlt: string; eyebrow?: string; title: ReactNode; body?: ReactNode; points?: string[]; reverse?: boolean; children?: ReactNode;
}) {
  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      <div className={`rounded-[20px] overflow-hidden aspect-[4/3] bg-sunken ${reverse ? 'lg:order-2' : ''}`}>
        <motion.div className="h-full" initial={{ scale: 1.1 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.4, ease: EASE }}><Photo k={image} alt={imageAlt} w={1000} h={750} /></motion.div>
      </div>
      <div className="flex flex-col gap-4 min-w-0">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className={H2}>{title}</h2>
        {body && <div className="text-[16px] leading-[25px] text-muted max-w-[520px] grid gap-3">{body}</div>}
        {points && (
          <ul className="grid gap-2.5 mt-1">
            {points.map((p) => <li key={p} className="flex gap-2.5 text-[15px] leading-[22px]"><Check size={17} className="text-brand-red shrink-0 mt-0.5" aria-hidden="true" />{p}</li>)}
          </ul>
        )}
        {children}
      </div>
    </div>
  );
}

/** A row of plain figures with their source or meaning. */
export function Figures({ items }: { items: { value: string; label: string; note?: string }[] }) {
  const t = useTone();
  const dark = isDark(t);
  return (
    <dl className={`grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden ${dark ? 'bg-white/15' : 'bg-line border border-line'}`}>
      {items.map((f, i) => (
        <motion.div key={f.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }} className={`p-5 md:p-6 ${dark ? 'bg-petrol' : 'bg-surface'}`}>
          <dd className="text-[30px] md:text-[36px] leading-none font-semibold tracking-[-0.03em] tnum">{f.value}</dd>
          <dt className="mt-3 text-[14px] font-medium">{f.label}</dt>
          {f.note && <p className={`mt-1 text-[12px] ${dark ? 'text-white/65' : 'text-muted'}`}>{f.note}</p>}
        </motion.div>
      ))}
    </dl>
  );
}

export function CTABand({ title, body, topic, label = 'Book a strategy call', secondary }: {
  title: ReactNode; body: string; topic: string; label?: string; secondary?: { to: string; label: string };
}) {
  return (
    <section className="px-2 md:px-3 my-3">
      <div className="rounded-[24px] bg-ink text-white">
        <div className={`${WRAP} py-12 md:py-16 grid md:grid-cols-[1.4fr_1fr] gap-8 md:items-end`}>
          <div>
            <h2 className="font-semibold tracking-[-0.035em] text-balance text-[30px] leading-[34px] md:text-[44px] md:leading-[48px]">{title}</h2>
            <p className="mt-4 text-[16px] md:text-[17px] leading-[26px] text-white/75 max-w-[560px]">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <CTA to={contactHref(topic)} label={label} tone="red" id={`band-${topic}`} />
            {secondary && <CTA to={secondary.to} label={secondary.label} tone="outline-light" id={`band-${topic}-2`} />}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Related({ links }: { links: { to: string; label: string; body: string }[] }) {
  return (
    <section className={`${WRAP} py-12 md:py-16`}>
      <h2 className="text-[20px] font-semibold tracking-[-0.02em] mb-5">Related</h2>
      <div className="grid md:grid-cols-3 gap-3">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="group rounded-2xl bg-surface border border-line p-5 flex items-start justify-between gap-4 hover:border-ink/30">
            <span>
              <span className="block text-[16px] font-semibold">{l.label}</span>
              <span className="block text-[14px] text-muted mt-1">{l.body}</span>
            </span>
            <ArrowUpRight size={18} className="text-muted group-hover:text-red-text shrink-0" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-6 text-[13px] leading-[20px] text-muted max-w-3xl">{children}</p>;
}
