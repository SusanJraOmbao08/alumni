import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await AsyncStorage.removeItem('user');
        await AsyncStorage.removeItem('userToken');
        router.replace('/login/loginScreen'); // Correct redirect
      } catch (err) {
        console.error('Logout error:', err.message);
      }
    };

    performLogout();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.message}>Logging out...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  message: {
    fontSize: 18,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
  },
});
