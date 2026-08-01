import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { apiClient } from '../api/client';

// 1. Define the shape of your context data
interface BootstrapContextType {
  bootstrapData: any; // You can replace 'any' with a specific Type/Interface later
}

// 2. Create the context
const BootstrapContext = createContext<BootstrapContextType | undefined>(undefined);

// 3. Create the Provider component
export const BootstrapProvider = ({ children }: { children: ReactNode }) => {
  const [bootstrapData, setBootstrapData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBootstrapData = async () => {
      try {
        const response = await apiClient.get('/api/content/v1/bootstrap');
        setBootstrapData(response.data?.data);
      } catch (error) {
        console.error('Bootstrap error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBootstrapData();
  }, []);

  // Display the loading spinner while fetching
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#C8102E" />
      </View>
    );
  }

  // Provide the fetched data to all children components
  return (
    <BootstrapContext.Provider value={{ bootstrapData }}>
      {children}
    </BootstrapContext.Provider>
  );
};

// 4. Create a custom hook for easy access
export const useBootstrap = () => {
  const context = useContext(BootstrapContext);
  if (!context) {
    throw new Error('useBootstrap must be used within a BootstrapProvider');
  }
  return context;
};

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});