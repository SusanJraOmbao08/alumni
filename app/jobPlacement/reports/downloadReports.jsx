import * as FileSystem from 'expo-file-system';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function DownloadReports() {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  const downloadFile = async () => {
    try {
      const uri = 'http://localhost:3000/api/reports/download';
      const fileUri = FileSystem.documentDirectory + 'report.csv';
      const { uri: downloaded } = await FileSystem.downloadAsync(uri, fileUri);
      Alert.alert('Report downloaded to', downloaded);
    } catch (err) {
      console.error('Download error:', err);
      Alert.alert('Download failed');
    }
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="jobPlacementOfficer" />

      <View style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Download Reports</Text>

        <TouchableOpacity style={styles.button} onPress={downloadFile}>
          <Text style={styles.buttonText}>Download CSV Report</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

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
    fontFamily: 'FairDisplay',
    fontSize: 24,
    color: '#C8102E',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#00A3E0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    width: 220,
  },
  buttonText: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#FFFFFF',
  },
});
