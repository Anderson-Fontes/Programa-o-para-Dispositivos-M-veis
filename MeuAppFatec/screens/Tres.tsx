import Constants from 'expo-constants';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function Tres() {
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <View style={styles.topLeft} />
        <View style={styles.topRightContainer}>
          <View style={styles.topRightTop} />
          <View style={styles.topRightBottom} />
        </View>
      </View>
      <View style={styles.bottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Constants.statusBarHeight },
  topContainer: { flex: 0.5, flexDirection: 'row' },
  topLeft: { flex: 0.5, backgroundColor: 'lime' },
  topRightContainer: { flex: 0.5, flexDirection: 'column' },
  topRightTop: { flex: 0.5, backgroundColor: 'teal' }, // [cite: 49]
  topRightBottom: { flex: 0.5, backgroundColor: 'skyblue' }, // [cite: 49]
  bottom: { flex: 0.5, backgroundColor: 'salmon' }
});