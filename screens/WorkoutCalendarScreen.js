import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function WorkoutCalendarScreen() {
  const [markedDates, setMarkedDates] = useState({});

  useEffect(() => {
    loadMarkedDates();
  }, []);

  const loadMarkedDates = async () => {
    try {
      const data = await AsyncStorage.getItem('workoutDates');
      if (data !== null) {
        setMarkedDates(JSON.parse(data));
      }
    } catch (error) {
      console.error('Failed to load workout dates:', error);
    }
  };

  const saveMarkedDates = async (dates) => {
    try {
      await AsyncStorage.setItem('workoutDates', JSON.stringify(dates));
    } catch (error) {
      console.error('Failed to save workout dates:', error);
    }
  };

  const toggleDate = (dateString) => {
    const updated = { ...markedDates };

    if (updated[dateString]) {
      delete updated[dateString]; 
    } else {
      updated[dateString] = {
        selected: true,
        selectedColor: '#27ae60', 
      };
    }

    setMarkedDates(updated);
    saveMarkedDates(updated);
  };

  return (
    <View style={styles.container}>
      <Calendar
        markedDates={markedDates}
        onDayPress={(day) => toggleDate(day.dateString)}
        theme={{
          selectedDayBackgroundColor: '#27ae60',
          todayTextColor: '#27ae60',
          arrowColor: '#2c3e50',
          dayTextColor: '#2c3e50',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
});
