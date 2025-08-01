import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import Sidebar from '../../../components/common/sidebar';
import Charts from '../../../components/dashboard/charts';
import ForecastTable from '../../../components/dashboard/forecastTable';
import KpiBlock from '../../../components/dashboard/kpiBlock';

export default function AlumniDashboard() {
  const [kpis, setKpis] = useState({});
  const [chartData, setChartData] = useState([]);
  const [forecast, setForecast] = useState({});
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const res = await axios.get('http://192.168.8.42:3000/api/alumni/dashboard', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setKpis(res.data.kpis || {});
        setChartData(res.data.chartData || []);
        setForecast(res.data.forecast || {});
      } catch (err) {
        console.error('Dashboard fetch error:', err.message);
      }
    };
    fetchData();
  }, []);

  const contentLeftMargin = sidebarCollapsed ? 70 : 240;

  return (
    <View style={styles.wrapper}>
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        toggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        role="alumni"
      />

      {/* Main Content */}
      <View style={[styles.content, { marginLeft: contentLeftMargin }]}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Welcome, Alumni!</Text>

          <KpiBlock kpis={kpis} />
          <Charts data={chartData} />
          <ForecastTable prediction={forecast} />
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    height: '100%',
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  title: {
    fontFamily: 'FairDisplay',
    fontSize: 26,
    color: '#C8102E',
    marginBottom: 20,
  },
});
