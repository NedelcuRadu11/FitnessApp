import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [workouts, setWorkouts] = useState([]);
  const [historyWorkouts, setHistoryWorkouts] = useState([]);
  const [newWorkout, setNewWorkout] = useState({ name: '', duration: '', sessions: '' });

  const addWorkout = () => {
    if (newWorkout.name && newWorkout.duration && newWorkout.sessions) {
      const workoutToAdd = { ...newWorkout };
      setWorkouts([...workouts, workoutToAdd]);
      setHistoryWorkouts([...historyWorkouts, workoutToAdd]);
      setNewWorkout({ name: '', duration: '', sessions: '' });
    }
  };

  const deleteWorkout = (index) => {
    const updatedWorkouts = workouts.filter((_, i) => i !== index);
    setWorkouts(updatedWorkouts);
  };

  const ListHeader = () => (
    <View>
      <Text style={styles.title}>Workouts</Text>

      <TextInput
        placeholder="Workout Name"
        value={newWorkout.name}
        onChangeText={(text) => setNewWorkout({ ...newWorkout, name: text })}
        style={styles.input}
        placeholderTextColor="#666"
      />
      <TextInput
        placeholder="Duration (minutes)"
        value={newWorkout.duration}
        onChangeText={(text) => setNewWorkout({ ...newWorkout, duration: text })}
        keyboardType="numeric"
        style={styles.input}
        placeholderTextColor="#666"
      />
      <TextInput
        placeholder="Number of Sessions"
        value={newWorkout.sessions}
        onChangeText={(text) => setNewWorkout({ ...newWorkout, sessions: text })}
        keyboardType="numeric"
        style={styles.input}
        placeholderTextColor="#666"
      />
      <TouchableOpacity style={styles.addButton} onPress={addWorkout}>
        <Text style={styles.addButtonText}>Add Workout</Text>
      </TouchableOpacity>
    </View>
  );

  const ListFooter = () => (
    <View style={styles.navButtonsContainer}>
      <Button title="Workout History" onPress={() => navigation.navigate('WorkoutHistory', { workouts: historyWorkouts })} />
      <Button title="Step Counter" onPress={() => navigation.navigate('StepCounter')} />
      <Button title="Timer" onPress={() => navigation.navigate('Timer')} />
      <Button title="BMI Calculator" onPress={() => navigation.navigate('BMI')} />
      <Button title="Food Diary" onPress={() => navigation.navigate('Food Diary')} />
      <Button title="Water Intake" onPress={() => navigation.navigate('Water Intake')} />
      <Button title="Workout Calendar" onPress={() => navigation.navigate('Workout Calendar')} />
      <Button title="Breath Training" onPress={() => navigation.navigate('Breath Training')} />
      <Button title="Caloric Calculator" onPress={() => navigation.navigate('Caloric Calculator')} /> 
    </View>
  );

  return (
    <FlatList
      data={workouts}
      keyExtractor={(_, index) => index.toString()}
      ListHeaderComponent={ListHeader}
      ListFooterComponent={ListFooter}
      renderItem={({ item, index }) => (
        <View style={styles.workoutItem}>
          <Text style={styles.workoutText}>
            {item.name} - {item.duration} min - {item.sessions} sessions
          </Text>
          <TouchableOpacity style={styles.deleteButton} onPress={() => deleteWorkout(index)}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.emptyText}>No workouts added yet</Text>}
      contentContainerStyle={{ padding: 20, paddingBottom: 50 }}
    />
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 25,
    color: '#2c3e50',
    alignSelf: 'center',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 15,
    color: '#333',
  },
  addButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 25,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 18,
  },
  workoutItem: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  workoutText: {
    fontSize: 16,
    color: '#34495e',
    flexShrink: 1,
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  emptyText: {
    fontStyle: 'italic',
    color: '#95a5a6',
    textAlign: 'center',
    marginTop: 20,
  },
  navButtonsContainer: {
    flexDirection: 'column',
    gap: 10,
  },
});
