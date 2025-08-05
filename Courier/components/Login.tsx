import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';


type LoginNavProp = NativeStackNavigationProp<RootStackParamList, 'LoginScreen'>;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginNavProp>();
  return (
    <View style={styles.container}>
      
      <View style={styles.footerImageWrapper}>
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
          }}
          style={styles.footerImage}
        />
      </View>

      <ScrollView contentContainerStyle={styles.main}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Let's get you in</Text>
          <Text style={styles.subtitle}>Enter your phone or email to sign in.</Text>

          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Phone number or email"
              placeholderTextColor="transparent"
              style={styles.input}
            />
            <Text style={styles.label}>Phone number or email</Text>
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Phone number or email"
              placeholderTextColor="transparent"
              style={styles.input}
            />
            <Text style={styles.label}>Password</Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('HomeScreen')}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>

          <View style={styles.footerTextContainer}>
            <Text style={styles.footerText}>
              Don't have an account?
              <Text style={styles.footerLink}> Sign up</Text>
            </Text>
          </View>
        </View>
      </ScrollView>

    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb', // Tailwind's bg-gray-50
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  main: {
    flex: 1,
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 48,
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827', // Tailwind's text-gray-900
    fontFamily: 'SpaceGrotesk',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#4b5563', // Tailwind's text-gray-600
    fontFamily: 'SpaceGrotesk',
  },
  inputWrapper: {
    position: 'relative',
    marginTop: 40,
  },
  input: {
    height: 56,
    width: '100%',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db', // Tailwind's border-gray-300
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    color: '#111827',
    fontFamily: 'SpaceGrotesk',
  },
  label: {
    position: 'absolute',
    left: 12,
    backgroundColor: '#ffffff',
    paddingHorizontal: 4,
    fontSize: 14,
    color: '#4b5563',
    top: -10,
    fontFamily: 'SpaceGrotesk',
  },
  button: {
    marginTop: 32,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#197fe5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'SpaceGrotesk',
  },
  footerTextContainer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6b7280', // Tailwind's text-gray-500
    fontFamily: 'SpaceGrotesk',
  },
  footerLink: {
    fontWeight: '500',
    color: '#197fe5',
  },
  footerImageWrapper: {
    height: 256,
    width: '100%',
    position: 'relative',
  },
  footerImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
});

