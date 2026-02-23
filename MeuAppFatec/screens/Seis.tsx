import Constants from 'expo-constants';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Seis() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [resultado, setResultado] = useState('');

  return (
    <View style={styles.container}>
      <Text>Nome</Text>
      <TextInput style={styles.input} onChangeText={setNome} value={nome} />
      
      <Text>Idade</Text>
      <TextInput 
        style={styles.input} 
        onChangeText={setIdade} 
        value={idade} 
        keyboardType="numeric" // [cite: 116, 127]
      />
      
      <TouchableOpacity style={styles.btn} onPress={() => setResultado(`${nome} - ${idade}`)}>
        <Text style={styles.btnText}>SALVAR</Text>
      </TouchableOpacity>

      {resultado !== '' && <Text style={styles.resultado}>{resultado}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Constants.statusBarHeight, padding: 20 },
  input: { borderWidth: 1, padding: 8, marginBottom: 15 },
  btn: { backgroundColor: 'orange', padding: 10, alignItems: 'center' },
  btnText: { fontWeight: 'bold' },
  resultado: { marginTop: 20, textAlign: 'center' }
});