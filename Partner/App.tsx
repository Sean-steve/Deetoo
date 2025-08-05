// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from './components/Welcome';
import LoginScreen from './components/Login';
import Dashboard from './components/Dashboard';
import NewOrders from './components/NewOrder';
import OrderDetails from './components/OrderDetails';
import ProductScreen from './components/Products';
import AddProduct from './components/AddProduct';
import SalesScreen from './components/Sales';
import AccountScreen from './components/Account';

export type RootStackParamList = {
  WelcomeScreen: undefined;
  LoginScreen: undefined;
  Dashboard: undefined;
  NewOrders: undefined
  OrderDetails: undefined;
  ProductScreen: undefined;
  AddProduct: undefined;
  SalesScreen: undefined
  AccountScreen: undefined;
  
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard}/>
        <Stack.Screen name="NewOrders" component={NewOrders}/>
        <Stack.Screen name="OrderDetails" component={OrderDetails} />
        <Stack.Screen name="ProductScreen" component={ProductScreen} />
        <Stack.Screen name="AddProduct" component={AddProduct} />
        <Stack.Screen name="SalesScreen" component={SalesScreen}/>
        <Stack.Screen name="AccountScreen" component={AccountScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
