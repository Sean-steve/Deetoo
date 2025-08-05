// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from './components/Welcome';
import LoginScreen from './components/Login';
import HomeScreen from './components/Home';
import OrderDetails from './components/Order';
import DeliveryTracking from './components/DeliveryTrack';
import AccountScreen from './components/Account';
import Profile from './components/Profile';

export type RootStackParamList = {
  WelcomeScreen: undefined;
  LoginScreen: undefined;
  HomeScreen: undefined;
  OrderDetails: undefined;
  DeliveryTracking: undefined;
  AccountScreen: undefined;
  Profile: undefined;
  
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen}/>
        <Stack.Screen name="OrderDetails" component={OrderDetails} />
        <Stack.Screen name="DeliveryTracking" component={DeliveryTracking} />
        <Stack.Screen name="AccountScreen" component={AccountScreen}/>
        <Stack.Screen name="Profile" component={Profile}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
