import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

const difficulties = [
  { label: 'Easy', time: 10 },
  { label: 'Medium', time: 30 },
  { label: 'Hard', time: 45 },
  { label: 'Expert', time: 60 },
  { label: 'Athlete', time: 120 },
];

export default function BreathHoldTrainingScreen() {
  const [selected, setSelected] = useState(null);
  const [remainingTime, setRemainingTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning && remainingTime > 0) {
      timerRef.current = setTimeout(() => {
        setRemainingTime((prev) => prev - 1);
      }, 1000);
    } else if (remainingTime === 0 && isRunning) {
      setIsRunning(false);
    }
    return () => clearTimeout(timerRef.current);
  }, [remainingTime, isRunning]);

  const onSelectDifficulty = (difficulty) => {
    setSelected(difficulty);
    setRemainingTime(difficulty.time);
    setIsRunning(false); 
  };

  const startTimer = () => {
    if (selected) {
      setRemainingTime(selected.time);
      setIsRunning(true);
    }
  };

  const progress = selected ? ((selected.time - remainingTime) / selected.time) * 100 : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Breath Hold Training</Text>

      <View style={styles.difficultyContainer}>
        {difficulties.map((d) => (
          <TouchableOpacity
            key={d.label}
            style={[
              styles.difficultyButton,
              selected?.label === d.label && styles.selectedButton,
            ]}
            onPress={() => onSelectDifficulty(d)}
            disabled={isRunning}
          >
            <Text style={styles.buttonText}>{d.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.timerContainer}>
        <AnimatedCircularProgress
          size={250}
          width={15}
          fill={progress}
          tintColor="#3498db"
          backgroundColor="#ecf0f1"
          duration={1000}
          rotation={0}
        >
          {() => (
            <Text style={styles.timerText}>
              {remainingTime}s
            </Text>
          )}
        </AnimatedCircularProgress>
      </View>

      <TouchableOpacity
        style={[styles.startButton, !selected && { backgroundColor: '#ccc' }]}
        onPress={startTimer}
        disabled={!selected || isRunning}
      >
        <Text style={styles.startButtonText}>
          {isRunning ? 'Running...' : 'Start'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefefe',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50',
  },
  difficultyContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 30,
  },
  difficultyButton: {
    backgroundColor: '#bdc3c7',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 20,
    margin: 5,
  },
  selectedButton: {
    backgroundColor: '#2ecc71',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  timerContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  timerText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#34495e',
  },
  startButton: {
    backgroundColor: '#2980b9',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignSelf: 'center',
    marginTop: 30,
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
