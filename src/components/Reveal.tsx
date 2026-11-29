import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger, useGSAP);
/** Fades/slides children marked with [data-r] in as they enter the viewport. */
export function Reveal({ children, className = '', stagger = 0.08 }: { children: React.ReactNode; className?: string; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.batch(ref.current!.querySelectorAll('[data-r]'), { start: 'top 90%', once: true, onEnter: (els) => gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger }) });
      gsap.set(ref.current!.querySelectorAll('[data-r]'), { opacity: 0 });
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
export function Counter({ to, suffix = '', label }: { to: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => { const o = { v: 0 }; ScrollTrigger.create({ trigger: ref.current, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: () => { if (ref.current) ref.current.textContent = Math.round(o.v).toLocaleString() + suffix; } }) }); }, { scope: ref });
  return <div><span ref={ref} className="stat block text-6xl md:text-8xl">0</span><span className="label text-graphite">{label}</span></div>;
}
