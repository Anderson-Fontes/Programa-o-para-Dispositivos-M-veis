import Constants from 'expo-constants'; // [cite: 19]
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function Um() {
  return (
    <View style={styles.container}>
      <View style={styles.top} />
      <View style={styles.bottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column', // [cite: 15]
    paddingTop: Constants.statusBarHeight, // [cite: 27, 28, 29]
  },
  top: {
    flex: 0.5, // [cite: 17]
    backgroundColor: 'crimson', // [cite: 18]
  },
  bottom: {
    flex: 0.5, // [cite: 17]
    backgroundColor: 'salmon', // [cite: 18]
  }
});