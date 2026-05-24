import { useMutation, useQuery } from '@tanstack/react-query';

import { container } from '../../../core/services/container';
import { usePaymentsStore } from '../state/paymentsStore';
import type { InitiateMpesaPaymentInput } from '../types';

export function usePayments() {
  const lastPaymentId = usePaymentsStore((state) => state.lastPaymentId);
  const setLastPaymentId = usePaymentsStore((state) => state.setLastPaymentId);

  const initiate = useMutation({
    mutationFn: (input: InitiateMpesaPaymentInput) => container.paymentsService.initiatePayment(input),
    onSuccess: (payment) => setLastPaymentId(payment.paymentId),
  });

  const status = useQuery({
    queryKey: ['payment', lastPaymentId],
    queryFn: () => container.paymentsService.getStatus(lastPaymentId ?? ''),
    enabled: Boolean(lastPaymentId),
    refetchInterval: (query) => (query.state.data?.status === 'pending' ? 5000 : false),
  });

  return { initiate, status };
}

