// Códigos de error de negocio o estándar
export type ApiErrorCode =
  | 'UNSUPPORTED_CONTRACT'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'INTERNAL_SERVER_ERROR'
  | 'NETWORK_ERROR'
  | 'UNKNOWN_ERROR';

export interface ApiErrorPayload {
  message: string;
  statusCode?: number;
  code?: ApiErrorCode | string;
  details?: Record<string, unknown>;
}