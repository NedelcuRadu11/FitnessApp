import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function WaterIntakeScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [waterData, setWaterData] = useState({}); 
  const STORAGE_KEY = '@water_intake_data';

  const formatDate = (date) => date.toISOString().split('T')[0];
  const dateKey = formatDate(selectedDate);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedData !== null) {
          setWaterData(JSON.parse(savedData));
        }
      } catch (error) {
        console.log('Error loading water data:', error);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(waterData));
      } catch (error) {
        console.log('Error saving water data:', error);
      }
    };
    saveData();
  }, [waterData]);

  const addWater = (amount) => {
    setWaterData(prev => ({
      ...prev,
      [dateKey]: (prev[dateKey] || 0) + amount,
    }));
  };

  const history = Object.entries(waterData)
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, amount]) => ({ date, amount }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Water Intake Tracker</Text>
      <Text style={styles.currentDate}>Date: {dateKey}</Text>
      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.button} onPress={() => addWater(250)}>
          <Text style={styles.buttonText}>+250 ml</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => addWater(500)}>
          <Text style={styles.buttonText}>+500 ml</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.totalText}>
        Total water drank today: {waterData[dateKey] || 0} ml
      </Text>

      <Text style={styles.historyTitle}>History</Text>
      {history.length === 0 ? (
        <Text style={styles.noHistory}>No water intake recorded yet.</Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.date}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              <Text style={styles.historyDate}>{item.date}</Text>
              <Text style={styles.historyAmount}>{item.amount} ml</Text>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f4f8' },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 20, alignSelf: 'center', color: '#2c3e50' },
  currentDate: { fontSize: 18, marginBottom: 20, alignSelf: 'center', color: '#34495e' },
  buttonsRow: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginBottom: 20 },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  buttonText: { color: 'white', fontWeight: '600', fontSize: 18 },
  totalText: { fontSize: 20, fontWeight: '600', marginBottom: 30, textAlign: 'center', color: '#2980b9' },
  historyTitle: { fontSize: 24, fontWeight: '700', marginBottom: 10, color: '#34495e' },
  noHistory: { fontStyle: 'italic', color: '#95a5a6', textAlign: 'center', marginTop: 20 },
  historyItem: {
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  historyDate: { fontSize: 16, color: '#34495e' },
  historyAmount: { fontSize: 16, fontWeight: '700', color: '#27ae60' },
});
