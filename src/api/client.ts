import axios from 'axios';
import { Platform } from 'react-native';
import { BASE_URL, CONTRACT_VERSION } from '@env';
import { CMSResponseEnvelope, UnsupportedContractError } from '../types/cms';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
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

  console.log(envelope.contractVersion,  CONTRACT_VERSION);
  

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
      market: 'MX',
      audience: 'guest',
      appVersion: '1.0.0',
    };
  }
  
  return config;
});