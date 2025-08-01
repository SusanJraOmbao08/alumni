import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function AnnouncementForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    const user = JSON.parse(await AsyncStorage.getItem('user'));
    if (!title || !content) {
      return Alert.alert('Please fill out all fields.');
    }

    fetch('http://localhost:3000/api/announcements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        content,
        posted_by: user.id,
      }),
    })
      .then(res => res.json())
      .then(() => {
        Alert.alert('Announcement posted');
        router.back();
      })
      .catch(err => {
        console.error('Post error:', err);
        Alert.alert('Failed to post announcement');
      });
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={() => setCollapsed(!collapsed)} role="registrar" />

      <View style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>New Announcement</Text>

        <TextInput
          style={styles.input}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={[styles.input, { height: 120 }]}
          placeholder="Content"
          value={content}
          onChangeText={setContent}
          multiline
        />

        <TouchableOpacity style={styles.postButton} onPress={handleSubmit}>
          <Text style={styles.postText}>Post Announcement</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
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
    fontSize: 22,
    fontFamily: 'FairDisplay',
    color: '#C8102E',
    marginBottom: 16,
  },
  input: {
    borderColor: '#CCC',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    marginBottom: 16,
    fontFamily: 'FairDisplay',
    backgroundColor: '#F5F5F5',
  },
  postButton: {
    backgroundColor: '#C8102E',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  postText: {
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    borderColor: '#C8102E',
    borderWidth: 1,
  },
  cancelText: {
    color: '#C8102E',
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
});
