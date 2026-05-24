import { ROUTES } from '../../../core/constants/routes';
import type { DashboardAction } from '../types';

export interface HomeService {
  getActions(): DashboardAction[];
}

export class HomeServiceImpl implements HomeService {
  getActions(): DashboardAction[] {
    return [
      { label: 'Browse', route: ROUTES.discovery, tone: 'neutral' },
      { label: 'Encrypted chat', route: ROUTES.chat, tone: 'primary' },
      { label: 'Share route', route: ROUTES.secureNavigation, tone: 'neutral' },
      { label: 'Payments', route: ROUTES.payments, tone: 'neutral' },
      { label: 'Live sessions', route: ROUTES.liveSessions, tone: 'neutral' },
      { label: 'Privacy', route: ROUTES.settingsPrivacy, tone: 'neutral' },
      { label: 'SOS', route: ROUTES.safetySos, tone: 'danger' },
    ];
  }
}

