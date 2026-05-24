import type { StreamingRepository } from './streaming.repository.js';
import type { CreateLiveSessionInput, LiveSession } from './streaming.types.js';

export class StreamingService {
  constructor(private readonly repository: StreamingRepository) {}

  list(): Promise<LiveSession[]> {
    return this.repository.list();
  }

  create(input: CreateLiveSessionInput): Promise<LiveSession> {
    return this.repository.create(input);
  }
}

