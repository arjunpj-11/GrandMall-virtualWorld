import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '@/types'

interface CartStore {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'qty'>) => void
  removeItem: (pid: string) => void
  changeQty: (pid: string, delta: number) => void
  clearCart: () => void
  total: () => number
  count: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem(newItem) {
        set(state => {
          const existing = state.items.find(i => i.pid === newItem.pid)
          if (existing) {
            return {
              items: state.items.map(i =>
                i.pid === newItem.pid ? { ...i, qty: i.qty + 1 } : i
              ),
            }
          }
          return { items: [...state.items, { ...newItem, qty: 1 }] }
        })
      },

      removeItem(pid) {
        set(state => ({ items: state.items.filter(i => i.pid !== pid) }))
      },

      changeQty(pid, delta) {
        set(state => ({
          items: state.items
            .map(i => i.pid === pid ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
        }))
      },

      clearCart() { set({ items: [] }) },
      total() { return get().items.reduce((s, i) => s + i.price * i.qty, 0) },
      count() { return get().items.reduce((s, i) => s + i.qty, 0) },
    }),
    { name: 'grand-mall-cart' }
  )
)