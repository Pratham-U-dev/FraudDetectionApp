import React from 'react';
import { SafeAreaView } from 'react-native';
import FraudForm from './components/FraudForm';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FraudForm />
    </SafeAreaView>
  );
}
