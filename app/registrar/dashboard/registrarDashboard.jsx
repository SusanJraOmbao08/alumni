// app/registrar/dashboard/registrarDashboard.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import Sidebar from '../../../components/common/sidebar';
import Charts from '../../../components/dashboard/charts';
import KpiBlock from '../../../components/dashboard/kpiBlock';

export default function RegistrarDashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [user, setUser] = useState(null);
  const [kpis, setKpis] = useState({
    employmentRate: 0,
    avgIncome: 0,
    topIndustry: 'N/A',
  });

  const toggleCollapse = () => setCollapsed(!collapsed);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await AsyncStorage.getItem('user');
      if (userData) setUser(JSON.parse(userData));
    };

    const fetchKpi = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/registrar-kpi');
        const data = await res.json();
        setKpis(data);
      } catch (err) {
        console.error('KPI Fetch error:', err);
      }
    };

    loadUser();
    fetchKpi();
  }, []);

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
      <Sidebar collapsed={collapsed} toggleCollapse={toggleCollapse} role="registrar" />

      <ScrollView style={[styles.content, collapsed && styles.expandedContent]}>
        <Text style={styles.header}>
          Welcome, {user?.name || 'Registrar'}!
        </Text>

        <KpiBlock kpis={kpis} />
        <Charts title="Alumni by Department" apiEndpoint="/api/registrar/alumni-by-department" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    marginLeft: 240,
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  expandedContent: {
    marginLeft: 70,
  },
  header: {
    fontFamily: 'FairDisplay',
    fontSize: 24,
    color: '#C8102E',
    marginBottom: 16,
  },
});
