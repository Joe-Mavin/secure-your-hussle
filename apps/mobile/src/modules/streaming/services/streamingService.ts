import type { StreamingRepository } from '../repository/streamingRepository';
import type { CreateLiveSessionInput, LiveSession } from '../types';

export interface StreamingService {
  listSessions(): Promise<LiveSession[]>;
  createSession(input: CreateLiveSessionInput): Promise<LiveSession>;
}

export class StreamingServiceImpl implements StreamingService {
  constructor(private readonly repository: StreamingRepository) {}

  listSessions(): Promise<LiveSession[]> {
    return this.repository.list();
  }

  createSession(input: CreateLiveSessionInput): Promise<LiveSession> {
    return this.repository.create(input);
  }
}

