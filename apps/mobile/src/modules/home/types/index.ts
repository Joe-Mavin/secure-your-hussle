import type { AppRouteName } from '../../../core/constants/routes';

export interface DashboardAction {
  label: string;
  route: AppRouteName;
  tone: 'primary' | 'danger' | 'neutral';
}
