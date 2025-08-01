import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CustomModal = ({ visible, onClose, title, children }) => {
  return (
    <Modal transparent animationType="slide" visible={visible}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>
          <View>{children}</View>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    elevation: 5,
  },
  title: {
    fontFamily: 'FairDisplay',
    fontSize: 20,
    color: '#C8102E',
    marginBottom: 10,
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: '#C8102E',
    paddingVertical: 10,
    borderRadius: 6,
  },
  closeText: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
});

export default CustomModal;
