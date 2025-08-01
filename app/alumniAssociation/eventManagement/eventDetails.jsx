import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

const EventDetails = () => {
  const { id } = useLocalSearchParams();  // Get event ID from URL
  const router = useRouter();
  const [event, setEvent] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  useEffect(() => {
    fetch(`http://localhost:3000/api/events/${id}`)
      .then(res => res.json())
      .then(data => setEvent(data))
      .catch(err => console.error('Fetch error:', err));
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!event) {
    return <Text style={{ padding: 20 }}>Loading event...</Text>;
  }

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="association" />

      <View style={[styles.container, collapsed && styles.expanded]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.date}>Date: {formatDate(event.date)}</Text>
        <Text style={styles.description}>{event.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginLeft: 240,
    backgroundColor: '#FFFFFF',
  },
  expanded: {
    marginLeft: 70,
  },
  title: {
    fontSize: 22,
    fontFamily: 'FairDisplayBold',
    color: '#C8102E',
    marginBottom: 12,
  },
  date: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    marginBottom: 12,
    color: '#555',
  },
  description: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#000',
    lineHeight: 22,
  },
  backButton: {
    marginBottom: 16,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#C8102E',
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  backText: {
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 14,
  },
});

export default EventDetails;
