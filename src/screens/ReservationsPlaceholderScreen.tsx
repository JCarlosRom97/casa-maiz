import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
/**
 * Temporary placeholder screen for the Reservations feature.
 * Displayed while server-driven booking integration or native reservation flows are in development.
 */
export const ReservationsPlaceholderScreen = () => (
  <View style={styles.centered}>
    <Text style={styles.title}>Reservaciones</Text>
    <Text style={styles.sub}>Próximamente disponible.</Text>
  </View>
);

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold' },
  sub: { color: '#666', marginTop: 8 },
});