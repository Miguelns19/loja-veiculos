import React, { useState } from 'react';
import { View, Button, StyleSheet, Text, Alert } from 'react-native';
import CustomInput from '../components/CustomInput';
import { authService } from '../service/authService';

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cargo, setCargo] = useState('');
  const [avatar, setAvatar] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha os campos obrigatórios');
      return;
    }

    setLoading(true);
    try {
      const userData = { nome, email, senha, cargo, avatar };
      const response = await authService.register(userData);
      
      Alert.alert('Sucesso', response.message, [
        { text: 'OK', onPress: () => navigation.navigate('Login') }
      ]);
      
      setNome('');
      setEmail('');
      setSenha('');
      setCargo('');
      setAvatar('');
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>
      
      <CustomInput
        placeholder="Nome *"
        value={nome}
        onChangeText={setNome}
      />
      
      <CustomInput
        placeholder="Email *"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <CustomInput
        placeholder="Senha *"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />
      
      <CustomInput
        placeholder="Cargo"
        value={cargo}
        onChangeText={setCargo}
      />
      
      <CustomInput
        placeholder="Avatar (nome do arquivo)"
        value={avatar}
        onChangeText={setAvatar}
      />
      
      <Button 
        title={loading ? 'Cadastrando...' : 'Cadastrar'} 
        onPress={handleRegister} 
        disabled={loading}
      />
      
      <View style={{ height: 12 }} />
      <Button 
        title="Entrar" 
        onPress={() => navigation.navigate('Login')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 12, textAlign: 'center' }
});