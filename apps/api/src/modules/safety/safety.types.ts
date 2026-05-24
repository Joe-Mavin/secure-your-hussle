export interface TrustedContact {
  id: string;
  alias: string;
  channel: 'sms' | 'email' | 'in_app';
  verified: boolean;
}

export interface SosEvent {
  id: string;
  status: 'active' | 'resolved';
  createdAt: string;
}

export interface TriggerSosInput {
  userId: string;
  message: string;
  includeLocation: boolean;
}

