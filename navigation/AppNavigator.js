import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import WorkoutHistoryScreen from '../screens/WorkoutHistoryScreen';
import StepCounterScreen from '../screens/StepCounterScreen';
import TimerScreen from '../screens/TimerScreen';
import BMICalculatorScreen from '../screens/BMICalculatorScreen';
import FoodDiaryScreen from '../screens/FoodDiaryScreen';
import WaterIntakeScreen from '../screens/WaterIntakeScreen';
import WorkoutCalendarScreen from '../screens/WorkoutCalendarScreen';
import BreathHoldTrainingScreen from '../screens/BreathHoldTrainingScreen';
import CaloricCalculatorScreen from '../screens/CaloricCalculatorScreen'; 

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="WorkoutHistory" component={WorkoutHistoryScreen} />
      <Stack.Screen name="StepCounter" component={StepCounterScreen} />
      <Stack.Screen name="Timer" component={TimerScreen} />
      <Stack.Screen name="BMI" component={BMICalculatorScreen} />
      <Stack.Screen name="Food Diary" component={FoodDiaryScreen} />
      <Stack.Screen name="Water Intake" component={WaterIntakeScreen} />
      <Stack.Screen name="Workout Calendar" component={WorkoutCalendarScreen} />
      <Stack.Screen name="Breath Training" component={BreathHoldTrainingScreen} />
      <Stack.Screen name="Caloric Calculator" component={CaloricCalculatorScreen} /> 
    </Stack.Navigator>
  );
}
