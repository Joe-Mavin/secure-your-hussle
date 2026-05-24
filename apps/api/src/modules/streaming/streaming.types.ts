export interface LiveSession {
  id: string;
  hostAlias: string;
  priceCents: number;
  privacyMode: 'audio_first' | 'blurred_video' | 'video';
  status: 'scheduled' | 'live' | 'ended';
}

export interface CreateLiveSessionInput {
  hostId: string;
  priceCents: number;
  privacyMode: LiveSession['privacyMode'];
}

