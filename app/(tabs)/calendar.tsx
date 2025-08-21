import { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';

export default function CalendarScreen() {
  const [selectedStartDate, setSelectedStartDate] = useState<
    Date | undefined
  >();

  const onDateChange = (date: Date | undefined) => {
    setSelectedStartDate(date);
  };

  return (
    <View style={styles.container}>
      <CalendarPicker onDateChange={onDateChange} />
      <View>
        <Text>
          SELECTED DATE:
          {selectedStartDate ? selectedStartDate.toDateString() : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 24,
  },
});
