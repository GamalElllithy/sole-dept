import { Product, imgSrc } from '@/lib/data';
const CROPS = [
  { s: 1, o: '50% 50%' }, { s: 1.45, o: '25% 65%' }, { s: 2.1, o: '70% 40%' }, { s: 2.1, o: '20% 70%' }, { s: 2.6, o: '50% 50%' },
];
export const VIEW_LABELS = ['Hero', 'Profile', 'Detail A', 'Detail B', 'Texture'];
export function Photo({ p, view = 0, colorIdx = 0, className = '', eager = false }: { p: Product; view?: number; colorIdx?: number; className?: string; eager?: boolean }) {
  let src = imgSrc(p.img!);
  if (p.model3d) src = imgSrc(['lumen-street', 'lumen-beach', 'lumen-midnight'][colorIdx] ?? 'lumen-street');
  const c = CROPS[view] ?? CROPS[0];
  const focus = p.focus === 'center' ? '50% 50%' : '50% 50%';
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-concrete ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={p.name} loading={eager ? 'eager' : 'lazy'} draggable={false}
        className={`absolute inset-0 h-full w-full ${p.model3d ? 'object-contain p-[6%]' : 'object-cover'} transition-transform duration-700 ease-out`}
        style={{ transform: `scale(${c.s})`, transformOrigin: view === 0 ? focus : c.o }} />
    </div>
  );
}
