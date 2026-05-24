export interface MobileEnvironment {
  apiBaseUrl: string;
  wsBaseUrl: string;
}

const fallbackApiBaseUrl = 'http://10.0.2.2:4000/api/v1';
const fallbackWsBaseUrl = 'ws://10.0.2.2:4000/realtime';

export const env: MobileEnvironment = {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? fallbackApiBaseUrl,
  wsBaseUrl: process.env.EXPO_PUBLIC_WS_BASE_URL ?? fallbackWsBaseUrl,
};

