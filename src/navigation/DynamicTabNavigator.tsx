import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { MenuScreen } from '../screens/MenuScreen';
import { ReservationsPlaceholderScreen } from '../screens/ReservationsPlaceholderScreen';
import { PrivacyScreen } from '../screens/PrivacyScreen';
import { resolveDestination } from './DestinationResolver';
import { CMSNavigationData } from '../types/dynamicTab';

const Tab = createBottomTabNavigator();

/**
 * Component registry mapping route keys to their screen implementations.
 * Decouples CMS dynamic route declarations from direct component imports.
 */
const componentMap: Record<string, React.ComponentType<any>> = {
  Home: HomeScreen,
  Menu: MenuScreen,
  Reservations: ReservationsPlaceholderScreen,
  Privacy: PrivacyScreen,
};

interface DynamicTabNavigatorProps {
  cmsNavigation?: CMSNavigationData;
}

/**
 * Dynamically constructs bottom tab navigation based on remote CMS payload definitions.
 * Filters out invalid or unsupported routes gracefully to maintain navigation integrity.
 */
export const DynamicTabNavigator: React.FC<DynamicTabNavigatorProps> = ({
  cmsNavigation,
}) => {
  const navItems = cmsNavigation?.items || [];

  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#C8102E' }}>
      {navItems.map((item, index) => {
        const resolved = resolveDestination(item.destination?.path);

        // Omit items that cannot be safely resolved to internal application screens
        if (resolved.type !== 'internal' || !resolved.routeName) return null;

        const TargetComponent = componentMap[resolved.routeName];
        if (!TargetComponent) return null;

        return (
          <Tab.Screen
            key={item.destination?.key || index}
            name={resolved.routeName}
            component={TargetComponent}
            initialParams={resolved.params} // Passes route-level CMS metadata (e.g., privacy key)
            options={{
              tabBarLabel: item.label,
              title: item.label,
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
};