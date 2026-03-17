import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function IncidentPanel({ visible }: any) {
  if (!visible) return null;

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>🚨 Emergency Alert Sent</Text>
      <Text>Responders have been notified.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});