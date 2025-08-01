import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

import Loader from '../../../components/common/loader';
import Sidebar from '../../../components/common/sidebar';

export default function ViewProfile() {
  const [collapsed, setCollapsed] = useState(false);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  const toggleCollapse = () => setCollapsed(!collapsed);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = await AsyncStorage.getItem('user');
        const parsedUser = JSON.parse(user);
        const userId = parsedUser?.id;

        if (!userId) throw new Error('User ID not found in session');

        const res = await axios.get(`http://192.168.8.42:3000/api/alumni/${userId}/profile`);

        if (!res.data || Object.keys(res.data).length === 0) {
          setError('No profile found.');
        } else {
          setProfile(res.data);
        }
      } catch (err) {
        console.error('Profile fetch error:', err.message);
        setError('Failed to load profile. Please try again.');
      }
    };

    fetchProfile();
  }, []);

  if (!profile && !error) return <Loader />;

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="alumni" />

      <ScrollView style={[styles.content, collapsed && styles.expandedContent]}>
        <Text style={styles.title}>Alumni Profile</Text>

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <>
            <View style={styles.row}>
              <Text style={styles.label}>Name:</Text>
              <Text style={styles.value}>
                {profile.first_name} {profile.middle_name} {profile.last_name}
              </Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Birthdate:</Text>
              <Text style={styles.value}>{profile.birthdate}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Sex:</Text>
              <Text style={styles.value}>{profile.sex}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Contact Number:</Text>
              <Text style={styles.value}>{profile.contact_number}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Address:</Text>
              <Text style={styles.value}>{profile.address}</Text>
            </View>

            <View style={styles.buttonContainer}>
              <Button
                title="Edit Profile"
                color="#00A3E0"
                onPress={() => router.push('/alumni/profile/editProfile')}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    marginLeft: 240,
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  expandedContent: {
    marginLeft: 70,
  },
  title: {
    fontSize: 24,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
    marginBottom: 20,
  },
  error: {
    fontSize: 16,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
    marginTop: 40,
  },
  row: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontFamily: 'FairDisplay',
    color: '#000000',
  },
  value: {
    fontSize: 16,
    fontFamily: 'FairDisplay',
    color: '#00A3E0',
  },
  buttonContainer: {
    marginTop: 30,
    width: 160,
  },
});
