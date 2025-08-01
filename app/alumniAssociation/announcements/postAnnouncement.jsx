import axios from 'axios';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

const PostAnnouncement = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:3000/api/announcements', {
        title,
        content,
        posted_by: 4 // Replace this with actual logged-in user ID from context
      });
      Alert.alert('✅ Announcement posted!');
      setTitle('');
      setContent('');
    } catch (err) {
      Alert.alert('❌ Error posting announcement.');
    }
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="association" />

      <View style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Post New Announcement</Text>

        <TextInput
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          placeholderTextColor="#888"
        />

        <TextInput
          placeholder="Content"
          multiline
          numberOfLines={5}
          value={content}
          onChangeText={setContent}
          style={styles.textarea}
          placeholderTextColor="#888"
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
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
    marginBottom: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    paddingVertical: 8,
    fontFamily: 'FairDisplay',
    fontSize: 16,
    marginBottom: 16,
  },
  textarea: {
    borderWidth: 1,
    borderColor: '#999',
    height: 120,
    padding: 10,
    textAlignVertical: 'top',
    fontFamily: 'FairDisplay',
    fontSize: 16,
    marginBottom: 20,
    borderRadius: 6,
  },
  button: {
    backgroundColor: '#C8102E',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'FairDisplay',
    fontSize: 16,
  },
});

export default PostAnnouncement;
