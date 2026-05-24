import { create } from 'zustand';

interface MessagingState {
  activeRoomId: string | null;
  setActiveRoomId: (roomId: string) => void;
}

export const useMessagingStore = create<MessagingState>((set) => ({
  activeRoomId: null,
  setActiveRoomId: (roomId) => set({ activeRoomId: roomId }),
}));

