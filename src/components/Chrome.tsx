import { Link } from '@/components/Link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Heart, ShoppingBag, X, Menu, Minus, Plus, ArrowUpRight, Trash2 } from 'lucide-react';
import { PRODUCTS, bySlug, price, CATEGORIES } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Photo } from './Photo';

const NAV = [['Shop', '/shop/'], ['Sneakers', '/shop/?category=Sneakers'], ['Performance', '/shop/?usage=Performance'], ['Lifestyle', '/shop/?category=Lifestyle'], ['Accessories', '/shop/?category=Accessories'], ['Drop', '/drop/'], ['Stories', '/stories/']] as const;

export function Announcement() {
  const t = 'NEW DROP AVAILABLE — EXPLORE THE LATEST COLLECTION';
  return (<Link href="/drop/" className="block overflow-hidden bg-volt py-2 text-asphalt"><div className="marquee flex w-max whitespace-nowrap">{Array.from({ length: 8 }).map((_, i) => <span key={i} className="label mx-8">{t}</span>)}</div></Link>);
}

export function Header() {
  const wish = useStore((s) => s.wishlist.length); const bag = useStore((s) => s.bag.reduce((a, b) => a + b.qty, 0)); const h = useStore((s) => s.hydrated); const set = useStore((s) => s.set); const menu = useStore((s) => s.menuOpen);
  return (
    <header className="sticky top-0 z-40 border-b border-asphalt/15 bg-chalk/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 md:px-8">
        <Link href="/" className="display text-2xl" aria-label="SOLE DEPT home">SOLE DEPT<span className="text-graphite">.</span></Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">{NAV.map(([n, h2]) => <Link key={n} href={h2} className="label relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-asphalt after:transition-transform hover:after:scale-x-100">{n}</Link>)}</nav>
        <div className="flex items-center gap-1">
          <button aria-label="Search" onClick={() => set({ searchOpen: true })} className="grid h-10 w-10 place-items-center hover:bg-volt"><Search size={19} /></button>
          <Link href="/wishlist/" aria-label="Wishlist" className="relative grid h-10 w-10 place-items-center hover:bg-volt"><Heart size={19} />{h && wish > 0 && <span className="stat absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center bg-asphalt px-1 text-[10px] text-volt">{wish}</span>}</Link>
          <button aria-label="Shopping bag" onClick={() => set({ bagOpen: true })} className="relative grid h-10 w-10 place-items-center hover:bg-volt"><ShoppingBag size={19} />{h && bag > 0 && <span className="stat absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center bg-asphalt px-1 text-[10px] text-volt">{bag}</span>}</button>
          <button aria-label="Menu" onClick={() => set({ menuOpen: !menu })} className="grid h-10 w-10 place-items-center lg:hidden">{menu ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {menu && <nav className="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-auto bg-asphalt p-6 lg:hidden" aria-label="Mobile">{[['Home', '/'], ...NAV, ['Find your pair', '/find-your-pair/'], ['Compare', '/compare/'], ['Size guide', '/size-guide/']].map(([n, h2]) => <Link key={n} href={h2} className="display block border-b border-graphite py-4 text-4xl text-chalk hover:text-volt">{n}</Link>)}</nav>}
    </header>
  );
}

export function Footer() {
  const [done, setDone] = useState(false); const [email, setEmail] = useState(''); const [err, setErr] = useState('');
  return (
    <footer className="bg-asphalt text-chalk">
      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6"><p className="label text-volt">Newsletter</p><h2 className="display mt-3 text-5xl md:text-7xl">First to the drop.</h2><p className="mt-4 max-w-md text-concrete">Release dates, restocks and stories from the shoe world. One email a week, no noise.</p>
            {done ? <p className="mt-6 inline-block bg-volt px-4 py-3 font-medium text-asphalt">You are in. See you at the next drop.</p> :
              <form noValidate className="mt-6 flex max-w-md" onSubmit={(e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { setErr('Enter a valid email address'); return; } setErr(''); setDone(true); }}>
                <input aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="min-w-0 flex-1 border border-graphite bg-transparent px-4 py-3 placeholder:text-graphite" /><button className="btn btn-volt">Join</button></form>}
            {err && <p className="mt-2 text-sm text-volt">{err}</p>}</div>
          <div className="grid min-w-0 grid-cols-2 gap-8 lg:col-span-6 lg:grid-cols-3">
            <div><p className="label text-graphite">Shop</p><ul className="mt-4 space-y-2">{CATEGORIES.map((c) => <li key={c}><Link className="hover:text-volt" href={`/shop/?category=${c}`}>{c}</Link></li>)}</ul></div>
            <div><p className="label text-graphite">Explore</p><ul className="mt-4 space-y-2">{[['Drop', '/drop/'], ['Stories', '/stories/'], ['Find your pair', '/find-your-pair/'], ['Compare', '/compare/'], ['Size guide', '/size-guide/'], ['Wishlist', '/wishlist/']].map(([n, h]) => <li key={n}><Link className="hover:text-volt" href={h}>{n}</Link></li>)}</ul></div>
            <div><p className="label text-graphite">Help</p><ul className="mt-4 space-y-2 text-concrete"><li>Free shipping over $150</li><li>30 day returns</li><li>Secure checkout</li></ul></div>
          </div>
        </div>
        <p className="display mt-16 select-none text-[22vw] leading-[.8] text-graphite/40">SOLE DEPT.</p>
        <div className="label mt-6 flex justify-between border-t border-graphite pt-4 text-graphite"><span>© 2026 SOLE DEPT.</span><span>Find your next move</span></div>
      </div>
    </footer>
  );
}

export function BagDrawer() {
  const { bag, bagOpen, set, setQty, remove, hydrated } = useStore();
  const lines = bag.map((b) => ({ ...b, p: bySlug(b.slug)! })).filter((l) => l.p);
  const sub = lines.reduce((a, l) => a + l.p.price * l.qty, 0); const ship = sub === 0 || sub >= 150 ? 0 : 9; const left = Math.max(0, 150 - sub);
  useEffect(() => { document.body.style.overflow = bagOpen ? 'hidden' : ''; }, [bagOpen]);
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === 'Escape' && set({ bagOpen: false, searchOpen: false, quick: null }); window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, [set]);
  return (
    <div className={`fixed inset-0 z-[70] ${bagOpen ? '' : 'pointer-events-none'}`} aria-hidden={!bagOpen}>
      <div onClick={() => set({ bagOpen: false })} className={`absolute inset-0 bg-asphalt/60 transition-opacity ${bagOpen ? 'opacity-100' : 'opacity-0'}`} />
      <aside role="dialog" aria-label="Shopping bag" className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-chalk transition-transform duration-500 ease-out ${bagOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-asphalt/15 p-5"><h2 className="display text-3xl">Bag <span className="text-graphite">({lines.reduce((a, l) => a + l.qty, 0)})</span></h2><button aria-label="Close" onClick={() => set({ bagOpen: false })}><X /></button></div>
        <div className="border-b border-asphalt/15 px-5 py-3"><p className="label">{left > 0 ? `${price(left)} away from free shipping` : 'Free shipping unlocked'}</p><div className="mt-2 h-1.5 bg-concrete"><div className="h-full bg-volt transition-all" style={{ width: `${Math.min(100, (sub / 150) * 100)}%`, boxShadow: 'inset 0 0 0 1px #202322' }} /></div></div>
        <div className="flex-1 overflow-auto p-5">
          {!hydrated || lines.length === 0 ? <div className="grid h-full place-items-center text-center"><div><p className="display text-4xl">Empty bag</p><p className="mt-2 text-graphite">Your next move is waiting.</p><button onClick={() => set({ bagOpen: false })} className="btn btn-dark mt-6"><Link href="/shop/">Shop now</Link></button></div></div> :
            lines.map((l) => (
              <div key={l.slug + l.size + l.color} className="mb-5 flex gap-4 border-b border-asphalt/10 pb-5">
                <Photo p={l.p} colorIdx={Math.max(0, l.p.colors.findIndex((c) => c.name === l.color))} className="h-28 w-24 shrink-0" />
                <div className="flex flex-1 flex-col"><div className="flex justify-between gap-2"><Link href={`/product/${l.slug}/`} className="font-display font-bold leading-tight">{l.p.name}</Link><p className="stat text-lg">{price(l.p.price * l.qty)}</p></div>
                  <p className="label mt-1 text-graphite">{l.color}{l.size ? ` · EU ${l.size}` : ''}</p>
                  <div className="mt-auto flex items-center justify-between"><div className="flex items-center border border-asphalt/30"><button aria-label="Less" onClick={() => setQty(l.slug, l.size, l.color, l.qty - 1)} className="grid h-8 w-8 place-items-center hover:bg-volt"><Minus size={14} /></button><span className="stat w-8 text-center">{l.qty}</span><button aria-label="More" onClick={() => setQty(l.slug, l.size, l.color, l.qty + 1)} className="grid h-8 w-8 place-items-center hover:bg-volt"><Plus size={14} /></button></div>
                    <button aria-label="Remove" onClick={() => remove(l.slug, l.size, l.color)} className="text-graphite hover:text-asphalt"><Trash2 size={16} /></button></div></div>
              </div>))}
        </div>
        {lines.length > 0 && <div className="border-t border-asphalt/15 p-5"><div className="space-y-1 text-sm"><div className="flex justify-between"><span>Subtotal</span><span className="stat text-base">{price(sub)}</span></div><div className="flex justify-between"><span>Shipping</span><span className="stat text-base">{ship ? price(ship) : 'Free'}</span></div><div className="flex justify-between border-t border-asphalt/15 pt-2 text-lg font-bold"><span>Total</span><span className="stat text-2xl">{price(sub + ship)}</span></div></div>
          <Link href="/checkout/" className="btn btn-volt mt-4 w-full justify-center">Checkout <ArrowUpRight size={16} /></Link></div>}
      </aside>
    </div>
  );
}

export function SearchOverlay() {
  const open = useStore((s) => s.searchOpen); const set = useStore((s) => s.set); const [q, setQ] = useState(''); const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) setTimeout(() => ref.current?.focus(), 50); else setQ(''); document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const res = useMemo(() => { const t = q.trim().toLowerCase(); if (!t) return []; return PRODUCTS.filter((p) => [p.name, p.category, p.brand, p.usage, p.material].join(' ').toLowerCase().includes(t)).slice(0, 8); }, [q]);
  const cats = useMemo(() => CATEGORIES.filter((c) => q && c.toLowerCase().includes(q.toLowerCase())), [q]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] overflow-auto bg-asphalt text-chalk" role="dialog" aria-label="Search">
      <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
        <div className="flex items-center gap-4 border-b-2 border-volt pb-3"><Search /><input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search shoes, categories, brands" className="display w-full bg-transparent text-3xl outline-none placeholder:text-graphite md:text-5xl" aria-label="Search" /><button aria-label="Close" onClick={() => set({ searchOpen: false })}><X size={28} /></button></div>
        {!q && <div className="mt-8"><p className="label text-graphite">Popular</p><div className="mt-3 flex flex-wrap gap-2">{['Running', 'Basketball', 'Boots', 'Volt', 'Leather', 'Knit'].map((t) => <button key={t} onClick={() => setQ(t)} className="label border border-graphite px-3 py-2 hover:border-volt hover:text-volt">{t}</button>)}</div></div>}
        {q && <>{cats.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{cats.map((c) => <Link key={c} href={`/shop/?category=${c}`} className="label bg-volt px-3 py-2 text-asphalt">Browse {c} →</Link>)}</div>}
          <p className="label mt-8 text-graphite">{res.length} result{res.length === 1 ? '' : 's'}</p>
          <ul className="mt-2">{res.map((p) => <li key={p.slug}><Link href={`/product/${p.slug}/`} className="flex items-center gap-4 border-b border-graphite/50 py-3 hover:bg-graphite/20"><Photo p={p} className="h-16 w-14 shrink-0" /><div className="flex-1"><p className="font-display text-lg font-bold">{p.name}</p><p className="label text-graphite">{p.category} · {p.brand}</p></div><p className="stat text-xl">{price(p.price)}</p></Link></li>)}</ul>
          {res.length === 0 && <p className="mt-6 text-concrete">No match for “{q}”. Try a category or a material.</p>}</>}
      </div>
    </div>
  );
}

export function QuickView() {
  const slug = useStore((s) => s.quick); const set = useStore((s) => s.set); const add = useStore((s) => s.add);
  const p = slug ? bySlug(slug) : null; const [ci, setCi] = useState(0); const [size, setSize] = useState<number | undefined>();
  useEffect(() => { setCi(0); setSize(undefined); document.body.style.overflow = slug ? 'hidden' : ''; }, [slug]);
  if (!p) return null;
  const need = p.sizes.length > 0 && !size;
  return (
    <div className="fixed inset-0 z-[75] grid place-items-center p-4" role="dialog" aria-label={`Quick view ${p.name}`}>
      <div className="absolute inset-0 bg-asphalt/70" onClick={() => set({ quick: null })} />
      <div className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-auto bg-chalk md:grid-cols-2">
        <button aria-label="Close" onClick={() => set({ quick: null })} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center bg-chalk"><X size={18} /></button>
        <Photo p={p} colorIdx={ci} className="aspect-square md:aspect-auto md:min-h-[480px]" eager />
        <div className="p-6 md:p-8"><p className="label text-graphite">{p.brand} · {p.category}</p><h2 className="display mt-2 text-4xl">{p.name}</h2><p className="stat mt-2 text-3xl">{price(p.price)}</p><p className="mt-4 text-graphite">{p.desc}</p>
          <p className="label mt-6">Color — {p.colors[ci].name}</p><div className="mt-2 flex gap-2">{p.colors.map((c, i) => <button key={c.name} aria-label={c.name} onClick={() => setCi(i)} className={`h-8 w-8 rounded-full border ${i === ci ? 'ring-2 ring-asphalt ring-offset-2 ring-offset-chalk' : 'border-asphalt/30'}`} style={{ background: c.hex }} />)}</div>
          {p.sizes.length > 0 && <><p className="label mt-6">Size (EU)</p><div className="mt-2 flex flex-wrap gap-1.5">{p.sizes.map((s) => { const out = p.unavailable.includes(s); return <button key={s} disabled={out} onClick={() => setSize(s)} className={`stat h-10 min-w-11 border px-2 ${out ? 'cursor-not-allowed border-asphalt/15 text-asphalt/30 line-through' : size === s ? 'border-asphalt bg-asphalt text-volt' : 'border-asphalt/40 hover:border-asphalt'}`}>{s}</button>; })}</div></>}
          <button disabled={need} onClick={() => { add({ slug: p.slug, size, color: p.colors[ci].name, qty: 1 }); set({ quick: null }); }} className="btn btn-volt mt-6 w-full justify-center disabled:opacity-40">{need ? 'Select a size' : 'Add to bag'}</button>
          <Link href={`/product/${p.slug}/`} onClick={() => set({ quick: null })} className="label mt-4 inline-block underline">Full details</Link></div>
      </div>
    </div>
  );
}
