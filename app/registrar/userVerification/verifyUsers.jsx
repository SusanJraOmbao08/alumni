import { useEffect, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function VerifyUsers() {
  const [users, setUsers] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  useEffect(() => {
    fetch('http://localhost:3000/api/unverified-users')
      .then(res => res.json())
      .then(setUsers)
      .catch(err => console.error('Fetch error:', err));
  }, []);

  const handleVerify = (id) => {
    fetch(`http://localhost:3000/api/verify-user/${id}`, { method: 'PUT' })
      .then(() => {
        setUsers(users.filter(user => user.id !== id));
      })
      .catch(err => console.error('Verification error:', err));
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      {/* Sidebar for Registrar */}
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="registrar" />

      <ScrollView style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Unverified Users</Text>

        {users.length === 0 ? (
          <Text style={styles.noUsers}>No unverified users found.</Text>
        ) : (
          users.map(user => (
            <View key={user.id} style={styles.card}>
              <Text style={styles.name}>{user.name} ({user.email})</Text>
              <Button title="Verify" color="#00A3E0" onPress={() => handleVerify(user.id)} />
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginLeft: 240,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  expanded: {
    marginLeft: 70,
  },
  header: {
    fontFamily: 'FairDisplay',
    fontSize: 22,
    color: '#C8102E',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 6,
    marginBottom: 12,
  },
  name: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#000',
    marginBottom: 6,
  },
  noUsers: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#666',
    marginTop: 20,
  },
});
