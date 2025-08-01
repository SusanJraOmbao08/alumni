import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

const JobDetails = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [job, setJob] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapse = () => setCollapsed(!collapsed);

  useEffect(() => {
    if (!id || Array.isArray(id)) {
      setJob('invalid');
      return;
    }

    fetch(`http://192.168.8.42:3000/api/jobs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(setJob)
      .catch((err) => {
        console.error('Failed to fetch job:', err);
        setJob('not_found');
      });
  }, [id]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (job === 'invalid') {
    return <Text style={{ padding: 20 }}>Invalid job ID.</Text>;
  }

  if (job === 'not_found') {
    return <Text style={{ padding: 20 }}>Job not found.</Text>;
  }

  if (!job) {
    return <Text style={{ padding: 20 }}>Loading job details...</Text>;
  }

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="alumni" />

      <View style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.title}>{job.job_title}</Text>

        <Text style={styles.label}>
          Company: <Text style={styles.value}>{job.company_name}</Text>
        </Text>
        <Text style={styles.label}>
          Industry: <Text style={styles.value}>{job.industry}</Text>
        </Text>
        <Text style={styles.label}>
          Status: <Text style={styles.value}>{job.employment_status}</Text>
        </Text>
        <Text style={styles.label}>
          Start Date: <Text style={styles.value}>{formatDate(job.start_date)}</Text>
        </Text>

        {job.end_date && (
          <Text style={styles.label}>
            End Date: <Text style={styles.value}>{formatDate(job.end_date)}</Text>
          </Text>
        )}

        <View style={{ marginTop: 24 }}>
          <Button title="Back to Jobs" color="#C8102E" onPress={() => router.back()} />
        </View>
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
  title: {
    fontSize: 24,
    fontFamily: 'FairDisplayBold',
    color: '#C8102E',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontFamily: 'FairDisplay',
    color: '#333',
    marginBottom: 10,
  },
  value: {
    color: '#00A3E0',
  },
});

export default JobDetails;
