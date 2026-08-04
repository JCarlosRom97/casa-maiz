import React, { Component, ReactNode } from 'react';
import { styles } from '../theme/ErrorBoundary';
import { View, Text, TouchableOpacity } from 'react-native';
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
      // 1. Identification via instanceof or .name (preventing Babel/TS transpilation)
      const isContractError =
        error instanceof UnsupportedContractError ||
        error.name === 'UnsupportedContractError';

      const isApiError =
        error instanceof ErrorAPI ||
        error.name === 'ErrorAPI';

      // 2. Extract metadata based on the type of error received.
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

