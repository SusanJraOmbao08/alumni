import axios from 'axios';
import { useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

const EditProfile = ({ userId }) => {
  const [form, setForm] = useState({});

  useEffect(() => {
    axios.get(`http://192.168.8.42:3000/api/alumni/${userId}`)
      .then(res => setForm(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  const handleChange = (field, value) => setForm({ ...form, [field]: value });

  const handleSubmit = () => {
    axios.put(`http://localhost:3000/api/alumni/${userId}`, form)
      .then(() => Alert.alert('Success', 'Profile updated!'))
      .catch(() => Alert.alert('Error', 'Update failed.'));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Profile</Text>
      {['first_name', 'middle_name', 'last_name', 'birthdate', 'sex', 'contact_number', 'address'].map(field => (
        <TextInput
          key={field}
          placeholder={field.replace(/_/g, ' ').toUpperCase()}
          value={form[field]}
          onChangeText={value => handleChange(field, value)}
          style={styles.input}
        />
      ))}
      <Button title="Update" color="#C8102E" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  header: {
    fontFamily: 'FairDisplay',
    fontSize: 20,
    color: '#C8102E',
    marginBottom: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#00A3E0',
    marginBottom: 15,
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
});

export default EditProfile;
