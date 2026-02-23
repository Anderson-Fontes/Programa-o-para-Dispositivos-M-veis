import Constants from 'expo-constants';
import React from 'react';
import { Alert, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import logo from "../assets/images/android-icon-foreground.png";

export default function Cinco() {
  const handlePress = () => Alert.alert("Boa noite!"); // [cite: 100]

  // Componente reutilizável para os quadrantes
  const Quadrant = ({ bgColor }: { bgColor: string }) => (
    <View style={[styles.quadrant, { backgroundColor: bgColor }]}>
      <TouchableOpacity onPress={handlePress} style={styles.touchable}> 
        <Image source={logo} style={styles.image} resizeMode="contain" /> 
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Quadrant bgColor="lime" />
        <View style={styles.topRightContainer}>
          <Quadrant bgColor="teal" />
          <Quadrant bgColor="skyblue" />
        </View>
      </View>
      <View style={styles.bottom}>
        <Quadrant bgColor="salmon" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Constants.statusBarHeight },
  topContainer: { flex: 0.5, flexDirection: 'row' },
  topRightContainer: { flex: 0.5, flexDirection: 'column' },
  bottom: { flex: 0.5 },
  quadrant: { flex: 1, justifyContent: 'center', alignItems: 'center' }, // [cite: 105, 106]
  touchable: { flex: 1, width: '100%', justifyContent: 'center' },
  image: { width: 64, height: 64, alignSelf: 'center', flex: 1 } // [cite: 72, 73, 104]
});