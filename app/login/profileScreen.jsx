import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

export default function ProfileScreen() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = await AsyncStorage.getItem('userToken');
      const res = await axios.get('http://localhost:3000/api/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data.user);
    };
    fetchProfile();
  }, []);

  if (!user) return null;

  return (
    <View style={styles.container}>
      <Image source={{ uri: `http://localhost:3000/uploads/${user.photo}` }} style={styles.avatar} />
      <Text style={styles.name}>{user.name}</Text>
      <Text>Email: {user.email}</Text>
      <Text>Department: {user.department_id}</Text>
      <Text>Role: {user.role_id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
  name: { fontFamily: 'FairDisplay', fontSize: 22, color: '#C8102E', marginBottom: 10 },
});
