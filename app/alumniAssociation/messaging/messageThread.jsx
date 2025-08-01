import axios from 'axios';
import { useSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, ScrollView, Text, TextInput, View } from 'react-native';

const MessageThread = () => {
  const { id } = useSearchParams();
  const [thread, setThread] = useState([]);
  const [reply, setReply] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:3000/api/messages/thread/${id}`)
      .then(res => setThread(res.data));
  }, [id]);

  const sendReply = async () => {
    await axios.post(`http://localhost:3000/api/messages/reply/${id}`, {
      sender_id: 4,
      body: reply
    });
    setReply('');
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <ScrollView>
        {thread.map((msg, index) => (
          <Text key={index} style={{ marginBottom: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>{msg.sender_name}:</Text> {msg.body}
          </Text>
        ))}
      </ScrollView>
      <TextInput
        placeholder="Reply..."
        value={reply}
        onChangeText={setReply}
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />
      <Button title="Reply" color="#C8102E" onPress={sendReply} />
    </View>
  );
};

export default MessageThread;
