import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';


type ProfileNavProp = NativeStackNavigationProp<RootStackParamList, 'WelcomeScreen'>;
export const WelcomeScreen = () => {
  const navigation = useNavigation<ProfileNavProp>();
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}></Text>
      </View>

      {/* Hero Image */}
      <ImageBackground
        source={{
          uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjzPXPRDDIndtQcItF-z3zwI9ZnZhHsH9snGWFAOV4hYbmM5V7LD4nSUXZIRqafSCP_grDpS3uYslP7btxT07smSfaclz-Yjsgjs0NrSu7soi7eURnh5w4e2_90h4a156qLb1r3a-i_7BfHO105L2JMiMztUfAfORYaVs9Q45zRFTXEmkTzk_3KXBh6VAeshO7x1QKZ8_ROFsti18l8WiNyt4XZ88FHjmlsowt8mDLQKVqZEMthFkjesuDjqgPPdtE_V-K8U0H32Kh',
        }}
        style={styles.heroImage}
        imageStyle={styles.heroImageInner}
      />

      {/* Welcome Text */}
      <Text style={styles.welcomeHeading}>Welcome to Foodie</Text>
      <Text style={styles.description}>
        Explore a world of flavors at your fingertips. Order from your favorite restaurants and enjoy delicious meals delivered right to your door.
      </Text>

      {/* Get Started Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.getStartedButton}
          onPress={() => navigation.navigate('LoginScreen')}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Spacer */}
      <View style={styles.bottomSpacer} />
    </View>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: '#121517',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
    paddingLeft: 48,
  },
  heroImage: {
    width: width,
    height: 218,
    justifyContent: 'flex-end',
  },
  heroImageInner: {
    borderRadius: 16,
  },
  welcomeHeading: {
    color: '#121517',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  description: {
    color: '#121517',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  buttonWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  getStartedButton: {
    backgroundColor: '#d7e6f3',
    height: 48,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#121517',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomSpacer: {
    height: 20,
    backgroundColor: '#ffffff',
  },
});
export default WelcomeScreen;