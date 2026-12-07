import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { PRODUCTS, CATEGORIES, BRANDS, MATERIALS, USAGES, ALL_COLORS, Category } from '@/lib/data';
import ProductCard from './ProductCard';

type F = { category: string[]; size: number[]; color: string[]; material: string[]; brand: string[]; usage: string[]; price: string; stock: boolean };
const empty: F = { category: [], size: [], color: [], material: [], brand: [], usage: [], price: '', stock: false };
const PRICES: [string, number, number][] = [['Under $100', 0, 100], ['$100 – $150', 100, 150], ['$150 – $200', 150, 200], ['$200 +', 200, 9999]];
const SORTS = ['New Arrivals', 'Best Sellers', 'Price: Low to High', 'Price: High to Low'];
const toggle = <T,>(a: T[], v: T) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);

function Group({ title, children, open = true }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [o, setO] = useState(open);
  return <div className="border-b border-asphalt/15 py-4"><button onClick={() => setO(!o)} className="label flex w-full items-center justify-between" aria-expanded={o}>{title}<ChevronDown size={14} className={o ? 'rotate-180' : ''} /></button>{o && <div className="mt-3">{children}</div>}</div>;
}

export default function ShopClient() {
  const [sp] = useSearchParams(); const [f, setF] = useState<F>(empty); const [sort, setSort] = useState(SORTS[0]); const [drawer, setDrawer] = useState(false);
  useEffect(() => { const c = sp.get('category'); const u = sp.get('usage'); setF({ ...empty, category: c ? [c] : [], usage: u ? [u] : [] }); }, [sp]);
  const list = useMemo(() => {
    let r = PRODUCTS.filter((p) => (!f.category.length || f.category.includes(p.category)) && (!f.size.length || f.size.some((s) => p.sizes.includes(s) && !p.unavailable.includes(s))) && (!f.color.length || p.colors.some((c) => f.color.includes(c.name))) && (!f.material.length || f.material.includes(p.material)) && (!f.brand.length || f.brand.includes(p.brand)) && (!f.usage.length || f.usage.includes(p.usage)) && (!f.stock || p.sizes.length === 0 || p.sizes.some((s) => !p.unavailable.includes(s))));
    if (f.price) { const [, lo, hi] = PRICES.find((x) => x[0] === f.price)!; r = r.filter((p) => p.price >= lo && p.price < hi); }
    const idx = (p: typeof r[number]) => PRODUCTS.indexOf(p);
    if (sort === 'New Arrivals') r = [...r].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || idx(a) - idx(b));
    if (sort === 'Best Sellers') r = [...r].sort((a, b) => (a.best ?? 99) - (b.best ?? 99));
    if (sort === 'Price: Low to High') r = [...r].sort((a, b) => a.price - b.price);
    if (sort === 'Price: High to Low') r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [f, sort]);
  const count = f.category.length + f.size.length + f.color.length + f.material.length + f.brand.length + f.usage.length + (f.price ? 1 : 0) + (f.stock ? 1 : 0);
  const chk = (label: string, on: boolean, fn: () => void, extra?: React.ReactNode) => (
    <label key={label} className="flex cursor-pointer items-center gap-2.5 py-1 text-sm"><input type="checkbox" checked={on} onChange={fn} className="peer sr-only" /><span className="grid h-4 w-4 place-items-center border border-asphalt peer-checked:bg-volt peer-focus-visible:ring-2 peer-focus-visible:ring-asphalt">{on && <span className="h-2 w-2 bg-asphalt" />}</span>{extra}{label}</label>);
  const panel = (
    <div>
      <Group title="Category">{CATEGORIES.map((c) => chk(c, f.category.includes(c), () => setF({ ...f, category: toggle(f.category, c) })))}</Group>
      <Group title="Size (EU)"><div className="flex flex-wrap gap-1.5">{[38, 39, 40, 41, 42, 43, 44, 45, 46, 47].map((s) => <button key={s} onClick={() => setF({ ...f, size: toggle(f.size, s) })} aria-pressed={f.size.includes(s)} className={`stat h-9 w-11 border ${f.size.includes(s) ? 'border-asphalt bg-asphalt text-volt' : 'border-asphalt/30 hover:border-asphalt'}`}>{s}</button>)}</div></Group>
      <Group title="Color"><div className="flex flex-wrap gap-2">{ALL_COLORS.map((c) => <button key={c.name} title={c.name} aria-label={c.name} aria-pressed={f.color.includes(c.name)} onClick={() => setF({ ...f, color: toggle(f.color, c.name) })} className={`h-7 w-7 rounded-full border ${f.color.includes(c.name) ? 'ring-2 ring-asphalt ring-offset-2 ring-offset-chalk' : 'border-asphalt/30'}`} style={{ background: c.hex }} />)}</div></Group>
      <Group title="Price">{PRICES.map(([l]) => <label key={l} className="flex cursor-pointer items-center gap-2.5 py-1 text-sm"><input type="radio" name="price" checked={f.price === l} onChange={() => setF({ ...f, price: l })} className="accent-[#202322]" />{l}</label>)}{f.price && <button onClick={() => setF({ ...f, price: '' })} className="label mt-1 underline">Clear</button>}</Group>
      <Group title="Material" open={false}>{MATERIALS.map((m) => chk(m, f.material.includes(m), () => setF({ ...f, material: toggle(f.material, m) })))}</Group>
      <Group title="Brand" open={false}>{BRANDS.map((m) => chk(m, f.brand.includes(m), () => setF({ ...f, brand: toggle(f.brand, m) })))}</Group>
      <Group title="Usage" open={false}>{USAGES.map((m) => chk(m, f.usage.includes(m), () => setF({ ...f, usage: toggle(f.usage, m) })))}</Group>
      <Group title="Availability">{chk('In stock only', f.stock, () => setF({ ...f, stock: !f.stock }))}</Group>
    </div>);
  const title = f.category.length === 1 ? f.category[0] : f.usage.length === 1 ? f.usage[0] : 'Shop all'
  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 md:px-8">
      <div className="border-b border-asphalt/15 py-10 md:py-14"><p className="label text-graphite">Home / Shop{f.category.length === 1 ? ` / ${f.category[0]}` : ''}</p><h1 className={`display mt-2 md:text-[9rem] ${title.length > 9 ? 'text-4xl sm:text-6xl' : 'text-6xl'}`}>{title}</h1></div>
      <div className="sticky top-16 z-30 flex items-center justify-between gap-3 border-b border-asphalt/15 bg-chalk py-3">
        <button onClick={() => setDrawer(true)} className="btn btn-ghost py-2.5 lg:hidden"><SlidersHorizontal size={15} />Filters{count ? ` (${count})` : ''}</button>
        <p className="label hidden lg:block">{list.length} products</p>
        <label className="label flex items-center gap-2">Sort<select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-asphalt/40 bg-chalk px-2 py-2 normal-case tracking-normal" aria-label="Sort">{SORTS.map((s) => <option key={s}>{s}</option>)}</select></label>
      </div>
      <div className="mt-6 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block"><div className="sticky top-36 max-h-[calc(100dvh-10rem)] overflow-auto pr-2 noscroll">{count > 0 && <button onClick={() => setF(empty)} className="label mb-2 underline">Clear all ({count})</button>}{panel}</div></aside>
        <div>
          {count > 0 && <div className="mb-4 flex flex-wrap gap-2">{[...f.category, ...f.size.map((s) => `EU ${s}`), ...f.color, ...f.material, ...f.brand, ...f.usage, ...(f.price ? [f.price] : []), ...(f.stock ? ['In stock'] : [])].map((t) => <span key={t} className="label bg-asphalt px-2.5 py-1.5 text-chalk">{t}</span>)}</div>}
          {list.length === 0 ? <div className="py-24 text-center"><p className="display text-5xl">No match</p><p className="mt-2 text-graphite">Loosen a filter or two.</p><button onClick={() => setF(empty)} className="btn btn-dark mt-6">Clear filters</button></div> :
            <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>}
        </div>
      </div>
      {drawer && <div className="fixed inset-0 z-[60] lg:hidden"><div className="absolute inset-0 bg-asphalt/60" onClick={() => setDrawer(false)} /><div className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-chalk"><div className="flex items-center justify-between border-b border-asphalt/15 p-4"><h2 className="display text-2xl">Filters</h2><button aria-label="Close" onClick={() => setDrawer(false)}><X /></button></div><div className="flex-1 overflow-auto px-4">{panel}</div><div className="flex gap-2 border-t border-asphalt/15 p-4"><button onClick={() => setF(empty)} className="btn btn-ghost flex-1 justify-center">Clear</button><button onClick={() => setDrawer(false)} className="btn btn-volt flex-1 justify-center">Show {list.length}</button></div></div></div>}
    </div>
  );
}
