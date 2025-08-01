import axios from 'axios';
import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  useEffect(() => {
    axios.get('http://localhost:3000/api/jobs')
      .then((res) => setJobs(res.data))
      .catch((err) => console.error('Job fetch error:', err));
  }, []);

  const archiveJob = (id) => {
    axios.delete(`http://localhost:3000/api/jobs/${id}`)
      .then(() => {
        setJobs((prev) => prev.filter((job) => job.id !== id));
      })
      .catch((err) => console.error('Archive error:', err));
  };

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="jobPlacementOfficer" />

      {/* Main Content */}
      <View style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Manage Job Postings</Text>

        {jobs.length === 0 ? (
          <Text style={styles.empty}>No job postings available.</Text>
        ) : (
          <FlatList
            data={jobs}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 30 }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.jobTitle}>{item.job_title}</Text>
                  <Text style={styles.companyName}>{item.company_name}</Text>
                  <Text style={styles.industry}>{item.industry}</Text>
                </View>
                <Button title="Archive" onPress={() => archiveJob(item.id)} color="#C8102E" />
              </View>
            )}
          />
        )}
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
    fontFamily: 'FairDisplay',
    fontSize: 24,
    color: '#C8102E',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    marginBottom: 14,
    elevation: 1,
  },
  jobTitle: {
    fontFamily: 'FairDisplay',
    fontSize: 18,
    color: '#00A3E0',
    marginBottom: 4,
  },
  companyName: {
    fontFamily: 'FairDisplay',
    fontSize: 15,
    color: '#000000',
    marginBottom: 2,
  },
  industry: {
    fontFamily: 'FairDisplay',
    fontSize: 13,
    color: '#555',
  },
  empty: {
    fontFamily: 'FairDisplay',
    fontSize: 16,
    color: '#777',
    marginTop: 20,
  },
});
