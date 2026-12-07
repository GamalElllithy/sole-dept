import { Link } from '@/components/Link';
import { lazy, Suspense } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PRODUCTS, bySlug, price, imgSrc, Product } from '@/lib/data';
import { useStore } from '@/lib/store';
import ProductCard from './ProductCard';
import { Photo } from './Photo';
import { SizeTable } from './ProductClient';
import { Reveal } from './Reveal';
const ShoeSceneLazy = lazy(() => import('./ShoeScene'));
const ShoeScene = (props: any) => <Suspense fallback={<div className="grid h-full place-items-center label">Loading 3D…</div>}><ShoeSceneLazy {...props} /></Suspense>;

const Head = ({ k, t, d }: { k: string; t: string; d?: string }) => <div className="border-b border-asphalt/15 py-10 md:py-14"><p className="label text-graphite">{k}</p><h1 className={`display mt-2 md:text-[9rem] ${t.length > 9 ? 'text-4xl sm:text-6xl' : 'text-6xl'}`}>{t}</h1>{d && <p className="mt-4 max-w-xl text-lg text-graphite">{d}</p>}</div>;

export function DropPage() {
  const [now, setNow] = useState<number | null>(null);
  const target = useMemo(() => { const base = new Date('2026-12-12T18:00:00+02:00').getTime(); const n = Date.now(); let t = base; while (t < n) t += 14 * 864e5; return t; }, []);
  useEffect(() => { setNow(Date.now()); const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  const d = Math.max(0, (target - (now ?? target)) / 1000); const parts: [number, string][] = [[Math.floor(d / 86400), 'Days'], [Math.floor(d / 3600) % 24, 'Hours'], [Math.floor(d / 60) % 60, 'Min'], [Math.floor(d) % 60, 'Sec']];
  const items = PRODUCTS.filter((p) => p.drop);
  const [remind, setRemind] = useState(false);
  return (<>
    <section className="relative overflow-hidden bg-asphalt text-chalk">
      <div className="mx-auto grid min-h-[80dvh] max-w-[1600px] items-center gap-6 px-4 py-14 md:px-8 lg:grid-cols-2">
        <div><p className="label text-volt">Collection preview · Drop 04</p><h1 className="display mt-3 text-[clamp(3.5rem,10vw,10rem)]">Lumen<br /><span className="text-volt">01</span></h1><p className="mt-4 max-w-md text-concrete">A foam-soled everyday runner in three colorways. Engineered mesh upper, 290 g, and a sole that holds shape mile after mile.</p>
          <div className="mt-8 grid max-w-md grid-cols-4 gap-2" aria-label="Launch countdown">{parts.map(([n, l]) => <div key={l} className="border border-graphite p-3 text-center"><span className="stat block text-5xl text-volt">{now === null ? '--' : String(n).padStart(2, '0')}</span><span className="label text-concrete">{l}</span></div>)}</div>
          <div className="mt-6 flex flex-wrap gap-3"><button onClick={() => setRemind(true)} className="btn btn-volt">{remind ? <><Check size={16} />Reminder set</> : 'Remind me'}</button><Link href="/product/lumen-01/" className="btn border border-chalk hover:bg-chalk hover:text-asphalt">View product</Link></div></div>
        <div className="relative h-[55dvh] lg:h-[75dvh]"><ShoeScene variant="midnight" pointer shadow={false} /></div>
      </div>
    </section>
    <section className="mx-auto max-w-[1600px] px-4 py-20 md:px-8"><p className="label text-graphite">Product showcase</p><h2 className="display text-5xl md:text-8xl">In the drop</h2>
      <Reveal className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4">{items.map((p) => <div key={p.slug} data-r><ProductCard p={p} tag="Drop 04" /></div>)}</Reveal></section>
    <section className="bg-concrete py-20"><div className="mx-auto max-w-[1600px] px-4 md:px-8"><p className="label text-graphite">Release information</p><h2 className="display text-5xl md:text-7xl">The details</h2>
      <div className="mt-10 grid gap-px bg-asphalt md:grid-cols-4">{[['Release', 'Friday 18:00 Cairo'], ['Access', 'Online, all sizes'], ['Limit', '2 pairs per order'], ['Shipping', 'Free over $150']].map(([k, v]) => <div key={k} className="bg-concrete p-6"><p className="label text-graphite">{k}</p><p className="display mt-2 text-2xl">{v}</p></div>)}</div></div></section>
  </>);
}

const STORIES = [
  { k: '01', t: 'From canvas to court', im: 'u1556048219', tag: 'History', body: ['Rubber-soled canvas shoes began as simple summer footwear in the late 1800s. Light, cheap and quiet, they were called plimsolls in some places and sneakers in others, because you could not hear them coming.', 'In 1917 a high-top canvas shoe was marketed to basketball players. The Chuck Taylor name came later. For decades it was the standard court shoe, and then the standard street shoe.'] },
  { k: '02', t: 'Anatomy of a runner', im: 'u1606107557195', tag: 'Materials', body: ['A running shoe is three decisions stacked. The upper holds the foot, the midsole gives back energy, the outsole meets the ground.', 'Knit and engineered mesh uppers replaced stitched panels because they breathe and stretch where the foot moves. Foam midsoles replaced plain rubber because they weigh a fraction as much and rebound.'] },
  { k: '03', t: 'The collector’s eye', im: 'u1549298916', tag: 'Collecting', body: ['Collectors read a pair in seconds. Condition of the toe box, the colorway, whether the box survived. Rarity matters less than story.', 'The best collections are a point of view. One person chases court classics, another only buys colors that no longer exist. Both are right.'] },
  { k: '04', t: 'Shapes that lasted', im: 'u1514989940723', tag: 'Design', body: ['Visible cushioning arrived in the late 1980s and made the inside of a shoe part of its look. Since then every decade has argued with it: chunkier, flatter, chunkier again.', 'Good design survives the argument. A clean profile, honest materials and a sole that makes sense.'] },
];
const MAT = [['Knit', 'Light, stretchy and breathable. Fits like a sock.'], ['Leather', 'Durable and structured. Softens and ages with wear.'], ['Suede', 'Soft texture and depth of color. Needs a brush, not water.'], ['Foam', 'The cushioning layer. Lighter than rubber and springy.'], ['Rubber', 'The grip layer. Compound and tread decide the feel.']];
export function StoriesPage() {
  return (<div className="bg-chalk">
    <div className="mx-auto max-w-[1600px] px-4 md:px-8"><Head k="The Culture" t="Stories" d="Sneaker history, materials and the people who collect. Short reads, big photos." /></div>
    {STORIES.map((s, i) => (
      <section key={s.k} className={i % 2 ? 'bg-asphalt text-chalk' : 'bg-chalk'}>
        <Reveal className={`mx-auto grid max-w-[1600px] items-center gap-8 px-4 py-16 md:px-8 lg:grid-cols-12 ${i % 2 ? '' : ''}`}>
          <div data-r className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}><div className="aspect-[5/4] overflow-hidden bg-concrete">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgSrc(s.im)} alt={s.t} loading="lazy" className="h-full w-full object-cover" /></div></div>
          <div data-r className="lg:col-span-6 lg:px-10"><p className="label text-volt [-webkit-text-stroke:0] ">{s.tag}</p><span className="stat block text-8xl text-volt [text-shadow:0_0_0_#202322] md:text-9xl" style={{ WebkitTextStroke: i % 2 ? '0' : '1.5px #202322' }}>{s.k}</span><h2 className="display text-4xl md:text-6xl">{s.t}</h2>{s.body.map((b) => <p key={b} className="mt-4 max-w-xl text-lg opacity-80">{b}</p>)}</div>
        </Reveal></section>))}
    <section className="mx-auto max-w-[1600px] px-4 py-20 md:px-8"><h2 className="display text-5xl md:text-8xl">Material index</h2><div className="mt-10 grid gap-px bg-asphalt md:grid-cols-5">{MAT.map(([k, v]) => <Link key={k} href={`/shop/?category=&usage=`} className="group bg-chalk p-6 hover:bg-volt"><p className="display text-3xl">{k}</p><p className="mt-3 text-graphite group-hover:text-asphalt">{v}</p></Link>)}</div></section>
  </div>);
}

const Q = [
  { k: 'use', q: 'What will you use them for?', o: [['Everyday', 'Lifestyle'], ['Running', 'Running'], ['Training', 'Training'], ['Court', 'Performance'], ['Work', 'Formal']] },
  { k: 'style', q: 'Which design speaks to you?', o: [['Clean and minimal', 'min'], ['Bold and colorful', 'bold'], ['Classic and structured', 'classic']] },
  { k: 'budget', q: 'What is your budget?', o: [['Under $100', '100'], ['Up to $150', '150'], ['Up to $200', '200'], ['No limit', '999']] },
] as const;
export function FindPage() {
  const [step, setStep] = useState(0); const [a, setA] = useState<Record<string, string>>({});
  const res = useMemo(() => {
    if (step < 3) return [];
    const bold = (p: Product) => p.colors.some((c) => ['Volt', 'Signal Red', 'Orange', 'Cobalt', 'Blush', 'Midnight'].includes(c.name));
    const useMap: Record<string, (p: Product) => boolean> = { Lifestyle: (p) => ['Lifestyle', 'Sneakers'].includes(p.category), Running: (p) => p.category === 'Running', Training: (p) => p.usage === 'Training' || p.category === 'Running', Performance: (p) => p.category === 'Basketball', Formal: (p) => p.category === 'Formal' };
    return PRODUCTS.filter((p) => p.category !== 'Accessories' && p.price <= +a.budget && useMap[a.use](p)).map((p) => ({ p, s: (a.style === 'bold' ? +bold(p) : a.style === 'min' ? +!bold(p) : +['Leather', 'Suede'].includes(p.material)) * 2 + (p.best ? 1 : 0) })).sort((x, y) => y.s - x.s).slice(0, 4).map((x) => x.p);
  }, [step, a]);
  return (<div className="mx-auto max-w-[1600px] px-4 pb-24 md:px-8"><Head k="Feature 01" t="Find your pair" d="Three questions. A short list that fits." />
    <div className="mt-8 flex gap-2">{[0, 1, 2].map((i) => <span key={i} className={`h-1.5 flex-1 ${i <= step ? 'bg-asphalt' : 'bg-concrete'}`} />)}</div>
    {step < 3 ? <div className="mt-10"><p className="label text-graphite">Question {step + 1} of 3</p><h2 className="display mt-2 text-4xl md:text-7xl">{Q[step].q}</h2><div className="mt-8 grid gap-3 md:grid-cols-3">{Q[step].o.map(([l, v]) => <button key={l} onClick={() => { setA({ ...a, [Q[step].k]: v }); setStep(step + 1); }} className="display flex items-center justify-between border-2 border-asphalt p-6 text-left text-2xl hover:bg-volt md:text-3xl">{l}<ArrowRight /></button>)}</div>{step > 0 && <button onClick={() => setStep(step - 1)} className="label mt-6 underline">Back</button>}</div> :
      <div className="mt-10"><h2 className="display text-4xl md:text-7xl">Your short list</h2>{res.length === 0 ? <p className="mt-4 text-lg">Nothing fits that budget in this category. Raise it a little.</p> : <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4">{res.map((p, i) => <ProductCard key={p.slug} p={p} tag={i === 0 ? 'Best match' : 'Match'} />)}</div>}<button onClick={() => { setStep(0); setA({}); }} className="btn btn-ghost mt-10">Start over</button></div>}
  </div>);
}

export function ComparePage() {
  const { compare, setCompare } = useStore(); const h = useStore((s) => s.hydrated);
  const [x, y] = [compare[0] ?? 'lumen-01', compare[1] ?? 'volt-tempo'];
  const pick = (i: number, v: string) => { const c = [x, y]; c[i] = v; setCompare(c); };
  const A = bySlug(x)!; const B = bySlug(y)!; const shoes = PRODUCTS.filter((p) => p.category !== 'Accessories');
  const rows: [string, (p: Product) => string][] = [['Price', (p) => price(p.price)], ['Weight', (p) => `${p.weight} g`], ['Material', (p) => p.material], ['Sole', (p) => p.sole], ['Foam', (p) => p.foam], ['Usage', (p) => p.usage], ['Category', (p) => p.category]];
  void h;
  return (<div className="mx-auto max-w-[1600px] px-4 pb-24 md:px-8"><Head k="Feature 02" t="Compare" d="Two pairs, side by side." />
    <div className="mt-8 grid grid-cols-[84px_minmax(0,1fr)_minmax(0,1fr)] gap-2 sm:grid-cols-[110px_minmax(0,1fr)_minmax(0,1fr)] sm:gap-3 md:grid-cols-[200px_minmax(0,1fr)_minmax(0,1fr)]"><div />{[[A, 0], [B, 1]].map(([p, i]) => <div key={(p as Product).slug}><select aria-label={`Shoe ${i ? 'B' : 'A'}`} value={(p as Product).slug} onChange={(e) => pick(i as number, e.target.value)} className="w-full border border-asphalt bg-chalk p-2 text-sm">{shoes.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select><Link href={`/product/${(p as Product).slug}/`}><Photo p={p as Product} className="mt-2 aspect-square" /></Link></div>)}
      {rows.map(([l, f]) => { const same = f(A) === f(B); return <div key={l} className="contents"><div className="label border-t border-asphalt/20 py-4">{l}</div>{[A, B].map((p) => <div key={p.slug} className={`stat border-t border-asphalt/20 py-4 text-xl ${!same ? '' : 'text-graphite'}`}>{f(p)}{l === 'Weight' && A.weight !== B.weight && p.weight === Math.min(A.weight, B.weight) && <span className="label ml-2 bg-volt px-1.5 py-0.5">Lighter</span>}{l === 'Price' && A.price !== B.price && p.price === Math.min(A.price, B.price) && <span className="label ml-2 bg-volt px-1.5 py-0.5">Lower</span>}</div>)}</div>; })}
    </div></div>);
}

export function SizePage() {
  const [cm, setCm] = useState(''); const v = parseFloat(cm); const hl = v ? SIZE_ROWSNearest(v) : undefined;
  return (<div className="mx-auto max-w-4xl px-4 pb-24 md:px-8"><Head k="Feature 03" t="Size guide" d="EU, US and UK side by side. Enter your foot length to find your size." />
    <label className="label mt-8 block">Foot length (cm)<input inputMode="decimal" value={cm} onChange={(e) => setCm(e.target.value)} placeholder="e.g. 26.5" className="stat mt-2 block w-full max-w-xs border-2 border-asphalt bg-transparent p-3 text-2xl" /></label>
    {hl && <p className="mt-3 text-lg">Your size: <b className="stat bg-volt px-2 text-2xl">EU {hl}</b></p>}
    <SizeTable hl={hl} /><p className="mt-4 text-graphite">Conversions can vary by manufacturer. Measure at the end of the day and add 0.5 cm for comfort.</p></div>);
}
import { SIZE_ROWS } from '@/lib/data';
function SIZE_ROWSNearest(cm: number) { const t = cm + 0.5; return SIZE_ROWS.reduce((b, r) => (Math.abs(r.cm - t) < Math.abs(b.cm - t) ? r : b)).eu; }

export function WishlistPage() {
  const w = useStore((s) => s.wishlist); const h = useStore((s) => s.hydrated); const items = w.map((s) => bySlug(s)).filter(Boolean) as Product[];
  return (<div className="mx-auto max-w-[1600px] px-4 pb-24 md:px-8"><Head k="Saved" t="Wishlist" />
    {!h ? null : items.length === 0 ? <div className="py-20"><p className="display text-4xl">Nothing saved yet</p><p className="mt-2 text-graphite">Tap the heart on any pair to keep it here.</p><Link href="/shop/" className="btn btn-dark mt-6">Browse the shop</Link></div> : <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>}</div>);
}

const schema = z.object({ name: z.string().min(2, 'Enter your full name'), email: z.string().email('Enter a valid email'), phone: z.string().min(8, 'Enter a valid phone number'), address: z.string().min(5, 'Enter your street address'), city: z.string().min(2, 'Enter your city'), zip: z.string().min(3, 'Enter a postal code'), country: z.string().min(2, 'Select a country') });
type FV = z.infer<typeof schema>;
export function CheckoutPage() {
  const { bag, clear, hydrated } = useStore(); const [order, setOrder] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FV>({ resolver: zodResolver(schema), defaultValues: { country: 'Egypt' } });
  const lines = bag.map((b) => ({ ...b, p: bySlug(b.slug)! })).filter((l) => l.p); const sub = lines.reduce((a, l) => a + l.p.price * l.qty, 0); const ship = sub >= 150 || !sub ? 0 : 9;
  const fld = (k: keyof FV, label: string, type = 'text') => <label className="block"><span className="label">{label}</span><input type={type} {...register(k)} aria-invalid={!!errors[k]} className={`mt-1 w-full border bg-transparent p-3 ${errors[k] ? 'border-red-600' : 'border-asphalt/40'}`} />{errors[k] && <span className="text-sm text-red-700">{errors[k]!.message}</span>}</label>;
  if (order) return <div className="mx-auto max-w-2xl px-4 py-24 text-center"><span className="mx-auto grid h-16 w-16 place-items-center bg-volt"><Check size={32} /></span><h1 className="display mt-6 text-6xl">Order confirmed</h1><p className="stat mt-3 text-2xl">{order}</p><p className="mt-3 text-graphite">A confirmation is on its way. Your next move ships within 2 business days.</p><Link href="/shop/" className="btn btn-dark mt-8">Keep shopping</Link></div>;
  return (<div className="mx-auto max-w-[1600px] px-4 pb-24 md:px-8"><Head k="Secure" t="Checkout" />
    {hydrated && lines.length === 0 ? <div className="py-16"><p className="display text-4xl">Your bag is empty</p><Link href="/shop/" className="btn btn-dark mt-6">Shop now</Link></div> :
      <form noValidate onSubmit={handleSubmit(() => { setOrder('SD-' + Math.random().toString(36).slice(2, 8).toUpperCase()); clear(); })} className="mt-8 grid gap-10 lg:grid-cols-[1fr_420px]">
        <div className="grid gap-4 md:grid-cols-2"><div className="md:col-span-2">{fld('name', 'Full name')}</div>{fld('email', 'Email', 'email')}{fld('phone', 'Phone', 'tel')}<div className="md:col-span-2">{fld('address', 'Address')}</div>{fld('city', 'City')}{fld('zip', 'Postal code')}<div className="md:col-span-2">{fld('country', 'Country')}</div>
          <p className="label md:col-span-2 border-t border-asphalt/15 pt-4">Payment on delivery</p></div>
        <aside className="h-fit bg-asphalt p-6 text-chalk"><h2 className="display text-3xl">Summary</h2>{lines.map((l) => <div key={l.slug + l.size + l.color} className="mt-4 flex gap-3"><Photo p={l.p} colorIdx={Math.max(0, l.p.colors.findIndex((c) => c.name === l.color))} className="h-16 w-14 shrink-0" /><div className="flex-1 text-sm"><p className="font-bold">{l.p.name} × {l.qty}</p><p className="text-concrete">{l.color}{l.size ? ` · EU ${l.size}` : ''}</p></div><p className="stat text-lg">{price(l.p.price * l.qty)}</p></div>)}
          <div className="mt-6 space-y-1 border-t border-graphite pt-4"><div className="flex justify-between"><span>Subtotal</span><span className="stat">{price(sub)}</span></div><div className="flex justify-between"><span>Shipping</span><span className="stat">{ship ? price(ship) : 'Free'}</span></div><div className="flex justify-between text-xl font-bold"><span>Total</span><span className="stat text-3xl text-volt">{price(sub + ship)}</span></div></div>
          <button className="btn btn-volt mt-6 w-full justify-center">Place order <ArrowUpRight size={16} /></button></aside>
      </form>}</div>);
}
