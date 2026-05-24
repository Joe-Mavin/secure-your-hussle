import * as Location from 'expo-location';
import { useMutation } from '@tanstack/react-query';

import { container } from '../../../core/services/container';
import { useSecureNavigationStore } from '../state/navigationStore';

export function useSecureRoute() {
  const setLastToken = useSecureNavigationStore((state) => state.setLastToken);

  const createShare = useMutation({
    mutationFn: async () => {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        throw new Error('Location permission is required for temporary sharing.');
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      return container.navigationService.createTemporaryRouteShare({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
        precisionMeters: 200,
        expiresInMinutes: 30,
      });
    },
    onSuccess: (share) => setLastToken(share.token),
  });

  return { createShare };
}

