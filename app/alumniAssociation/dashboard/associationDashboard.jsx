import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Sidebar from '../../../components/common/sidebar';
import Charts from '../../../components/dashboard/charts';
import ForecastTable from '../../../components/dashboard/forecastTable';
import KPIBlock from '../../../components/dashboard/kpiBlock';

const AssociationDashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = () => setCollapsed(!collapsed);

  const [stats, setStats] = useState({
    growthRate: 0,
    alumniEngagement: 0,
    avgIncome: 0,
    mostActiveYear: 'N/A'
  });

  useEffect(() => {
    // You can plug in your fetch logic here
    setStats({
      growthRate: 38,
      alumniEngagement: 82,
      avgIncome: 42000,
      mostActiveYear: '2023'
    });
  }, []);

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="association" />
      
      <ScrollView style={[styles.container, collapsed && styles.expanded]}>
        <Text style={styles.header}>Alumni Association Dashboard</Text>

        <View style={styles.kpiRow}>
          <KPIBlock label="Growth Rate" value={`${stats.growthRate}%`} />
          <KPIBlock label="Engagement" value={`${stats.alumniEngagement}%`} />
          <KPIBlock label="Avg. Income" value={`₱${stats.avgIncome}`} />
          <KPIBlock label="Top Year" value={stats.mostActiveYear} />
        </View>

        <Charts />
        <ForecastTable />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginLeft: 240,
  },
  expanded: {
    marginLeft: 70,
  },
  header: {
    fontFamily: 'FairDisplay',
    fontSize: 24,
    color: '#C8102E',
    marginBottom: 16,
  },
  kpiRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
});

export default AssociationDashboard;
