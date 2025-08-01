import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);
  const router = useRouter();

  useEffect(() => {
    fetch('http://localhost:3000/api/events')
      .then(res => res.json())
      .then(setEvents)
      .catch(err => console.error('Event fetch error:', err));
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="association" />

      <View style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Manage Events</Text>

        {events.length === 0 ? (
          <Text style={styles.empty}>No events available.</Text>
        ) : (
          <FlatList
            data={events}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() =>
                  router.push(`/alumniAssociation/eventManagement/eventDetails?id=${item.id}`)
                }
                style={styles.eventItem}
              >
                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventDate}>{formatDate(item.date)}</Text>
              </TouchableOpacity>
            )}
          />
        )}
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
  header: {
    fontSize: 22,
    fontFamily: 'FairDisplayBold',
    color: '#C8102E',
    marginBottom: 16,
  },
  eventItem: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 18,
    fontFamily: 'FairDisplay',
    color: '#00A3E0',
    marginBottom: 4,
  },
  eventDate: {
    fontSize: 14,
    fontFamily: 'FairDisplay',
    color: '#555',
  },
  empty: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#777',
    marginTop: 20,
  },
});

export default ManageEvents;
