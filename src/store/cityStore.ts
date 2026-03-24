import { create } from 'zustand'
import type { City, Building } from '@/types'

interface CityStore {
  cities: City[]
  activeCity: City | null
  activeBuilding: Building | null
  isLoadingCity: boolean
  setCities: (cities: City[]) => void
  setActiveCity: (city: City | null) => void
  setActiveBuilding: (building: Building | null) => void
  setLoading: (v: boolean) => void
}

export const useCityStore = create<CityStore>(set => ({
  cities: [],
  activeCity: null,
  activeBuilding: null,
  isLoadingCity: false,
  setCities: cities => set({ cities }),
  setActiveCity: city => set({ activeCity: city }),
  setActiveBuilding: building => set({ activeBuilding: building }),
  setLoading: v => set({ isLoadingCity: v }),
}))