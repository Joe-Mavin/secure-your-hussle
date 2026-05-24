export const ROUTES = {
  splash: 'Splash',
  login: 'Login',
  signUp: 'SignUp',
  profileSetup: 'ProfileSetup',
  home: 'Home',
  discovery: 'Discovery',
  chat: 'Chat',
  secureNavigation: 'SecureNavigation',
  payments: 'Payments',
  liveSessions: 'LiveSessions',
  settingsPrivacy: 'SettingsPrivacy',
  safetySos: 'SafetySos',
} as const;

export type AppRouteName = (typeof ROUTES)[keyof typeof ROUTES];

