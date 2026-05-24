import { useMutation } from '@tanstack/react-query';

import { container } from '../../../core/services/container';
import { useAuthStore } from '../state/authStore';
import type { LoginInput, RegisterInput } from '../types';

export function useAuth() {
  const { setTokens, clearSession } = useAuthStore();

  const login = useMutation({
    mutationFn: (input: LoginInput) => container.authService.login(input),
    onSuccess: (session) => setTokens(session.tokens, session.user),
  });

  const register = useMutation({
    mutationFn: (input: RegisterInput) => container.authService.register(input),
    onSuccess: (session) => setTokens(session.tokens, session.user),
  });

  const logout = useMutation({
    mutationFn: () => container.authService.logout(),
    onSettled: () => clearSession(),
  });

  return { login, register, logout };
}

