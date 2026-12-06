import React, { useState } from 'react';
import {
  Button,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function calculatePay() {
    Keyboard.dismiss();

    const inputs = [hours, rate, taxRate].map(value => value.trim());
    const validDecimal = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

    if (!inputs.every(value => validDecimal.test(value))) {
      setError('Enter a number of zero or more in each field.');
      setResult(null);
      return;
    }

    const [hoursWorked, hourlyRate, taxPercent] = inputs.map(Number);

    if (taxPercent > 100) {
      setError('Enter a tax rate between 0 and 100.');
      setResult(null);
      return;
    }

    const regularPay = Math.min(hoursWorked, 40) * hourlyRate;
    const overtimePay = Math.max(hoursWorked - 40, 0) * hourlyRate * 1.5;
    const totalPay = regularPay + overtimePay;
    const tax = regularPay * (taxPercent / 100);

    if (![regularPay, overtimePay, totalPay, tax].every(Number.isFinite)) {
      setError('These values are too large. Please enter smaller numbers.');
      setResult(null);
      return;
    }

    setError('');
    setResult({ regularPay, overtimePay, totalPay, tax });
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Pay Calculator</Text>

      <Text style={styles.label}>Hours worked</Text>
      <TextInput
        style={styles.input}
        accessibilityLabel="Hours worked"
        keyboardType="decimal-pad"
        placeholder="e.g. 45"
        value={hours}
        onChangeText={setHours}
      />

      <Text style={styles.label}>Hourly rate ($)</Text>
      <TextInput
        style={styles.input}
        accessibilityLabel="Hourly rate in dollars"
        keyboardType="decimal-pad"
        placeholder="e.g. 20"
        value={rate}
        onChangeText={setRate}
      />

      <Text style={styles.label}>Tax rate (%)</Text>
      <TextInput
        style={styles.input}
        accessibilityLabel="Tax rate as a percentage"
        keyboardType="decimal-pad"
        placeholder="e.g. 10 for 10%"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <Button title="Calculate pay" onPress={calculatePay} />

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {result && (
        <View style={styles.results}>
          <Text style={styles.heading}>Pay breakdown</Text>
          <Text>Regular pay: ${result.regularPay.toFixed(2)}</Text>
          <Text>Overtime pay: ${result.overtimePay.toFixed(2)}</Text>
          <Text>Total pay: ${result.totalPay.toFixed(2)}</Text>
          <Text>Tax: ${result.tax.toFixed(2)}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, paddingTop: 56, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  error: { color: '#a12020', marginTop: 14 },
  results: { marginTop: 20, padding: 16, backgroundColor: '#eef4fa', gap: 6 },
  heading: { fontSize: 18, fontWeight: 'bold' },
});