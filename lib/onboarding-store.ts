"use client"

import { create } from "zustand"

export interface OnboardingData {
  businessName: string
  businessType: string
  location: string
  weeklyOrders: string
  currencies: string[]
  themeColor: string
  physicalStores: string
}

interface OnboardingStore {
  data: OnboardingData
  setData: (data: Partial<OnboardingData>) => void
  setField: (key: keyof OnboardingData, value: any) => void
  completed: boolean
  setCompleted: (completed: boolean) => void
  reset: () => void
}

const defaultData: OnboardingData = {
  businessName: "",
  businessType: "",
  location: "",
  weeklyOrders: "",
  currencies: [],
  themeColor: "#3b82f6",
  physicalStores: "",
}

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  data: defaultData,
  setData: (data) =>
    set((state) => ({ data: { ...state.data, ...data } })),
  setField: (key, value) =>
    set((state) => ({ data: { ...state.data, [key]: value } })),
  completed: false,
  setCompleted: (completed) => set({ completed }),
  reset: () => set({ data: defaultData, completed: false }),
}))
