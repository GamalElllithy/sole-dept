import { lazy, Suspense } from 'react';
import { Link } from '@/components/Link';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
const ShoeSceneLazy = lazy(() => import('./ShoeScene'));
const ShoeScene = (props: any) => <Suspense fallback={<div className="grid h-full place-items-center label">Loading 3D…</div>}><ShoeSceneLazy {...props} /></Suspense>;
const VARS = [['street', 'Street', '#2c2c2c'], ['beach', 'Beach', '#d9aaa8'], ['midnight', 'Midnight', '#1f8fc6']] as const;
export default function Hero() {
  const root = useRef<HTMLElement>(null); const [v, setV] = useState('street');
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hl > span', { yPercent: 110, duration: 1.1, stagger: 0.12, delay: sessionStorage.getItem('sd-intro') ? 0.25 : 2.7 })
      .from('.hero-fade', { opacity: 0, y: 24, duration: 0.8, stagger: 0.08 }, '-=0.6')
      .from('.hero-scene', { opacity: 0, scale: 0.85, rotate: -4, duration: 1.4 }, 0.3)
      .from('.hero-tag', { opacity: 0, x: -20, stagger: 0.1, duration: 0.6 }, '-=0.8');
  }, { scope: root });
  return (
    <section ref={root} className="relative overflow-hidden bg-concrete">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid min-h-[calc(100dvh-6.5rem)] max-w-[1600px] grid-rows-[auto_1fr_auto] px-4 pb-6 pt-8 md:px-8">
        <div className="flex items-start justify-between"><p className="hero-fade label">Collection 04 — Winter 26</p><p className="hero-fade label hidden md:block">Drag the shoe · 3D</p></div>
        <div className="relative my-4 grid items-center">
          <h1 className="display relative z-10 text-[clamp(3.2rem,11.5vw,12rem)] leading-[.84]">
            <span className="line-mask hl"><span>Not just</span></span><span className="line-mask hl"><span>a pair.</span></span>
            <span className="line-mask hl"><span className="text-asphalt/85"><span className="bg-volt px-[.08em]">A point</span></span></span><span className="line-mask hl"><span>of view.</span></span>
          </h1>
          <div className="hero-scene absolute inset-y-[-10%] right-[-12%] z-0 w-[85%] md:right-[-4%] md:w-[62%]">
            <div className="absolute inset-0"><ShoeScene variant={v} pointer /></div>
          </div>
          <div className="pointer-events-none absolute bottom-6 right-4 z-10 hidden gap-2 md:flex md:flex-col">
            {['Engineered mesh upper', 'Foam midsole · 290g', 'Grip rubber outsole'].map((t, i) => <span key={t} className="hero-tag label flex items-center gap-2 bg-asphalt px-3 py-2 text-chalk"><span className="stat text-volt">0{i + 1}</span>{t}</span>)}
          </div>
        </div>
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div className="hero-fade flex flex-wrap items-center gap-4"><Link href="/shop/" className="btn btn-dark">Explore the collection <ArrowUpRight size={16} /></Link><Link href="/product/lumen-01/" className="btn btn-ghost">Lumen 01 — $160</Link></div>
          <div className="hero-fade flex items-center gap-3"><span className="label">Colorway</span>{VARS.map(([k, n, h]) => <button key={k} onClick={() => setV(k)} aria-label={n} title={n} className={`h-7 w-7 rounded-full border-2 ${v === k ? 'ring-2 ring-asphalt ring-offset-2 ring-offset-concrete' : 'border-chalk'}`} style={{ background: h }} />)}</div>
        </div>
      </div>
    </section>
  );
}
