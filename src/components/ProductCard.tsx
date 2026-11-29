import { Link } from '@/components/Link';
import { useState } from 'react';
import { Heart, Plus, Eye } from 'lucide-react';
import { Product, price } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Photo } from './Photo';

export default function ProductCard({ p, tag }: { p: Product; tag?: string }) {
  const [ci, setCi] = useState(0); const [open, setOpen] = useState(false); const [hover, setHover] = useState(false);
  const wish = useStore((s) => s.wishlist.includes(p.slug)); const toggle = useStore((s) => s.toggleWish);
  const add = useStore((s) => s.add); const set = useStore((s) => s.set);
  const avail = p.sizes.filter((x) => !p.unavailable.includes(x));
  const quickAdd = (size?: number) => { add({ slug: p.slug, size, color: p.colors[ci].name, qty: 1 }); set({ toast: `${p.name} added to bag` }); setOpen(false); };
  return (
    <article className="group relative" onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setOpen(false); }}>
      <div className="relative">
        <Link href={`/product/${p.slug}/`} className="block" aria-label={p.name}>
          <div className="relative aspect-[4/5] overflow-hidden bg-concrete">
            <Photo p={p} view={hover ? 2 : 0} colorIdx={ci} className="absolute inset-0" />
            <span className="label absolute left-2 top-2 bg-asphalt px-2 py-1 text-chalk">{tag ?? (p.isNew ? 'New' : p.best && p.best < 6 ? 'Best seller' : p.category)}</span>
            {p.unavailable.length >= 4 && <span className="label absolute bottom-2 left-2 bg-volt px-2 py-1 text-asphalt">Low stock</span>}
          </div>
        </Link>
        <button onClick={() => { toggle(p.slug); }} aria-label="Wishlist" aria-pressed={wish} className="absolute right-2 top-2 grid h-9 w-9 place-items-center bg-chalk/90 transition hover:bg-volt"><Heart size={16} fill={wish ? '#202322' : 'none'} /></button>
        <button onClick={() => set({ quick: p.slug })} aria-label="Quick view" className="absolute right-2 top-12 grid h-9 w-9 place-items-center bg-chalk/90 opacity-100 transition hover:bg-volt md:opacity-0 md:group-hover:opacity-100"><Eye size={16} /></button>
        <div className={`absolute inset-x-0 bottom-0 z-10 bg-asphalt p-3 text-chalk transition-all duration-300 ${open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100'}`}>
          {p.sizes.length ? (<><p className="label mb-2 text-concrete">Quick add · EU size</p>
            <div className="flex flex-wrap gap-1">{avail.slice(0, 7).map((s) => <button key={s} onClick={() => quickAdd(s)} className="stat h-8 min-w-9 border border-graphite px-2 text-sm hover:border-volt hover:bg-volt hover:text-asphalt">{s}</button>)}</div></>
          ) : <button onClick={() => quickAdd()} className="btn btn-volt w-full justify-center py-2.5">Quick add</button>}
        </div>
        <button onClick={() => setOpen(!open)} aria-label="Quick add" className="absolute bottom-2 right-2 grid h-10 w-10 place-items-center bg-volt text-asphalt md:hidden"><Plus size={18} /></button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div><p className="label text-graphite">{p.brand}</p><Link href={`/product/${p.slug}/`} className="font-display text-lg font-bold leading-tight">{p.name}</Link></div>
        <p className="stat text-xl">{price(p.price)}</p>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <div className="flex gap-1.5">{p.colors.map((c, i) => <button key={c.name} onClick={() => setCi(i)} aria-label={c.name} title={c.name} className={`h-4 w-4 rounded-full border ${i === ci ? 'ring-2 ring-asphalt ring-offset-2 ring-offset-chalk' : 'border-asphalt/30'}`} style={{ background: c.hex }} />)}</div>
        <p className="label text-graphite">{p.sizes.length ? `${avail.length} sizes` : 'One size'}</p>
      </div>
    </article>
  );
}
