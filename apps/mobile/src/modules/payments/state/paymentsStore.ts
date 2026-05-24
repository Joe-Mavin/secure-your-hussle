import { create } from 'zustand';

interface PaymentsState {
  lastPaymentId: string | null;
  setLastPaymentId: (paymentId: string) => void;
}

export const usePaymentsStore = create<PaymentsState>((set) => ({
  lastPaymentId: null,
  setLastPaymentId: (paymentId) => set({ lastPaymentId: paymentId }),
}));

