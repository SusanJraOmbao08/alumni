import { Picker, Text, View } from 'react-native';

export default function SelectDropdown({ label, selectedValue, onValueChange, options = [] }) {
  return (
    <View style={{ marginBottom: 16 }}>
      {label && (
        <Text style={{ fontFamily: 'FairDisplay', fontSize: 14, marginBottom: 4 }}>
          {label}
        </Text>
      )}
      <View style={{
        borderWidth: 1,
        borderColor: '#C8102E',
        borderRadius: 8,
        overflow: 'hidden',
      }}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          style={{
            fontSize: 16,
            fontFamily: 'FairDisplay',
            color: '#000',
            backgroundColor: '#fff',
          }}
        >
          {options.map((option, index) => (
            <Picker.Item key={index} label={option.label} value={option.value} />
          ))}
        </Picker>
      </View>
    </View>
  );
}
