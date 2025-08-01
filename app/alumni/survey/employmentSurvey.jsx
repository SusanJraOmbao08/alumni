import axios from 'axios';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function EmploymentSurvey() {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);
  const router = useRouter();

  const [form, setForm] = useState({
    employment_status: '',
    job_title: '',
    company_name: '',
    industry: '',
    monthly_income: '',
    feedback: '',
  });

  const handleChange = (field, value) => setForm({ ...form, [field]: value });

  const handleSubmit = async () => {
    try {
      await axios.post('http://192.168.8.42:3000/api/survey/1', form); // Replace 1 with actual userId
      Alert.alert('Submitted', 'Survey sent!');
    } catch {
      Alert.alert('Error', 'Submission failed.');
    }
  };

  const handleCancel = () => router.back();

  return (
    <View style={styles.wrapper}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="alumni" />

      <View style={[styles.content, collapsed && styles.expandedContent]}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Employment Survey</Text>

          {Object.keys(form).map((field) => (
            <View key={field} style={styles.inputGroup}>
              <Text style={styles.label}>{field.replace(/_/g, ' ').toUpperCase()}</Text>
              <TextInput
                value={form[field]}
                onChangeText={(value) => handleChange(field, value)}
                style={styles.input}
                placeholder={`Enter ${field.replace(/_/g, ' ')}`}
                placeholderTextColor="#999"
              />
            </View>
          ))}

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    marginLeft: 240,
    padding: 24,
  },
  expandedContent: {
    marginLeft: 70,
  },
  scrollContainer: {
    paddingBottom: 100,
  },
  title: {
    fontFamily: 'FairDisplay',
    fontSize: 26,
    color: '#C8102E',
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'FairDisplay',
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#00A3E0',
    borderRadius: 6,
    padding: 12,
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#000',
    backgroundColor: '#F9F9F9',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    gap: 12,
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#C8102E',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#00A3E0',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
});
