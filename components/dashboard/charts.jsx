import { Dimensions, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const chartConfig = {
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(200, 16, 46, ${opacity})`, // red
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
};

const sampleData = {
  labels: ['2019', '2020', '2021', '2022', '2023'],
  datasets: [
    {
      data: [10, 25, 40, 30, 50], // Must be an array of numbers
      color: (opacity = 1) => `rgba(0, 163, 224, ${opacity})`, // sky blue
      strokeWidth: 2,
    },
  ],
  legend: ['Graduates by Year'],
};

export default function Charts() {
  return (
    <View style={{ padding: 16 }}>
      <Text
        style={{
          fontFamily: 'FairDisplayBold',
          fontSize: 18,
          marginBottom: 8,
          color: '#C8102E',
        }}
      >
        Alumni Growth
      </Text>

      <LineChart
        data={sampleData}
        width={screenWidth - 32}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={{ borderRadius: 12 }}
      />
    </View>
  );
}
