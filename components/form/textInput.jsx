import { Text, TextInput, View } from 'react-native';

export default function FormTextInput({ label, value, onChangeText, placeholder, secureTextEntry = false }) {
  return (
    <View style={{ marginBottom: 16 }}>
      {label && (
        <Text style={{ fontFamily: 'FairDisplay', fontSize: 14, marginBottom: 4 }}>
          {label}
        </Text>
      )}
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: '#C8102E',
          borderRadius: 8,
          padding: 10,
          fontSize: 16,
          fontFamily: 'FairDisplay',
          backgroundColor: '#fff',
        }}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}
