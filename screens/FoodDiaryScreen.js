import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SectionList,
  StyleSheet,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@food_diary_data';

export default function FoodDiaryScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [mealInput, setMealInput] = useState('');
  const [foodDiary, setFoodDiary] = useState({}); 

  const formatDate = (date) => date.toISOString().split('T')[0];

  useEffect(() => {
    const loadData = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        console.log('Loaded data from storage:', jsonValue);
        if (jsonValue != null) {
          setFoodDiary(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.error('Failed to load food diary.', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        const jsonValue = JSON.stringify(foodDiary);
        await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        console.log('Saved data to storage:', jsonValue);
      } catch (e) {
        console.error('Failed to save food diary.', e);
      }
    };
    saveData();
  }, [foodDiary]);

  const dateKey = formatDate(selectedDate);
  const mealsForDay = foodDiary[dateKey] || [];

  const addMeal = () => {
    if (mealInput.trim() === '') return;

    const newMeal = {
      id: Date.now().toString(),
      meal: mealInput.trim(),
    };

    setFoodDiary((prev) => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), newMeal],
    }));
    setMealInput('');
  };

  const deleteMeal = (date, id) => {
    setFoodDiary((prev) => ({
      ...prev,
      [date]: prev[date].filter((item) => item.id !== id),
    }));
  };

  const onChangeDate = (event, selected) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selected) {
      setSelectedDate(selected);
    }
  };

  const sections = Object.keys(foodDiary)
    .sort((a, b) => (a < b ? 1 : -1))
    .map((date) => ({
      title: date,
      data: foodDiary[date],
    }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Food Diary</Text>

      <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateButton}>
        <Text style={styles.dateButtonText}>Selected Date: {dateKey}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          onChange={onChangeDate}
          maximumDate={new Date()}
        />
      )}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add food or meal..."
          value={mealInput}
          onChangeText={setMealInput}
        />
        <TouchableOpacity style={styles.addButton} onPress={addMeal}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {sections.length === 0 ? (
        <Text style={styles.noMealsText}>No meals added yet.</Text>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderSectionHeader={({ section: { title } }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionHeaderText}>{title}</Text>
            </View>
          )}
          renderItem={({ item, section }) => (
            <View style={styles.mealItem}>
              <Text style={styles.mealText}>{item.meal}</Text>
              <TouchableOpacity
                onPress={() => deleteMeal(section.title, item.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteButtonText}>X</Text>
              </TouchableOpacity>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9fafb' },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#34495e',
    marginBottom: 25,
    alignSelf: 'center',
  },
  dateButton: {
    backgroundColor: '#2980b9',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignSelf: 'center',
    marginBottom: 20,
  },
  dateButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    height: 50,
  },
  addButton: {
    backgroundColor: '#27ae60',
    marginLeft: 10,
    borderRadius: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  noMealsText: {
    fontStyle: 'italic',
    color: '#95a5a6',
    textAlign: 'center',
    marginTop: 40,
  },
  sectionHeader: {
    backgroundColor: '#ecf0f1',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  sectionHeaderText: {
    fontWeight: '700',
    fontSize: 18,
    color: '#2c3e50',
  },
  mealItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 12,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  mealText: {
    fontSize: 16,
    color: '#34495e',
    flexShrink: 1,
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
});
