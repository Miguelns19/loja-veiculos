import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { authService } from '../service/authService';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadUser = async () => {
      try {
        const isAuthenticated = await authService.isAuthenticated();
        
        if (!isAuthenticated) {
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
          return;
        }

        const userData = await authService.getCurrentUser();
        if (mounted) {
          setUser(userData);
        }
      } catch (error) {
        console.log('Erro ao obter usuário:', error.message);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadUser();

    return () => { mounted = false; };
  }, [navigation]);

  async function handleLogout() {
    try {
      await authService.logout();
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível sair.');
    }
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const displayName = user?.nome || user?.email || 'usuário';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo, {displayName}!</Text>
      <Text style={styles.subtitle}>Você está logado com sucesso.</Text>
      <View style={{ height: 12 }} />
      <Button title="Sair" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#555', textAlign: 'center' }
});