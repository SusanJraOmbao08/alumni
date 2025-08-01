import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function AlumniRow({ alumni, onPress }) {
  return (
    <TouchableOpacity style={styles.row} onPress={() => onPress(alumni)}>
      <Text style={styles.name}>{alumni.first_name} {alumni.last_name}</Text>
      <Text style={styles.contact}>{alumni.contact_number}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    marginBottom: 10,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
  },
  contact: {
    fontSize: 14,
    fontFamily: 'FairDisplay',
    color: '#00A3E0',
  },
});
