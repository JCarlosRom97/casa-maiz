import React, { useEffect, useState } from 'react';
import { styles } from '../theme/Alerts';
import { AlertNavigationPaths, AlertAction } from '../types/enums';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RootNavigationProp } from '../types/navigation';

export interface CMSAlert {
  id: string;
  title: string;
  message: string;
  dismissible: boolean;
  image?: {
    thumbnailURL?: string;
  };
  trigger?: {
    delayMs?: number;
  };
  actions?: AlertAction[];
}

// 1. Individual component for each alert banner
const AlertBanner = ({ alert }: { alert: CMSAlert }) => {
  const [visible, setVisible] = useState(false);

  const navigation = useNavigation<RootNavigationProp>();

  useEffect(() => {
    // Read the delay from the JSON trigger config (e.g., 3000ms)
    const delay = alert.trigger?.delayMs || 0;
    
    // Show the alert after the specified delay
    const timer = setTimeout(() => {
      setVisible(true);
    }, delay);

    // Cleanup timer on unmount
    return () => clearTimeout(timer);
  }, [alert]);

  if (!visible) return null;

  return (
    <View style={styles.banner}>
      {/* Display thumbnail image if available in the payload */}
      {alert.image?.thumbnailURL && (
        <Image source={{ uri: alert.image.thumbnailURL }} style={styles.image} />
      )}
      
      <View style={styles.content}>
        <Text style={styles.title}>{alert.title}</Text>
        <Text style={styles.message}>{alert.message}</Text>
        
        {/* Render action buttons */}
        <View style={styles.actions}>
          {alert.actions?.map((action: AlertAction, index: number) => (
            <TouchableOpacity 
              key={index} 
              onPress={() => {
        
                navigation.navigate(AlertNavigationPaths[action.href]);
                setVisible(false); // Dismiss the alert after clicking an action
              }}
            >
              <Text style={styles.actionText}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Render close button if the alert is dismissible */}
      {alert.dismissible && (
        <TouchableOpacity onPress={() => setVisible(false)} style={styles.close}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// 2. Global wrapper component that maps through the alerts array
export const GlobalAlerts = ({ alerts }: { alerts: CMSAlert[] }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    // pointerEvents="box-none" ensures the container itself doesn't block touches to the screens behind it
    <View style={styles.container} pointerEvents="box-none">
      {alerts.map((alert) => (
        <AlertBanner key={alert.id} alert={alert} />
      ))}
    </View>
  );
};
