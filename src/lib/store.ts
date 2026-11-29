import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
export type BagItem = { slug: string; size?: number; color: string; qty: number };
type S = {
  bag: BagItem[]; wishlist: string[]; recent: string[]; compare: string[]; hydrated: boolean;
  bagOpen: boolean; searchOpen: boolean; menuOpen: boolean; quick: string | null; toast: string | null;
  add: (i: BagItem) => void; setQty: (slug: string, size: number | undefined, color: string, qty: number) => void; remove: (slug: string, size: number | undefined, color: string) => void; clear: () => void;
  toggleWish: (s: string) => void; view: (s: string) => void; toggleCompare: (s: string) => void; setCompare: (c: string[]) => void;
  set: (p: Partial<S>) => void;
};
export const useStore = create<S>()(persist((set, get) => ({
  bag: [], wishlist: [], recent: [], compare: [], hydrated: false, bagOpen: false, searchOpen: false, menuOpen: false, quick: null, toast: null,
  add: (i) => { const b = [...get().bag]; const k = b.findIndex((x) => x.slug === i.slug && x.size === i.size && x.color === i.color); if (k >= 0) b[k] = { ...b[k], qty: Math.min(9, b[k].qty + i.qty) }; else b.push(i); set({ bag: b, bagOpen: true }); },
  setQty: (slug, size, color, qty) => set({ bag: get().bag.map((x) => (x.slug === slug && x.size === size && x.color === color ? { ...x, qty: Math.max(1, Math.min(9, qty)) } : x)) }),
  remove: (slug, size, color) => set({ bag: get().bag.filter((x) => !(x.slug === slug && x.size === size && x.color === color)) }),
  clear: () => set({ bag: [] }),
  toggleWish: (s) => { const w = get().wishlist; set({ wishlist: w.includes(s) ? w.filter((x) => x !== s) : [s, ...w] }); },
  view: (s) => set({ recent: [s, ...get().recent.filter((x) => x !== s)].slice(0, 10) }),
  toggleCompare: (s) => { const c = get().compare; set({ compare: c.includes(s) ? c.filter((x) => x !== s) : [...c, s].slice(-2) }); },
  setCompare: (compare) => set({ compare }),
  set: (p) => set(p),
}), { name: 'sole-dept', storage: createJSONStorage(() => localStorage), skipHydration: true, partialize: (s) => ({ bag: s.bag, wishlist: s.wishlist, recent: s.recent, compare: s.compare }), onRehydrateStorage: () => () => useStore.setState({ hydrated: true }) }));
