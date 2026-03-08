import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

export default function WithdrawalScreen() {
  const [withdrawalMethod, setWithdrawalMethod] = useState('bank_transfer');
  const [amount, setAmount] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const handleWithdrawal = () => {
    if (!amount || parseFloat(amount) < 50) {
      Alert.alert('Error', 'Minimum withdrawal is 50');
      return;
    }

    Alert.alert('Success', `Withdrawal request for $${amount} submitted!`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Withdraw Funds</Text>
      </View>

      {/* Amount Input */}
      <View style={styles.section}>
        <Text style={styles.label}>Amount to Withdraw</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter amount"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />
        <Text style={styles.fee}>Processing fee: ${(parseFloat(amount) * 0.02).toFixed(2)}</Text>
      </View>

      {/* Withdrawal Method */}
      <View style={styles.section}>
        <Text style={styles.label}>Select Withdrawal Method</Text>
        
        <TouchableOpacity
          style={[styles.methodButton, withdrawalMethod === 'bank_transfer' && styles.methodButtonActive]}
          onPress={() => setWithdrawalMethod('bank_transfer')}
        >
          <Text style={styles.methodText}>🏦 Bank Transfer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.methodButton, withdrawalMethod === 'mobile_wallet' && styles.methodButtonActive]}
          onPress={() => setWithdrawalMethod('mobile_wallet')}
        >
          <Text style={styles.methodText}>📱 Mobile Wallet</Text>
        </TouchableOpacity>
      </View>

      {/* Bank Details */}
      {withdrawalMethod === 'bank_transfer' && (
        <View style={styles.section}>
          <TextInput
            style={styles.input}
            placeholder="Bank Name"
            value={bankName}
            onChangeText={setBankName}
          />
          <TextInput
            style={styles.input}
            placeholder="Account Number"
            value={accountNumber}
            onChangeText={setAccountNumber}
          />
        </View>
      )}

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleWithdrawal}>
        <Text style={styles.submitButtonText}>Request Withdrawal</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#6200ee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    padding: 15,
    backgroundColor: '#fff',
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  fee: {
    fontSize: 12,
    color: '#999',
  },
  methodButton: {
    padding: 15,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
  },
  methodButtonActive: {
    borderColor: '#6200ee',
    backgroundColor: '#f0e5ff',
  },
  methodText: {
    fontSize: 14,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 8,
    margin: 15,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});