import axios from 'axios';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function SurveyHistory() {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const userId = 1; // 🔁 Replace with dynamic user ID (e.g., from context)
        const res = await axios.get(`http://192.168.8.42:3000/api/survey/${userId}/history`);
        setHistory(res.data || []);
      } catch (err) {
        console.error('Survey history fetch failed:', err.message);
      }
    };

    fetchHistory();
  }, []);

  return (
    <View style={styles.wrapper}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="alumni" />

      <View style={[styles.content, collapsed && styles.expandedContent]}>
        <Text style={styles.title}>Survey History</Text>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {history.length === 0 ? (
            <Text style={styles.empty}>No survey history found.</Text>
          ) : (
            history.map((item, index) => (
              <View key={index} style={styles.card}>
                <Text style={styles.cardTitle}>{item.job_title || 'No Title'}</Text>
                <Text style={styles.cardDetail}>Company: {item.company_name || 'N/A'}</Text>
                <Text style={styles.cardDetail}>Industry: {item.industry || 'N/A'}</Text>
                <Text style={styles.cardDetail}>Income: ₱{item.monthly_income || 0}</Text>
                <Text style={styles.cardDate}>Date: {new Date(item.created_at).toLocaleDateString()}</Text>
              </View>
            ))
          )}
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
    paddingBottom: 80,
  },
  title: {
    fontFamily: 'FairDisplay',
    fontSize: 24,
    color: '#C8102E',
    marginBottom: 20,
  },
  empty: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
    marginTop: 40,
  },
  card: {
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#00A3E0',
  },
  cardTitle: {
    fontFamily: 'FairDisplay',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C8102E',
    marginBottom: 4,
  },
  cardDetail: {
    fontFamily: 'FairDisplay',
    fontSize: 14,
    marginBottom: 2,
    color: '#333333',
  },
  cardDate: {
    fontFamily: 'FairDisplay',
    fontSize: 12,
    marginTop: 8,
    color: '#666666',
  },
});
