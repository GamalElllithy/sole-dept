import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
export default function PageTransition() {
  const ref = useRef<HTMLDivElement>(null); const first = useRef(true); const path = useLocation().pathname;
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (first.current) { first.current = false; return; }
    gsap.fromTo(el, { yPercent: 0, display: 'block' }, { yPercent: -100, duration: 0.75, ease: 'power4.inOut', onComplete: () => { gsap.set(el, { display: 'none' }); } });
  }, [path]);
  return <div ref={ref} aria-hidden style={{ display: 'none' }} className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-asphalt"><span className="display text-5xl text-volt">SOLE DEPT.</span></div>;
}
