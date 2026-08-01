// src/components/CMSErrorBoundary.tsx
import React, { Component, ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { UnsupportedContractError } from '../errors/UnsopportedContractError';
import { ErrorAPI } from '../errors/ErrorAPI';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class CMSErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log exception for telemetry / crashlytics
    console.warn('CMSErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    const { hasError, error } = this.state;

    if (hasError && error) {
      // 1. Identificación por instanceof o por .name (prevención de transpilación Babel/TS)
      const isContractError =
        error instanceof UnsupportedContractError ||
        error.name === 'UnsupportedContractError';

      const isApiError =
        error instanceof ErrorAPI ||
        error.name === 'ErrorAPI';

      // 2. Extraer metadatos según la clase de error recibida
      let title = 'Something went wrong';
      let message = error.message || 'An unexpected error occurred.';
      let codeBadge: string | null = null;

      if (isContractError) {
        const receivedVersion =
          (error as UnsupportedContractError).receivedVersion ?? 'unknown';
        
        title = 'Unsupported Content Contract';
        message = `Contract version '${receivedVersion}' is incompatible with this application version.`;
        codeBadge = 'CONTRACT_VERSION_MISMATCH';
      } else if (isApiError) {
        const apiErr = error as ErrorAPI;
        
        title = `API Error (${apiErr.statusCode})`;
        message = apiErr.message;
        codeBadge = typeof apiErr.code === 'string' ? apiErr.code : 'API_FAILURE';
      }

      return (
        <View style={styles.container}>
          <Text style={styles.icon}>⚠️</Text>
          
          {codeBadge && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{codeBadge}</Text>
            </View>
          )}

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity style={styles.button} onPress={this.handleReset}>
            <Text style={styles.buttonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#000000',
  },
  icon: {
    fontSize: 40,
    marginBottom: 8,
  },
  badge: {
    backgroundColor: '#27272A',
    borderColor: '#3F3F46',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 12,
  },
  badgeText: {
    color: '#E4E4E7',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Platform',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF4D4D',
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: '#A1A1AA',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#333333',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});