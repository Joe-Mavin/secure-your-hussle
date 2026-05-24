import { unwrapApiResponse } from '../../../core/utilities/apiResponse';
import type { StreamingApi } from '../api/streamingApi';
import { toLiveSession } from '../models/streamingModels';
import type { CreateLiveSessionInput, LiveSession } from '../types';

export interface StreamingRepository {
  list(): Promise<LiveSession[]>;
  create(input: CreateLiveSessionInput): Promise<LiveSession>;
}

export class StreamingRepositoryImpl implements StreamingRepository {
  constructor(private readonly api: StreamingApi) {}

  async list(): Promise<LiveSession[]> {
    return unwrapApiResponse(await this.api.list()).map(toLiveSession);
  }

  async create(input: CreateLiveSessionInput): Promise<LiveSession> {
    return toLiveSession(unwrapApiResponse(await this.api.create(input)));
  }
}

