export interface AnonymousProfile {
  id: string;
  alias: string;
  avatarUrl?: string;
  bio?: string;
  verificationLevel: string;
  reputationScore: number;
}

export interface ProfileUpdateInput {
  avatarUrl?: string;
  bio?: string;
}

