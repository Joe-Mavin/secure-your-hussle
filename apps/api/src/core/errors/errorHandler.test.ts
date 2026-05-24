import type { Request, Response } from 'express';
import pino from 'pino';

import { ApiError } from './apiError.js';
import { errorHandler } from './errorHandler.js';

function createResponse() {
  const response = {
    statusCode: 200,
    body: undefined as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(body: unknown) {
      this.body = body;
      return this;
    },
  };
  return response;
}

describe('errorHandler', () => {
  it('returns structured API errors', () => {
    const response = createResponse();
    const handler = errorHandler(pino({ enabled: false }));

    handler(
      new ApiError(402, 'PAYMENT_FAILED', 'Unable to process request'),
      { path: '/payments' } as Request,
      response as unknown as Response,
      jest.fn(),
    );

    expect(response.statusCode).toBe(402);
    expect(response.body).toEqual({
      success: false,
      error: {
        code: 'PAYMENT_FAILED',
        message: 'Unable to process request',
        details: undefined,
      },
    });
  });
});

