import { lazy, Suspense } from 'react';
import { Link } from '@/components/Link';
import { useEffect, useState } from 'react';
import { Heart, X, ChevronDown, Maximize2, Scale } from 'lucide-react';
import { Product, PRODUCTS, price, SIZE_ROWS } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Photo, VIEW_LABELS } from './Photo';
import ProductCard from './ProductCard';
import { RecentlyViewed } from './HomeSections';
const ShoeSceneLazy = lazy(() => import('./ShoeScene'));
const ShoeScene = (props: any) => <Suspense fallback={<div className="grid h-full place-items-center label">Loading 3D…</div>}><ShoeSceneLazy {...props} /></Suspense>;
const VAR = ['street', 'beach', 'midnight'];
const VIEWS3D: [string, string][] = [['hero', 'Hero'], ['side', 'Side'], ['heel', 'Heel'], ['top', 'Top'], ['detail', 'Mesh detail']];

function Acc({ t, children, open }: { t: string; children: React.ReactNode; open?: boolean }) { const [o, s] = useState(!!open); return <div className="border-t border-asphalt/20"><button onClick={() => s(!o)} aria-expanded={o} className="label flex w-full items-center justify-between py-4">{t}<ChevronDown size={14} className={o ? 'rotate-180' : ''} /></button>{o && <div className="pb-5 text-graphite">{children}</div>}</div>; }

export default function ProductClient({ p }: { p: Product }) {
  const { add, set, toggleWish, view, wishlist, toggleCompare, compare } = useStore();
  const [ci, setCi] = useState(0); const [size, setSize] = useState<number | undefined>(); const [v, setV] = useState(p.model3d ? -1 : 0); const [v3, setV3] = useState('hero'); const [full, setFull] = useState(false); const [guide, setGuide] = useState(false); const [err, setErr] = useState(false);
  useEffect(() => { view(p.slug); }, [p.slug, view]);
  const wish = wishlist.includes(p.slug); const cmp = compare.includes(p.slug);
  const similar = PRODUCTS.filter((x) => x.slug !== p.slug && (x.category === p.category || x.usage === p.usage) && x.category !== 'Accessories').slice(0, 4);
  const pair = PRODUCTS.filter((x) => x.category === 'Accessories' && x.slug !== p.slug).slice(0, 3);
  const submit = () => { if (p.sizes.length && !size) { setErr(true); return; } add({ slug: p.slug, size, color: p.colors[ci].name, qty: 1 }); };
  const specs: [string, string][] = [['Weight', `${p.weight} g`], ['Material', p.material], ['Sole', p.sole], ['Foam', p.foam], ['Usage', p.usage], ['Brand', p.brand]];
  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 md:px-8">
      <p className="label py-5 text-graphite"><Link href="/">Home</Link> / <Link href={`/shop/?category=${p.category}`}>{p.category}</Link> / {p.name}</p>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative">
            {v === -1 ? (<div className="relative aspect-[4/3] bg-concrete md:aspect-[16/11]"><div className="grid-lines absolute inset-0" /><div className="absolute inset-0 cursor-grab active:cursor-grabbing"><ShoeScene variant={VAR[ci]} controls view={v3} /></div><span className="label absolute left-3 top-3 bg-asphalt px-2 py-1 text-volt">3D · drag to rotate</span>
              <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5">{VIEWS3D.map(([k, n]) => <button key={k} onClick={() => setV3(k)} className={`label px-2.5 py-1.5 ${v3 === k ? 'bg-volt text-asphalt' : 'bg-chalk/90 hover:bg-volt'}`}>{n}</button>)}</div></div>) :
              <button onClick={() => setFull(true)} className="group relative block w-full" aria-label="Open fullscreen viewer"><Photo p={p} view={v} colorIdx={ci} className="aspect-[4/5] md:aspect-[5/4]" eager /><span className="absolute right-3 top-3 grid h-10 w-10 place-items-center bg-chalk"><Maximize2 size={16} /></span></button>}
          </div>
          <div className="mt-2 grid grid-cols-5 gap-2 md:gap-3">
            {p.model3d && <button onClick={() => setV(-1)} className={`label grid aspect-square place-items-center bg-asphalt text-volt ${v === -1 ? 'ring-2 ring-volt ring-offset-2 ring-offset-chalk' : ''}`}>360° 3D</button>}
            {VIEW_LABELS.slice(0, p.model3d ? 4 : 5).map((l, i) => <button key={l} onClick={() => setV(i)} aria-label={l} className={`relative ${v === i ? 'ring-2 ring-asphalt ring-offset-2 ring-offset-chalk' : ''}`}><Photo p={p} view={i} colorIdx={ci} className="aspect-square" /><span className="label absolute bottom-1 left-1 bg-chalk px-1 text-[9px]">{l}</span></button>)}
          </div>
        </div>
        <div className="lg:col-span-5"><div className="lg:sticky lg:top-24">
          <p className="label text-graphite">{p.brand} · {p.category}</p>
          <h1 className="display mt-2 text-5xl md:text-7xl">{p.name}</h1>
          <div className="mt-3 flex items-center gap-3"><p className="stat text-4xl">{price(p.price)}</p>{p.isNew && <span className="label bg-volt px-2 py-1">New</span>}</div>
          <p className="mt-4 max-w-lg text-graphite">{p.desc}</p>
          <p className="label mt-7">Color — <span className="text-graphite">{p.colors[ci].name}</span></p>
          <div className="mt-2 flex gap-2.5">{p.colors.map((c, i) => <button key={c.name} onClick={() => setCi(i)} aria-label={c.name} aria-pressed={i === ci} className={`h-9 w-9 rounded-full border ${i === ci ? 'ring-2 ring-asphalt ring-offset-2 ring-offset-chalk' : 'border-asphalt/30'}`} style={{ background: c.hex }} />)}</div>
          {p.sizes.length > 0 && <><div className="mt-7 flex items-center justify-between"><p className="label">Size — EU {size ?? ''}</p><button onClick={() => setGuide(true)} className="label underline">Size guide</button></div>
            <div className={`mt-2 grid grid-cols-5 gap-1.5 ${err ? 'outline outline-2 outline-offset-4 outline-red-600' : ''}`}>{p.sizes.map((s) => { const out = p.unavailable.includes(s); return <button key={s} disabled={out} aria-pressed={size === s} onClick={() => { setSize(s); setErr(false); }} className={`stat h-11 border text-base ${out ? 'cursor-not-allowed border-asphalt/15 text-asphalt/30 line-through' : size === s ? 'border-asphalt bg-asphalt text-volt' : 'border-asphalt/40 hover:border-asphalt'}`}>{s}</button>; })}</div>
            {err && <p className="mt-2 text-sm font-medium text-red-700">Select a size to continue.</p>}
            <p className="label mt-2 text-graphite">{p.sizes.length - p.unavailable.length} sizes available · crossed out = sold out</p></>}
          <div className="mt-6 flex gap-2"><button onClick={submit} className="btn btn-volt flex-1 justify-center py-4">Add to bag — {price(p.price)}</button>
            <button onClick={() => toggleWish(p.slug)} aria-pressed={wish} aria-label="Wishlist" className="grid h-14 w-14 place-items-center border border-asphalt hover:bg-volt"><Heart fill={wish ? '#202322' : 'none'} /></button>
            <button onClick={() => { toggleCompare(p.slug); set({ toast: cmp ? 'Removed from compare' : 'Added to compare' }); }} aria-pressed={cmp} aria-label="Compare" className={`grid h-14 w-14 place-items-center border border-asphalt hover:bg-volt ${cmp ? 'bg-volt' : ''}`}><Scale /></button></div>
          {compare.length === 2 && <Link href="/compare/" className="label mt-3 inline-block underline">Compare selected pair →</Link>}
          <div className="mt-8">
            <Acc t="Details" open><dl className="grid grid-cols-2 gap-y-2 text-asphalt">{specs.map(([k, val]) => <div key={k} className="contents"><dt className="label text-graphite">{k}</dt><dd className="stat text-lg">{val}</dd></div>)}</dl></Acc>
            <Acc t="Materials">{p.material} upper, {p.sole.toLowerCase()} outsole{p.foam !== 'None' ? `, ${p.foam} midsole` : ''}. Sourced and finished for a long wear life.</Acc>
            <Acc t="Care instructions">{p.care}</Acc>
            <Acc t="Shipping and returns">Free shipping over $150. 30 day returns on unworn pairs.</Acc>
            <div className="border-t border-asphalt/20" />
          </div>
        </div></div>
      </div>
      {pair.length > 0 && <section className="mt-24"><p className="label text-graphite">Complete the pair</p><h2 className="display text-4xl md:text-6xl">Add the essentials</h2><div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3">{pair.map((x) => <ProductCard key={x.slug} p={x} tag="Pairs with" />)}</div></section>}
      <section className="mt-24"><p className="label text-graphite">You may also like</p><h2 className="display text-4xl md:text-6xl">Similar pairs</h2><div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4">{similar.map((x) => <ProductCard key={x.slug} p={x} />)}</div></section>
      <RecentlyViewed exclude={p.slug} />
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-asphalt bg-chalk p-3 lg:hidden"><div className="flex-1"><p className="font-display font-bold leading-none">{p.name}</p><p className="stat">{price(p.price)}</p></div><button onClick={submit} className="btn btn-volt">Add to bag</button></div>
      {full && <div className="fixed inset-0 z-[90] flex items-center justify-center bg-asphalt/95 p-4" role="dialog" aria-label="Fullscreen viewer"><button aria-label="Close" onClick={() => setFull(false)} className="absolute right-4 top-4 text-chalk"><X size={30} /></button><div className="aspect-[4/5] h-full max-h-[90dvh]"><Photo p={p} view={v} colorIdx={ci} className="h-full w-full" /></div><div className="absolute bottom-6 flex gap-2">{VIEW_LABELS.map((l, i) => <button key={l} onClick={() => setV(i)} className={`label px-3 py-2 ${v === i ? 'bg-volt text-asphalt' : 'bg-chalk/90'}`}>{l}</button>)}</div></div>}
      {guide && <div className="fixed inset-0 z-[90] grid place-items-center p-4" role="dialog" aria-label="Size guide"><div className="absolute inset-0 bg-asphalt/70" onClick={() => setGuide(false)} /><div className="relative max-h-[90dvh] w-full max-w-xl overflow-auto bg-chalk p-6"><button aria-label="Close" onClick={() => setGuide(false)} className="absolute right-4 top-4"><X /></button><h2 className="display text-4xl">Size guide</h2><SizeTable /><p className="mt-3 text-sm text-graphite">Conversions can vary by manufacturer. Between sizes, go up half a size.</p></div></div>}
    </div>
  );
}
export function SizeTable({ hl }: { hl?: number }) {
  return <table className="mt-4 w-full text-left"><thead><tr className="label border-b border-asphalt">{['EU', 'US', 'UK', 'Foot cm'].map((h) => <th key={h} className="py-2">{h}</th>)}</tr></thead><tbody>{SIZE_ROWS.map((r) => <tr key={r.eu} className={`stat border-b border-asphalt/15 text-lg ${hl === r.eu ? 'bg-volt' : ''}`}><td className="py-2">{r.eu}</td><td>{r.us}</td><td>{r.uk}</td><td>{r.cm}</td></tr>)}</tbody></table>;
}
