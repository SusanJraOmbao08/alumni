import axios from 'axios';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';
import Charts from '../../../components/dashboard/charts';
import ForecastTable from '../../../components/dashboard/forecastTable';
import KPIBlock from '../../../components/dashboard/kpiBlock';

export default function PlacementDashboard() {
  const [stats, setStats] = useState({
    totalJobs: 0,
    employedAlumni: 0,
    avgSalary: 0,
    topIndustry: 'N/A',
  });

  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/reports/placement-stats');
        setStats(res.data);
      } catch (err) {
        console.error('Failed to fetch placement stats:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="jobPlacementOfficer" />

      <ScrollView style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Job Placement Dashboard</Text>

        <View style={styles.kpis}>
          <KPIBlock label="Total Job Posts" value={stats.totalJobs} />
          <KPIBlock label="Employed Alumni" value={stats.employedAlumni} />
          <KPIBlock label="Avg. Salary" value={`₱${stats.avgSalary}`} />
          <KPIBlock label="Top Industry" value={stats.topIndustry} />
        </View>

        <Charts />
        <ForecastTable />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginLeft: 240,
    backgroundColor: '#FFFFFF',
  },
  expanded: {
    marginLeft: 70,
  },
  header: {
    fontFamily: 'FairDisplay',
    fontSize: 26,
    color: '#C8102E',
    marginBottom: 20,
  },
  kpis: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
});
