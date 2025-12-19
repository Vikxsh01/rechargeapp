import { create } from 'zustand'

export const useRechargeStore = create((set) => ({
  selectedNumber: '',
  selectedOperator: null,
  selectedPlan: null,
  rechargeType: 'mobile', // 'mobile' or 'dth'
  dthDetails: null,
  
  setNumber: (number) => set({ selectedNumber: number }),
  setOperator: (operator) => set({ selectedOperator: operator }),
  setPlan: (plan) => set({ selectedPlan: plan }),
  setRechargeType: (type) => set({ rechargeType: type }),
  setDTHDetails: (details) => set({ dthDetails: details }),
  reset: () => set({
    selectedNumber: '',
    selectedOperator: null,
    selectedPlan: null,
    dthDetails: null,
  }),
}))

