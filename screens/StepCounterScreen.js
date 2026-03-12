import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function StepCounterScreen() {
  const [steps, setSteps] = useState(0);

  const incrementSteps = () => {
    setSteps(steps + 100);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Step Counter</Text>
      <View style={styles.stepCircle}>
        <Text style={styles.stepCount}>{steps}</Text>
        <Text style={styles.stepLabel}>steps</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={incrementSteps} activeOpacity={0.7}>
        <Text style={styles.buttonText}>Add 100 Steps</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f2f6fc', 
    padding: 20,
  },
  title: { 
    fontSize: 32, 
    fontWeight: '700', 
    marginBottom: 40, 
    color: '#34495e',
  },
  stepCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#2980b9',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  stepCount: {
    fontSize: 56,
    fontWeight: '800',
    color: 'white',
  },
  stepLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 40,
    shadowColor: '#1e8449',
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 20,
  },
});
