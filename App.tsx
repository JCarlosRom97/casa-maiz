import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { DynamicTabNavigator } from './src/navigation/DynamicTabNavigator';
import { QueryProvider } from './src/providers/QueryProvider';
import { CMSErrorBoundary } from './src/components/CMSErrorBoundary';
import { GlobalAlerts } from './src/components/GlobalAlerts';

// Import the new Provider and Hook
import { BootstrapProvider, useBootstrap } from './src/providers/BoostrapProvider';

/**
 * Inner component that consumes the context 
 * and handles the navigation and alerts.
 */
const AppNavigation = () => {

  const { bootstrapData } = useBootstrap();

  return (
    <NavigationContainer>
      <DynamicTabNavigator cmsNavigation={bootstrapData?.navigation || []} />
      <GlobalAlerts alerts={bootstrapData?.alerts || []} />
    </NavigationContainer>
  );
};

/**
 * Root component that sets up all global providers.
 */
export default function App() {
  return (
    <QueryProvider>
      <CMSErrorBoundary>
        {/* BootstrapProvider handles the fetch and the loading screen */}
        <BootstrapProvider>
          <AppNavigation />
        </BootstrapProvider>
      </CMSErrorBoundary>
    </QueryProvider>
  );
}