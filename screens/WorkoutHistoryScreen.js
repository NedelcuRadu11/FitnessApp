import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function WorkoutHistoryScreen({ route }) {
  const { workouts } = route.params || { workouts: [] };

  const renderItem = ({ item }) => (
    <View style={styles.workoutItem}>
      <Text style={styles.workoutText}>
        {item.name} - {item.duration} min - {item.sessions} sessions
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout History</Text>
      {workouts.length === 0 ? (
        <Text style={styles.emptyText}>No workouts in history.</Text>
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, alignSelf: 'center' },
  workoutItem: {
    backgroundColor: '#f7f7f7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  workoutText: {
    fontSize: 16,
    color: '#333',
  },
  emptyText: {
    fontStyle: 'italic',
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
  },
});
