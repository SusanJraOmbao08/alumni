import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';
import AlumniDetailsModal from './alumniDetailsModal';

export default function ViewAlumniList() {
  const [alumni, setAlumni] = useState([]);
  const [selected, setSelected] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  useEffect(() => {
    fetch('http://localhost:3000/api/registrar/alumni-list')
      .then(res => res.json())
      .then(setAlumni)
      .catch(err => console.error('Alumni fetch error:', err));
  }, []);

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      {/* Sidebar for Registrar */}
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="registrar" />

      <ScrollView style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Registered Alumni</Text>

        {alumni.map((a) => (
          <TouchableOpacity
            key={a.id}
            style={styles.card}
            onPress={() => setSelected(a)}
          >
            <Text style={styles.name}>{a.first_name} {a.last_name}</Text>
            <Text style={styles.detail}>{a.contact_number}</Text>
          </TouchableOpacity>
        ))}

        {selected && (
  <AlumniDetailsModal
    visible={true}
    onClose={() => setSelected(null)}
    alumni={selected}
  />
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
    fontSize: 22,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
    marginBottom: 20,
  },
  card: {
    padding: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontFamily: 'FairDisplay',
    color: '#00A3E0',
  },
  detail: {
    fontSize: 14,
    fontFamily: 'FairDisplay',
    color: '#000',
  },
});
