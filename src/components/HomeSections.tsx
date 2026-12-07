import { Link } from '@/components/Link';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PRODUCTS, ROTATIONS, imgSrc, bySlug } from '@/lib/data';
import ProductCard from './ProductCard';
import { Reveal, Counter } from './Reveal';
import { useStore } from '@/lib/store';
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Marquee({ text, dark }: { text: string; dark?: boolean }) {
  return <div className={`overflow-hidden border-y py-4 ${dark ? 'border-graphite bg-asphalt text-chalk' : 'border-asphalt bg-chalk'}`}><div className="marquee flex w-max whitespace-nowrap">{Array.from({ length: 10 }).map((_, i) => <span key={i} className="display mx-6 text-5xl md:text-7xl">{text}<span className="mx-6 text-volt">✺</span></span>)}</div></div>;
}

const CATS = [
  { n: 'Sneakers', sub: 'Everyday pairs', img: 'u1587563871167', cls: 'md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto' },
  { n: 'Running', sub: 'Built for pace', img: 'u1606107557195', cls: 'md:col-span-4 aspect-[4/3]' },
  { n: 'Basketball', sub: 'Court ready', img: 'u1552346154', cls: 'md:col-span-3 aspect-[4/3] md:aspect-auto' },
  { n: 'Lifestyle', sub: 'Street, daily', img: 'u1514989940723', cls: 'md:col-span-3 aspect-[4/3]' },
  { n: 'Formal', sub: 'Classic lasts', img: 'p292999', cls: 'md:col-span-4 aspect-[4/3]' },
  { n: 'Boots', sub: 'Heavy duty', img: 'u1520639888713', cls: 'md:col-span-4 aspect-[4/3]' },
  { n: 'Sandals', sub: 'Open and easy', img: 'p13698234', cls: 'md:col-span-3 aspect-[4/3]' },
];
export function ShopByCategory() {
  return (
    <section className="mx-auto max-w-[1600px] px-4 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="mb-10 flex items-end justify-between" data-r><div><p className="label text-graphite">Section B</p><h2 className="display text-5xl md:text-8xl">Shop by<br />category</h2></div><Link href="/shop/" className="label hidden items-center gap-2 underline md:flex">All products <ArrowRight size={14} /></Link></div>
        <div className="grid gap-3 md:grid-cols-12 md:auto-rows-[260px]">
          {CATS.map((c, i) => (
            <Link key={c.n} href={`/shop/?category=${c.n}`} data-r className={`group relative block overflow-hidden bg-concrete ${c.cls}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc(c.img)} alt={c.n} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-asphalt/80 via-transparent to-transparent" />
              <span className="stat absolute left-3 top-3 bg-chalk px-2 text-sm">0{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-chalk"><div><p className="label text-volt">{c.sub}</p><p className="display text-4xl md:text-5xl">{c.n}</p></div><span className="grid h-10 w-10 place-items-center bg-volt text-asphalt transition-transform group-hover:rotate-45"><ArrowUpRight size={18} /></span></div>
            </Link>))}
        </div>
      </Reveal>
    </section>
  );
}

export function LatestDrop() {
  const items = PRODUCTS.filter((p) => p.drop || p.isNew).slice(0, 4);
  return (
    <section className="bg-asphalt py-20 text-chalk md:py-28">
      <Reveal className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4" data-r><div><p className="label text-volt">Section C — Just landed</p><h2 className="display text-5xl md:text-8xl">The latest<br />drop</h2></div><Link href="/drop/" className="btn btn-volt">Drop page <ArrowUpRight size={16} /></Link></div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 [&_article]:text-chalk [&_.text-graphite]:text-concrete">{items.map((p) => <div key={p.slug} data-r><ProductCard p={p} tag="New drop" /></div>)}</div>
      </Reveal>
    </section>
  );
}

export function Rotation() {
  const root = useRef<HTMLElement>(null); const track = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current!; const dist = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      gsap.to('.rot-bar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), scrub: true } });
      return () => { tween.kill(); };
    });
  }, { scope: root });
  return (
    <section ref={root} className="relative overflow-hidden bg-chalk lg:h-screen">
      <div className="flex items-end justify-between px-4 pt-16 md:px-8 lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:pt-8"><div><p className="label text-graphite">Section D — By use</p><h2 className="display text-5xl md:text-7xl">The rotation</h2></div><p className="label hidden lg:block">Scroll →</p></div>
      <div className="rot-bar absolute left-0 top-0 z-20 hidden h-1.5 w-full origin-left scale-x-0 bg-volt lg:block" />
      <div ref={track} className="noscroll flex items-center gap-4 overflow-x-auto px-4 pb-16 pt-8 md:px-8 lg:h-full lg:w-max lg:overflow-visible lg:gap-6 lg:pb-0 lg:pt-28">
        {ROTATIONS.map((r, i) => {
          const items = PRODUCTS.filter((p) => p.rotation === r && p.category !== 'Accessories').slice(0, 4);
          return (
            <div key={r} className="flex shrink-0 items-center gap-4 lg:gap-6">
              <div className="flex w-[78vw] shrink-0 flex-col justify-end bg-asphalt p-6 text-chalk sm:w-[60vw] lg:h-[60vh] lg:w-[26vw]"><span className="stat text-8xl text-volt">0{i + 1}</span><h3 className="display mt-4 text-3xl sm:text-4xl md:text-5xl">{r}</h3><p className="mt-3 text-concrete">{['The pairs you reach for first.', 'Tools for pace, grip and court time.', 'Silhouettes that earned their place.'][i]}</p><Link href="/shop/" className="label mt-6 flex items-center gap-2 text-volt">Shop all <ArrowRight size={14} /></Link></div>
              {items.map((p) => <div key={p.slug} className="w-[62vw] shrink-0 sm:w-[40vw] lg:w-[19vw]"><ProductCard p={p} /></div>)}
            </div>);
        })}
        <div className="w-[10vw] shrink-0" />
      </div>
    </section>
  );
}

export function Culture() {
  return (
    <section className="relative bg-concrete py-20 md:py-28">
      <Reveal className="mx-auto grid max-w-[1600px] gap-10 px-4 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5" data-r><p className="label text-graphite">Section E — Editorial</p><h2 className="display mt-2 text-5xl md:text-8xl">The<br />culture</h2><p className="mt-6 max-w-md text-lg">Sneaker collecting began with a simple rubber sole and turned into a shared language. We follow the designs, the materials and the people who keep it moving.</p>
          <Link href="/stories/" className="btn btn-dark mt-8">Read stories <ArrowUpRight size={16} /></Link></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {[['01', 'From canvas to court', 'How the rubber-soled canvas shoe became basketball’s first uniform.', 'u1556048219', 'sm:translate-y-10'], ['02', 'Anatomy of a runner', 'Foam, knit and rubber. What each layer is doing under your foot.', 'u1606107557195', ''], ['03', 'The collector’s eye', 'Condition, colorway, box. How people decide what a pair is worth.', 'u1549298916', 'sm:translate-y-10']].slice(0, 2).map(([n, t, d, im, c]) => (
            <Link key={n} href="/stories/" data-r className={`group block bg-chalk ${c}`}>
              <div className="aspect-[4/3] overflow-hidden">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgSrc(im)} alt={t} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <div className="p-5"><span className="stat text-volt [-webkit-text-stroke:1px_#202322]">{n}</span><h3 className="display mt-1 text-2xl">{t}</h3><p className="mt-2 text-graphite">{d}</p></div>
            </Link>))}
        </div>
        <div className="grid grid-cols-2 gap-8 border-t border-asphalt pt-8 lg:col-span-12 md:grid-cols-4" data-r>
          <Counter to={1917} label="Year the All Star arrived" /><Counter to={PRODUCTS.length} label="Products in the store" /><Counter to={8} label="Categories" /><Counter to={30} suffix="d" label="Return window" />
        </div>
      </Reveal>
    </section>
  );
}

export function Essentials() {
  const items = PRODUCTS.filter((p) => p.category === 'Accessories');
  return (
    <section className="mx-auto max-w-[1600px] px-4 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="mb-10 flex items-end justify-between" data-r><div><p className="label text-graphite">Section F — Care and carry</p><h2 className="display text-5xl md:text-8xl">Footwear<br />essentials</h2></div><Link href="/shop/?category=Accessories" className="label hidden underline md:block">All accessories</Link></div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-5">{items.map((p) => <div key={p.slug} data-r><ProductCard p={p} /></div>)}</div>
      </Reveal>
    </section>
  );
}

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const recent = useStore((s) => s.recent); const h = useStore((s) => s.hydrated);
  const items = recent.filter((s) => s !== exclude).map((s) => bySlug(s)).filter(Boolean).slice(0, 5);
  if (!h || !items.length) return null;
  return (
    <section className="mx-auto max-w-[1600px] px-4 py-16 md:px-8">
      <h2 className="display text-4xl md:text-6xl">Recently viewed</h2>
      <div className="noscroll mt-8 flex gap-3 overflow-x-auto pb-2">{items.map((p) => <div key={p!.slug} className="w-[46vw] shrink-0 md:w-[19%]"><ProductCard p={p!} /></div>)}</div>
    </section>
  );
}
