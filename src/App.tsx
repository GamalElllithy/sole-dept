import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation, useParams, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/lib/store';
import { bySlug } from '@/lib/data';
import PageTransition from '@/components/PageTransition';
import { Announcement, Header, Footer, BagDrawer, SearchOverlay, QuickView } from '@/components/Chrome';
import Hero from '@/components/Hero';
import { Marquee, ShopByCategory, LatestDrop, Rotation, Culture, Essentials, RecentlyViewed } from '@/components/HomeSections';
import ShopClient from '@/components/ShopClient';
import ProductClient from '@/components/ProductClient';
import { DropPage, StoriesPage, FindPage, ComparePage, SizePage, WishlistPage, CheckoutPage } from '@/components/Pages';
gsap.registerPlugin(ScrollTrigger);

export let lenis: Lenis | null = null;

function Home() { return (<><Hero /><Marquee text="Find your next move" /><ShopByCategory /><LatestDrop /><Rotation /><Culture /><Marquee text="Sneaker culture" dark /><Essentials /><RecentlyViewed /></>); }
function Product() { const { slug } = useParams(); const p = slug ? bySlug(slug) : undefined; if (!p) return <Navigate to="/shop" replace />; return <ProductClient key={p.slug} p={p} />; }

function Intro({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; const tl = gsap.timeline({ onComplete: onDone });
    tl.from('.in-word', { yPercent: 110, duration: 0.7, stagger: 0.08, ease: 'power4.out' })
      .to('.in-bar', { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0.1)
      .to('.in-word', { yPercent: -110, duration: 0.5, ease: 'power3.in', stagger: 0.05 }, '+=0.15')
      .to(el, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '-=0.2');
    return () => { tl.kill(); };
  }, [onDone]);
  return <div ref={ref} className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-asphalt text-chalk"><div className="display flex gap-4 text-6xl md:text-9xl">{['SOLE', 'DEPT.'].map((w, i) => <span key={w} className="line-mask"><span className={`in-word ${i ? 'text-volt' : ''}`}>{w}</span></span>)}</div><div className="mt-8 h-1 w-48 bg-graphite"><div className="in-bar h-full origin-left scale-x-0 bg-volt" /></div></div>;
}

export default function App() {
  const loc = useLocation(); const [intro, setIntro] = useState(() => !sessionStorage.getItem('sd-intro'));
  useEffect(() => { useStore.persist.rehydrate(); }, []);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.1, smoothWheel: true }); lenis = l;
    l.on('scroll', ScrollTrigger.update); const tick = (t: number) => l.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null; };
  }, []);
  useEffect(() => { useStore.setState({ bagOpen: false, searchOpen: false, menuOpen: false, quick: null }); if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0); setTimeout(() => ScrollTrigger.refresh(), 300); }, [loc.pathname]);
  const bag = useStore((s) => s.bagOpen || s.searchOpen || s.menuOpen || s.quick !== null);
  useEffect(() => { if (bag) lenis?.stop(); else lenis?.start(); }, [bag]);
  const toast = useStore((s) => s.toast);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => useStore.setState({ toast: null }), 2200); return () => clearTimeout(t); }, [toast]);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const d = dot.current!; const xTo = gsap.quickTo(d, 'x', { duration: 0.25, ease: 'power3' }); const yTo = gsap.quickTo(d, 'y', { duration: 0.25, ease: 'power3' });
    let mag: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      xTo(e.clientX); yTo(e.clientY); d.style.opacity = '1';
      const t = (e.target as HTMLElement).closest('a,button,[role=button],input,select,label') as HTMLElement | null;
      d.dataset.hot = t ? '1' : '';
      const m = (e.target as HTMLElement).closest('.btn') as HTMLElement | null;
      if (mag && mag !== m) gsap.to(mag, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' });
      mag = m;
      if (m) { const r = m.getBoundingClientRect(); gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.3 }); }
    };
    window.addEventListener('pointermove', move); return () => window.removeEventListener('pointermove', move);
  }, []);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = () => { const h = document.documentElement; if (bar.current) bar.current.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; }; window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return (<>
    {intro && <Intro onDone={() => { sessionStorage.setItem('sd-intro', '1'); setIntro(false); }} />}
    <div ref={bar} className="fixed left-0 top-0 z-[150] h-[3px] w-full origin-left scale-x-0 bg-volt" />
    <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[300] hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt opacity-0 mix-blend-difference transition-[width,height] duration-200 data-[hot='1']:h-9 data-[hot='1']:w-9 [@media(hover:hover)_and_(pointer:fine)]:block" />
    <Announcement /><Header />
    <main>
      <Routes>
        <Route path="/" element={<Home />} /><Route path="/shop" element={<ShopClient />} /><Route path="/product/:slug" element={<Product />} />
        <Route path="/drop" element={<DropPage />} /><Route path="/stories" element={<StoriesPage />} /><Route path="/find-your-pair" element={<FindPage />} />
        <Route path="/compare" element={<ComparePage />} /><Route path="/size-guide" element={<SizePage />} /><Route path="/wishlist" element={<WishlistPage />} /><Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    <Footer /><BagDrawer /><SearchOverlay /><QuickView /><PageTransition />
    {toast && <div role="status" className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 bg-asphalt px-5 py-3 text-sm font-medium text-chalk shadow-xl"><span className="mr-2 inline-block h-2 w-2 bg-volt" />{toast}</div>}
  </>);
}
