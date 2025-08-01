import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Button, Platform, Text, View } from 'react-native';

export default function DatePickerInput({ label, date, onChange }) {
  const [showPicker, setShowPicker] = useState(false);

  const show = () => setShowPicker(true);

  return (
    <View style={{ marginBottom: 16 }}>
      {label && (
        <Text style={{ fontFamily: 'FairDisplay', fontSize: 14, marginBottom: 4 }}>
          {label}
        </Text>
      )}
      <Button title={date ? date.toDateString() : 'Select Date'} onPress={show} color="#00A3E0" />
      {showPicker && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setShowPicker(Platform.OS === 'ios');
            if (selectedDate) onChange(selectedDate);
          }}
        />
      )}
    </View>
  );
}
