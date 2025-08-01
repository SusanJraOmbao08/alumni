import axios from 'axios';
import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';

const ComposeMessage = () => {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const sendMessage = async () => {
    try {
      await axios.post('http://localhost:3000/api/messages/send', {
        sender_id: 4, // logged-in user
        receiver_email: to,
        subject,
        body
      });
      Alert.alert('Message sent!');
      setTo('');
      setSubject('');
      setBody('');
    } catch (err) {
      Alert.alert('Failed to send message.');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontFamily: 'FairDisplayBold', color: '#C8102E' }}>Compose Message</Text>
      <TextInput placeholder="To (Email)" value={to} onChangeText={setTo} style={{ marginVertical: 10, borderBottomWidth: 1 }} />
      <TextInput placeholder="Subject" value={subject} onChangeText={setSubject} style={{ marginVertical: 10, borderBottomWidth: 1 }} />
      <TextInput
        placeholder="Message"
        value={body}
        onChangeText={setBody}
        multiline
        numberOfLines={5}
        style={{ borderWidth: 1, height: 100, textAlignVertical: 'top', marginBottom: 10 }}
      />
      <Button title="Send" color="#C8102E" onPress={sendMessage} />
    </View>
  );
};

export default ComposeMessage;
