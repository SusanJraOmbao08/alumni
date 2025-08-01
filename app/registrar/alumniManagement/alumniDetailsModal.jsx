import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

export default function AlumniDetailsModal({ visible, onClose, alumni }) {
  if (!alumni) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Alumni Details</Text>
          <Text style={styles.label}>Name: <Text style={styles.value}>{alumni.first_name} {alumni.middle_name} {alumni.last_name}</Text></Text>
          <Text style={styles.label}>Birthdate: <Text style={styles.value}>{alumni.birthdate}</Text></Text>
          <Text style={styles.label}>Sex: <Text style={styles.value}>{alumni.sex}</Text></Text>
          <Text style={styles.label}>Contact: <Text style={styles.value}>{alumni.contact_number}</Text></Text>
          <Text style={styles.label}>Address: <Text style={styles.value}>{alumni.address}</Text></Text>

          <Pressable onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 10,
  },
  title: {
    fontSize: 22,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontFamily: 'FairDisplay',
    color: '#000',
    marginBottom: 6,
  },
  value: {
    color: '#00A3E0',
  },
  button: {
    marginTop: 24,
    backgroundColor: '#C8102E',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
});
