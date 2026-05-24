import type { DashboardAction } from '../types';

export interface HomeRepository {
  getActions(): DashboardAction[];
}

