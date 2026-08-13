import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import client from '../api/client';
import authStore from '../store/auth';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('test2@example.com');
  const [motDePasse, setMotDePasse] = useState('motdepasse123');
  const [chargement, setChargement] = useState(false);

  const seConnecter = async () => {
    setChargement(true);
    try {
      const reponse = await client.post('/auth/login', { email, motDePasse });
      authStore.token = reponse.data.access_token;
      authStore.utilisateur = reponse.data.utilisateur;
      router.replace('/events');
    } catch (erreur) {
      Alert.alert('Connexion impossible', 'Vérifie ton email et ton mot de passe.');
    } finally {
      setChargement(false);
    }
  };

  return (
    <LinearGradient colors={['#13111C', '#1E1B2E']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>BILLETTERIE CI</Text>
          <Text style={styles.titre}>Bienvenue</Text>
          <Text style={styles.sousTitre}>Connecte-toi pour découvrir les événements</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholderTextColor="#6B6880"
          />

          <Text style={styles.label}>Mot de passe</Text>
          <TextInput
            style={styles.input}
            value={motDePasse}
            onChangeText={setMotDePasse}
            secureTextEntry
            placeholderTextColor="#6B6880"
          />

          <TouchableOpacity style={styles.bouton} onPress={seConnecter} disabled={chargement}>
            <Text style={styles.boutonTexte}>{chargement ? 'Connexion...' : 'Se connecter'}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  header: { marginBottom: 40 },
  eyebrow: { color: '#F5A623', fontSize: 13, fontWeight: '700', letterSpacing: 2, marginBottom: 12 },
  titre: { color: '#F5F0E8', fontSize: 34, fontWeight: '800', marginBottom: 8 },
  sousTitre: { color: '#9C98B0', fontSize: 15 },
  form: { gap: 6 },
  label: { color: '#9C98B0', fontSize: 13, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  input: {
    backgroundColor: '#211E30',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    color: '#F5F0E8',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2E2A42',
  },
  bouton: { backgroundColor: '#F5A623', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 28 },
  boutonTexte: { color: '#13111C', fontSize: 16, fontWeight: '700' },
});