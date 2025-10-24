import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const BACKEND_URL = "http://192.168.29.69:5000/predict"; // Replace with your LAN IP

export default function FraudForm() {
  const [formData, setFormData] = useState({
    step: '',
    type: 'PAYMENT',
    amount: '',
    nameOrig: '',
    oldbalanceOrg: '',
    newbalanceOrig: '',
    nameDest: '',
    oldbalanceDest: '',
    newbalanceDest: ''
  });

  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    setError('');
    setResult('Processing...');

    const payload = {
      input_data: [
        {
          fields: [
            "step", "type", "amount", "nameOrig",
            "oldbalanceOrg", "newbalanceOrig",
            "nameDest", "oldbalanceDest", "newbalanceDest"
          ],
          values: [[
            parseFloat(formData.step),
            formData.type,
            parseFloat(formData.amount),
            formData.nameOrig,
            parseFloat(formData.oldbalanceOrg),
            parseFloat(formData.newbalanceOrig),
            formData.nameDest,
            parseFloat(formData.oldbalanceDest),
            parseFloat(formData.newbalanceDest)
          ]]
        }
      ]
    };

    try {
      const res = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      const prediction = data.predictions[0].values[0][0];

      setResult(
        prediction === 1
          ? '⚠️ Fraud Detected!'
          : '✅ Transaction is Legitimate'
      );
    } catch (err) {
      setResult('');
      setError(err.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Fraud Detection</Text>

      {Object.keys(formData).map((key) => (
        key === 'type' ? (
          <View key={key} style={styles.inputContainer}>
            <Text style={styles.label}>Transaction Type:</Text>
            <Picker
              selectedValue={formData.type}
              style={styles.picker}
              onValueChange={(itemValue) => handleChange('type', itemValue)}
            >
              <Picker.Item label="PAYMENT" value="PAYMENT" />
              <Picker.Item label="TRANSFER" value="TRANSFER" />
              <Picker.Item label="CASH_OUT" value="CASH_OUT" />
              <Picker.Item label="DEBIT" value="DEBIT" />
            </Picker>
          </View>
        ) : (
          <View key={key} style={styles.inputContainer}>
            <Text style={styles.label}>{key}:</Text>
            <TextInput
              style={styles.input}
              keyboardType={
                key.includes('balance') || key === 'amount' || key === 'step'
                  ? 'numeric'
                  : 'default'
              }
              value={formData[key]}
              onChangeText={(text) => handleChange(key, text)}
              placeholder={`Enter ${key}`}
            />
          </View>
        )
      ))}

      <Button title="Predict Fraud" onPress={handleSubmit} />
      {result ? <Text style={styles.result}>{result}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#6a11cb',
  },
  title: {
    fontSize: 26,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 25,
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    color: 'white',
    marginBottom: 5,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  picker: {
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  result: {
    marginTop: 25,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  error: {
    marginTop: 10,
    color: 'red',
    textAlign: 'center',
  },
});
