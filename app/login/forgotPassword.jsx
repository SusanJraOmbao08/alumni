import axios from 'axios';
import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';

export default function ForgotPassword({ navigation }) {
  const [email, setEmail] = useState('');

  const handleReset = async () => {
    try {
      await axios.post('http://localhost:3000/api/forgot-password', { email });
      Alert.alert('Success', 'Check your email for reset instructions.');
    } catch (err) {
      Alert.alert('Error', 'Failed to send reset instructions.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password</Text>
      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        mode="outlined"
      />
      <Button mode="contained" onPress={handleReset} style={styles.button}>
        Send Reset Link
      </Button>
      <Button onPress={() => navigation.goBack()} style={styles.link}>
        Back to Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#FFFFFF' },
  title: { fontFamily: 'FairDisplay', fontSize: 24, color: '#C8102E', marginBottom: 20 },
  input: { marginBottom: 20 },
  button: { backgroundColor: '#C8102E' },
  link: { marginTop: 10, color: '#00A3E0', textAlign: 'center' },
});
