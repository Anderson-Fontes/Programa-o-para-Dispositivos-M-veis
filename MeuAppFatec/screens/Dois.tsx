import Constants from 'expo-constants';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function Dois() {
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <View style={styles.topLeft} />
        <View style={styles.topRight} />
      </View>
      <View style={styles.bottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Constants.statusBarHeight },
  topContainer: { flex: 0.5, flexDirection: 'row' }, // [cite: 43]
  topLeft: { flex: 0.5, backgroundColor: 'lime' }, // [cite: 45, 46]
  topRight: { flex: 0.5, backgroundColor: 'aquamarine' }, // [cite: 45, 46]
  bottom: { flex: 0.5, backgroundColor: 'salmon' }
});