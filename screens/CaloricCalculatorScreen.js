import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function CaloricCalculatorScreen() {
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [sex, setSex] = useState('male');
  const [maintenanceCalories, setMaintenanceCalories] = useState(null);
  const [caloriesToLoseWeight, setCaloriesToLoseWeight] = useState(null);

  const calculateCalories = () => {
    const ageNum = parseInt(age);
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (!ageNum || !weightNum || !heightNum) {
      Alert.alert('Invalid input', 'Please enter valid numbers for all fields');
      return;
    }

    let bmr = 0;
    if (sex === 'male') {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
    } else {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    }

    const maintenance = Math.round(bmr * 1.2);  
    const deficit = Math.round(maintenance * 0.8); 

    setMaintenanceCalories(maintenance);
    setCaloriesToLoseWeight(deficit);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Caloric Calculator for Weight Loss</Text>

        <Text style={styles.label}>Sex</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={sex}
            onValueChange={(itemValue) => setSex(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
          </Picker>
        </View>

        <Text style={styles.label}>Age (years)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter your age"
          value={age}
          onChangeText={setAge}
        />

        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter your weight in kilograms"
          value={weight}
          onChangeText={setWeight}
        />

        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter your height in centimeters"
          value={height}
          onChangeText={setHeight}
        />

        <View style={styles.buttonContainer}>
          <Button title="Calculate" onPress={calculateCalories} />
        </View>

        {maintenanceCalories !== null && caloriesToLoseWeight !== null && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>Estimated daily caloric intake to <Text style={{fontWeight: 'bold'}}>maintain</Text> weight:</Text>
            <Text style={styles.caloriesText}>{maintenanceCalories} kcal</Text>

            <Text style={[styles.resultText, {marginTop: 20}]}>Estimated daily caloric intake to <Text style={{fontWeight: 'bold'}}>lose weight</Text>:</Text>
            <Text style={styles.caloriesText}>{caloriesToLoseWeight} kcal</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#34495e',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 6,
    marginBottom: 20,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 6,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
    color: '#34495e',
  },
  buttonContainer: {
    marginBottom: 30,
  },
  resultContainer: {
    padding: 20,
    backgroundColor: '#ecf0f1',
    borderRadius: 8,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    color: '#2c3e50',
    textAlign: 'center',
  },
  caloriesText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#27ae60',
  },
});
