// components/dashboard/forecastTable.jsx
import { StyleSheet, Text, View } from 'react-native';

export default function ForecastTable({ prediction }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Career Forecast</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Predicted Industry:</Text>
        <Text style={styles.value}>{prediction?.predicted_industry || 'Loading...'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Expected Income:</Text>
        <Text style={styles.value}>₱{prediction?.expected_income?.toLocaleString() || '...'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#C8102E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    fontFamily: 'FairDisplay',
    fontSize: 20,
    color: '#C8102E',
    marginBottom: 12,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontFamily: 'FairDisplay',
    color: '#333',
    fontSize: 16,
  },
  value: {
    fontFamily: 'FairDisplay',
    color: '#00A3E0',
    fontSize: 16,
  },
});
