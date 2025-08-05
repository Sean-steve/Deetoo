// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from './components/Welcome';
import LoginScreen from './components/Login';
import HomeScreen from './components/Home';
import RestaurantList from './components/Restaurants';
import MenuScreen from './components/Menu';
import OrderDetails from './components/Order';
import OrderTracking from './components/Ordertrack';
import AccountScreen from './components/Account';
import CheckOut from './components/CheckOut';

export type RootStackParamList = {
  WelcomeScreen: undefined;
  LoginScreen: undefined;
  HomeScreen: undefined;
  RestaurantList: undefined;
  MenuScreen: undefined;
  OrderDetails: undefined;
  OrderTracking: undefined;
  AccountScreen: undefined;
  CheckOut: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen}/>
        <Stack.Screen name="RestaurantList" component={RestaurantList} />
        <Stack.Screen name="MenuScreen" component={MenuScreen}/>
        <Stack.Screen name="OrderDetails" component={OrderDetails} />
        <Stack.Screen name="OrderTracking" component={OrderTracking} />
        <Stack.Screen name="AccountScreen" component={AccountScreen}/>
        <Stack.Screen name="CheckOut" component={CheckOut}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
