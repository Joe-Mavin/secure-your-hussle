import { create } from 'zustand';

interface StreamingState {
  privacyMode: 'audio_first' | 'blurred_video' | 'video';
  setPrivacyMode: (privacyMode: StreamingState['privacyMode']) => void;
}

export const useStreamingStore = create<StreamingState>((set) => ({
  privacyMode: 'audio_first',
  setPrivacyMode: (privacyMode) => set({ privacyMode }),
}));

