import React, { useState } from 'react';
import { View, Button, StyleSheet, Text, Alert } from 'react-native';
import CustomInput from '../components/CustomInput';
import { authService } from '../service/authService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.login(email, senha);
      
      Alert.alert('Sucesso', response.message);
      setEmail('');
      setSenha('');
      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Faça login</Text>
      
      <CustomInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <CustomInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />
      
      <Button 
        title={loading ? 'Entrando...' : 'Entrar'} 
        onPress={handleLogin} 
        disabled={loading}
      />
      
      <View style={{ height: 12 }} />
      <Button 
        title="Criar conta" 
        onPress={() => navigation.navigate('Register')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 12, textAlign: 'center' }
});