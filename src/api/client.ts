import axios from 'axios';
import { Platform } from 'react-native';
import { BASE_URL, CONTRACT_VERSION, MARKET, AUDIENCE, APP_VERSION } from '@env';
import { CMSResponseEnvelope } from '../types/cms';
import { UnsupportedContractError } from '../errors/UnsopportedContractError';

const TIMEOUT = 10000; 

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
});

/**
 * Validates that the payload contains the expected contract version (1.1).
 * Extracts and returns the core data payload if valid.
 */
export const validateContractEnvelope = <T>(
  envelope: CMSResponseEnvelope<T>
): T => {
  if (!envelope || typeof envelope !== 'object') {
    throw new Error('Malformed API response: Expected a valid response envelope.');
  }

  if (envelope.contractVersion !== CONTRACT_VERSION) {
    throw new UnsupportedContractError(envelope.contractVersion ?? 'unknown');
  }

  return envelope.data;
};

// Request Interceptor: Inyecta los parámetros globales de contexto
apiClient.interceptors.request.use((config) => {
  if (config.url?.includes('/api/content/v1/')) {
    config.params = {
      ...config.params,
      platform: Platform.OS === 'ios' ? 'ios' : 'android',
      market: MARKET,
      audience: AUDIENCE,
      appVersion: APP_VERSION,
    };
  }
  
  return config;
});