import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function ManageAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch('http://localhost:3000/api/announcements')
      .then(res => res.json())
      .then(setAnnouncements)
      .catch(err => console.error('Announcements error:', err));
  }, []);

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      {/* Sidebar for Registrar */}
      <Sidebar collapsed={collapsed} toggleCollapse={() => setCollapsed(!collapsed)} role="registrar" />

      <ScrollView style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Announcements</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/registrar/announcements/announcementForm')}
        >
          <Text style={styles.addButtonText}>+ Post New Announcement</Text>
        </TouchableOpacity>

        {announcements.map((a) => (
          <View key={a.id} style={styles.card}>
            <Text style={styles.title}>{a.title}</Text>
            <Text style={styles.content}>{a.content}</Text>
            <Text style={styles.meta}>Posted by: {a.posted_by_name}</Text>
          </View>
        ))}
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
    fontSize: 22,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#00A3E0',
    padding: 10,
    borderRadius: 6,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 6,
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
    marginBottom: 4,
  },
  content: {
    fontSize: 14,
    fontFamily: 'FairDisplay',
    color: '#000',
    marginBottom: 4,
  },
  meta: {
    fontSize: 12,
    fontFamily: 'FairDisplay',
    color: '#555',
  },
});
