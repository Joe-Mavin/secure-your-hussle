import type { Request, RequestHandler, Response } from 'express';

import { asyncHandler } from '../../core/http/asyncHandler.js';
import { sendSuccess } from '../../core/http/responses.js';
import type { DiscoveryService } from './discovery.service.js';
import type { DiscoveryFilters } from './discovery.types.js';

export class DiscoveryController {
  constructor(private readonly discoveryService: DiscoveryService) {}

  list: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
    sendSuccess(res, await this.discoveryService.list(req.query as unknown as DiscoveryFilters));
  });
}

