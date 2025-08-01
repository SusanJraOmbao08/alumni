import axios from 'axios';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function JobListings() {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);
  const router = useRouter();

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios
      .get('http://192.168.8.42:3000/api/jobs')
      .then((res) => setJobs(res.data))
      .catch((err) => console.error('Fetch error:', err.message));
  }, []);

  return (
    <View style={styles.wrapper}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="alumni" />

      <View style={[styles.content, collapsed && styles.expandedContent]}>
        <Text style={styles.title}>Available Job Listings</Text>

        <FlatList
          data={jobs}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/alumni/jobApplication/jobDetails?jobId=${item.id}`)}
            >
              <Text style={styles.jobTitle}>{item.job_title}</Text>
              <Text style={styles.company}>{item.company_name}</Text>
              <Text style={styles.industry}>{item.industry}</Text>
            </TouchableOpacity>
          )}
        />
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
  title: {
    fontFamily: 'FairDisplay',
    fontSize: 24,
    color: '#C8102E',
    marginBottom: 20,
  },
  list: {
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  jobTitle: {
    fontFamily: 'FairDisplay',
    fontSize: 18,
    color: '#C8102E',
    marginBottom: 4,
  },
  company: {
    fontFamily: 'FairDisplay',
    fontSize: 15,
    color: '#00A3E0',
  },
  industry: {
    fontFamily: 'FairDisplay',
    fontSize: 13,
    color: '#555',
    marginTop: 4,
  },
});
