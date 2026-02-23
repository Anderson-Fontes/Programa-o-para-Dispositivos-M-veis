import { Picker } from '@react-native-picker/picker'; // [cite: 194]
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Dez() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confSenha, setConfSenha] = useState('');
  const [tipo, setTipo] = useState('manager'); // [cite: 188]
  const [logado, setLogado] = useState(false);
  const [resultado, setResultado] = useState('');

  const handleCadastrar = () => {
    setResultado(`${email} - ${senha} - ${confSenha} - ${tipo} - ${logado ? 'sim' : 'não'}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.moldura}>
        <Text style={styles.titulo}>CADASTRO</Text>
        
        <Text style={styles.label}>E-mail</Text>
        <TextInput 
          style={styles.input} 
          autoCapitalize="none" // [cite: 147]
          autoComplete="email" // [cite: 148]
          autoCorrect={false} // [cite: 149]
          keyboardType="email-address" // [cite: 150]
          onChangeText={setEmail} 
        />
        
        <Text style={styles.label}>Senha</Text>
        <TextInput 
          style={styles.input} 
          secureTextEntry={true} // [cite: 152]
          maxLength={8} // [cite: 153]
          onChangeText={setSenha} 
        />

        <Text style={styles.label}>Confirmação da senha</Text>
        <TextInput 
          style={styles.input} 
          secureTextEntry={true} 
          maxLength={8} 
          onChangeText={setConfSenha} 
        />

        <Text style={styles.label}>Tipo de Usuário</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={tipo} onValueChange={(itemValue) => setTipo(itemValue)}>
            <Picker.Item label="Administrador" value="admin" />
            <Picker.Item label="Gestor" value="manager" />
            <Picker.Item label="Usuário" value="user" />
          </Picker>
        </View>

        <View style={styles.switchContainer}>
          <Text style={styles.label}>Manter-se conectado</Text>
          <Switch 
            value={logado} 
            onValueChange={setLogado}
            trackColor={{ false: "#e77878", true: "#94df83" }} // [cite: 213]
            thumbColor={logado ? "#47eb22" : "#ed1111"} // [cite: 216]
          />
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btn} onPress={handleCadastrar}><Text>Cadastrar</Text></TouchableOpacity>
          <TouchableOpacity style={styles.btn}><Text>Logar</Text></TouchableOpacity>
        </View>

        <Text style={styles.resultado}>{resultado}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center' }, // [cite: 139]
  moldura: { 
    borderWidth: 1, 
    borderColor: '#777', 
    maxWidth: 270, // [cite: 168]
    width: '100%', 
    padding: 15, 
    alignItems: 'center', // [cite: 168]
    backgroundColor: '#444' 
  },
  titulo: { color: 'yellow', fontWeight: 'bold', marginBottom: 15 },
  label: { color: 'white', alignSelf: 'flex-start', marginTop: 10 },
  input: { backgroundColor: 'white', width: '100%', padding: 5, marginTop: 5 },
  pickerContainer: { backgroundColor: 'white', width: '100%', marginTop: 5 },
  switchContainer: { flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-between', marginTop: 15 },
  btnRow: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: 20 },
  btn: { backgroundColor: 'orange', padding: 10, borderRadius: 5, width: '45%', alignItems: 'center' },
  resultado: { color: 'white', marginTop: 15, textAlign: 'center' }
});