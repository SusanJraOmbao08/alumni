import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
  if (!email || !password) return Alert.alert('Please enter both email and password.');

  try {
    const res = await fetch('http://192.168.8.42:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');

    const routeMap = {
      alumni: '/alumni/dashboard/alumniDashboard',
      registrar: '/registrar/dashboard/registrarDashboard',
      jobPlacementOfficer: '/jobPlacement/dashboard/placementDashboard',
      alumniAssociationOfficer: '/alumniAssociation/dashboard/associationDashboard'
    };

    const roleRoute = routeMap[data.role_name];
    if (roleRoute) {
      router.replace(roleRoute);
    } else {
      Alert.alert('Unknown role. Cannot proceed.');
    }

  } catch (err) {
    Alert.alert('Login error', err.message);
  }
};


  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="school-outline" size={70} color="#C8102E" />
      </View>

      <Text style={styles.title}>Alumni Tracking System</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Enter your email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter your password"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#999"
        />
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/login/forgotPassword')}>
        <Text style={styles.forgotText}>Forgot password?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontFamily: 'FairDisplayBold',
    fontSize: 28,
    color: '#C8102E',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    fontFamily: 'FairDisplay',
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    fontFamily: 'FairDisplay',
    borderColor: '#CCC',
    borderWidth: 1.2,
    color: '#000',
  },
  loginButton: {
    backgroundColor: '#C8102E',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  loginText: {
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 16,
    letterSpacing: 1,
  },
  forgotText: {
    fontFamily: 'FairDisplay',
    fontSize: 14,
    color: '#00A3E0',
    textAlign: 'center',
    marginTop: 18,
  },
});
