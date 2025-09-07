import React, { useState } from 'react';
import { View, Alert, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from 'react-native-paper';   // 👈 use Paper Input
import Header from '../../components/Header';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const validateEmail = (text) => /\S+@\S+\.\S+/.test(text);
  const isEmailValid = validateEmail(email);
  const isPasswordValid = password.length > 0;
  const isFormValid = isEmailValid && isPasswordValid;

  const handleLogin = () => {
    if (!isFormValid) {
      setShowErrors(true);
      Alert.alert('Invalid Input', 'Please enter a valid email and password.');
      return;
    }
    setShowErrors(false);
    Alert.alert('Login Info', `Email: ${email}\nPassword: ${password}`);
    navigation.navigate('Posts');
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.background}>
      <Header title="Login" />

      <View style={styles.topButtonContainer}>
        <TouchableOpacity
          style={styles.topButton}
          onPress={() => navigation.navigate('Counter')}
        >
          <Text style={styles.topButtonText}>Go to Counter</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome Back</Text>

          {/* Email */}
          <TextInput
            label="Email"
            mode="outlined"
            value={email}
            onChangeText={setEmail}
            error={showErrors && !isEmailValid}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            theme={{ colors: { primary: '#4facfe' } }}
          />

          {/* Password */}
          <TextInput
            label="Password"
            mode="outlined"
            value={password}
            secureTextEntry={!showPassword}
            onChangeText={setPassword}
            error={showErrors && !isPasswordValid}
            style={styles.input}
            right={
              <TextInput.Icon
                icon={showPassword ? 'eye' : 'eye-off'}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
            theme={{ colors: { primary: '#4facfe' } }}
          />

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.loginButton, !isFormValid && styles.loginButtonDisabled]}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#4facfe', '#00f2fe']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientButton}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 20 },
  card: {
    width: '85%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 22,
    padding: 28,
    alignItems: 'center',
    elevation: 10,
  },
  cardTitle: { fontSize: 28, fontWeight: '800', color: '#1e3c72', marginBottom: 24 },
  input: { width: '100%', marginBottom: 16, backgroundColor: 'white' },
  loginButton: { width: '90%', marginTop: 24 },
  gradientButton: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  loginButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  loginButtonDisabled: { opacity: 0.6 },
  topButtonContainer: { width: '100%', paddingHorizontal: 20, marginTop: 10, alignItems: 'flex-end' },
  topButton: { backgroundColor: '#4facfe', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 12 },
  topButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
