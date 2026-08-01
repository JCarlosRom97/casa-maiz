import { ApiErrorCode, ApiErrorPayload } from '../types/apiErrors';

export class ErrorAPI extends Error {
  public readonly statusCode: number;
  public readonly code: ApiErrorCode | string;
  public readonly details?: Record<string, unknown>;

  constructor({
    message,
    statusCode = 500,
    code = 'UNKNOWN_ERROR',
    details,
  }: ApiErrorPayload) {
    super(message);

    this.name = 'ErrorAPI';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;

    // 🔑 Mantiene la cadena de prototipos en TypeScript / Babel
    Object.setPrototypeOf(this, new.target.prototype);

  }
}