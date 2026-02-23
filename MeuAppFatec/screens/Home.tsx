import Constants from 'expo-constants';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// NOTA: Se a tua imagem tiver outro nome na pasta assets, muda aqui:
import logoFatec from '../assets/images/android-icon-monochrome.png';

export default function Home({ navigation }: any) {
  // Lista de nomes das telas (devem ser iguais aos nomes no App.tsx)
  const exercicios = [
    { id: 'Um', label: 'Exercício 1' },
    { id: 'Dois', label: 'Exercício 2' },
    { id: 'Tres', label: 'Exercício 3' },
    { id: 'Cinco', label: 'Exercício 5' },
    { id: 'Seis', label: 'Exercício 6' },
    { id: 'Dez', label: 'Exercício 10' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={logoFatec} style={styles.logo} />
      <Text style={styles.titulo}>LISTA DE EXERCÍCIOS</Text>
      
      <View style={styles.grid}>
        {exercicios.map((ex) => (
          <TouchableOpacity 
            key={ex.id} 
            style={styles.btn}
            onPress={() => navigation.navigate(ex.id)}
          >
            <Text style={styles.btnText}>{ex.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingTop: Constants.statusBarHeight + 20,
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingBottom: 30
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10,
    resizeMode: 'contain'
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15
  },
  btn: {
    backgroundColor: '#ffb300',
    width: '40%',
    padding: 20,
    alignItems: 'center',
    borderRadius: 8,
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
  btnText: {
    fontWeight: 'bold',
    color: '#000'
  }
});