import axios from 'axios';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function JobForm() {
  const [form, setForm] = useState({
    jobTitle: '',
    companyName: '',
    industry: '',
  });

  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:3000/api/jobs', form);
      Alert.alert('Job Posted Successfully');
      setForm({ jobTitle: '', companyName: '', industry: '' });
    } catch (err) {
      Alert.alert('Error posting job');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Job Posting</Text>
      {['jobTitle', 'companyName', 'industry'].map((field) => (
        <TextInput
          key={field}
          placeholder={field.replace(/([A-Z])/g, ' $1')}
          value={form[field]}
          onChangeText={(val) => setForm({ ...form, [field]: val })}
          style={styles.input}
        />
      ))}
      <Button title="Submit" onPress={handleSubmit} color="#C8102E" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  title: {
    fontFamily: 'FairDisplay',
    fontSize: 24,
    color: '#C8102E',
    marginBottom: 16,
  },
  input: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    marginBottom: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});
