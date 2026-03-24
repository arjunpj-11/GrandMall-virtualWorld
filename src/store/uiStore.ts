import { create } from 'zustand'

interface UIStore {
  shopOpen: boolean
  cartPanelOpen: boolean
  checkoutOpen: boolean
  successOpen: boolean
  nearBuildingId: string | null
  setShopOpen: (v: boolean) => void
  setCartPanelOpen: (v: boolean) => void
  setCheckoutOpen: (v: boolean) => void
  setSuccessOpen: (v: boolean) => void
  setNearBuildingId: (id: string | null) => void
}

export const useUIStore = create<UIStore>(set => ({
  shopOpen: false,
  cartPanelOpen: false,
  checkoutOpen: false,
  successOpen: false,
  nearBuildingId: null,
  setShopOpen: v => set({ shopOpen: v }),
  setCartPanelOpen: v => set({ cartPanelOpen: v }),
  setCheckoutOpen: v => set({ checkoutOpen: v }),
  setSuccessOpen: v => set({ successOpen: v }),
  setNearBuildingId: id => set({ nearBuildingId: id }),
}))