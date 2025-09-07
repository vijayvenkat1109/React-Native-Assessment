import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer({ message = "End of List" }) {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: '100%',
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d0eaff', // light color to match header
    borderTopWidth: 1,
    borderTopColor: '#b0dfff',
  },
  footerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});
