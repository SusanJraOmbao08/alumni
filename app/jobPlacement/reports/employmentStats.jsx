import axios from 'axios';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Charts from '../../../components/dashboard/charts';

export default function EmploymentStats() {
  const [summary, setSummary] = useState({ total: 0, employed: 0 });

  useEffect(() => {
    axios.get('http://localhost:3000/api/reports/employment-stats').then((res) => {
      setSummary(res.data);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employment Statistics</Text>
      <Text style={styles.stat}>Total Respondents: {summary.total}</Text>
      <Text style={styles.stat}>Employed: {summary.employed}</Text>
      <Charts />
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
    marginBottom: 12,
  },
  stat: {
    fontSize: 16,
    fontFamily: 'FairDisplay',
    marginBottom: 8,
  },
});
