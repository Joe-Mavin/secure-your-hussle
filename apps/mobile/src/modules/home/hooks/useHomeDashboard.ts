import { HomeServiceImpl } from '../services/homeService';

const homeService = new HomeServiceImpl();

export function useHomeDashboard() {
  return {
    actions: homeService.getActions(),
  };
}

