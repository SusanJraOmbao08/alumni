import { StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function KpiBlock({ kpis, label, value }) {
  // If `kpis` is passed (used by alumni dashboard), render 3 KPI cards
  if (kpis) {
    const cards = [
      { label: 'Employment Rate', value: `${kpis.employmentRate ?? 0}%` },
      { label: 'Avg. Monthly Income', value: `₱${kpis.avgIncome ?? 0}` },
      { label: 'Most Common Industry', value: kpis.topIndustry ?? 'N/A' },
    ];

    return (
      <View style={styles.container}>
        {cards.map((item, idx) => (
          <Card key={idx} style={styles.card}>
            <Card.Content>
              <Text style={styles.value}>{item.value}</Text>
              <Text style={styles.label}>{item.label}</Text>
            </Card.Content>
          </Card>
        ))}
      </View>
    );
  }

  // If `label` and `value` are passed (used by registrar dashboard), render single block
  return (
    <Card style={styles.singleCard}>
      <Card.Content>
        <Text style={styles.value}>{value ?? '—'}</Text>
        <Text style={styles.label}>{label}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 10,
    elevation: 2,
  },
  singleCard: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
    elevation: 2,
    marginBottom: 12,
  },
  value: {
    fontFamily: 'FairDisplay',
    fontSize: 20,
    color: '#C8102E',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: '#333',
  },
});
