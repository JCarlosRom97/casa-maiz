import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { DynamicTabNavigator } from './src/navigation/DynamicTabNavigator';
import { apiClient } from './src/api/client';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { QueryProvider } from './src/providers/QueryProvider';
import { CMSErrorBoundary } from './src/components/CMSErrorBoundary';


export default function App() {
  const [bootstrapData, setBootstrapData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBootstrapData = async () => {
      try {
        const response = await apiClient.get('/api/content/v1/bootstrap');
        setBootstrapData(response.data?.data)
      } catch (error) {
        console.error('Bootstrap error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBootstrapData();
  }, []);


  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#C8102E" />
      </View>
    );
  }

  return (
    <QueryProvider>
      <CMSErrorBoundary>
        <NavigationContainer>
          <DynamicTabNavigator cmsNavigation={bootstrapData?.navigation || []} />
        </NavigationContainer>
      </CMSErrorBoundary>
    </QueryProvider>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});