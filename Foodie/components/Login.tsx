import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type LoginNavProp = NativeStackNavigationProp<RootStackParamList, 'LoginScreen'>;

export default function LoginScreen() {
  const navigation = useNavigation<LoginNavProp>();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}></Text>
        <TouchableOpacity>
          <Text style={styles.helpIcon}>?</Text>
        </TouchableOpacity>
      </View>

      {/* Welcome Message */}
      <Text style={styles.welcomeText}>Welcome to Foodie</Text>

      {/* Input: Email or Phone */}
      <TextInput
        placeholder="Phone number or email"
        placeholderTextColor="#687682"
        style={styles.input}
      />

      {/* Input: Password */}
      <TextInput
        placeholder="Password"
        placeholderTextColor="#687682"
        secureTextEntry
        style={styles.input}
      />

      {/* Continue Button */}
      <TouchableOpacity style={styles.continueButton}
      onPress={() => navigation.navigate('HomeScreen')}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>

      {/* Terms */}
      <Text style={styles.termsText}>
        By continuing, you agree to our{' '}
        <Text style={styles.linkText}>Terms of Service</Text> and{' '}
        <Text style={styles.linkText}>Privacy Policy</Text>
      </Text>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#121517',
  },
  helpIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#121517',
    backgroundColor: '#eee',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#121517',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#f1f2f4',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#121517',
    marginBottom: 12,
  },
  continueButton: {
    backgroundColor: '#d7e6f3',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  continueText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#121517',
  },
  termsText: {
    textAlign: 'center',
    color: '#687682',
    fontSize: 13,
    lineHeight: 20,
  },
  linkText: {
    color: '#007bff',
    textDecorationLine: 'underline',
  },
});
