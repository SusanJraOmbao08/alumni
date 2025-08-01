import axios from 'axios';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const Inbox = () => {
  const [messages, setMessages] = useState([]);
  const router = useRouter();

  useEffect(() => {
    axios.get('http://localhost:3000/api/messages/inbox/4') // Replace with logged-in user ID
      .then(res => setMessages(res.data))
      .catch(() => setMessages([]));
  }, []);

  const openThread = (messageId) => router.push(`/alumniAssociation/messaging/messageThread?id=${messageId}`);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontFamily: 'FairDisplayBold', color: '#C8102E' }}>Inbox</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openThread(item.id)}>
            <Text style={{ padding: 10, borderBottomWidth: 1 }}>
              From: {item.sender_name} — {item.subject}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Inbox;
