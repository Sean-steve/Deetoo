// Dashboard.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch, TouchableOpacity, } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { Feather, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

type DashboardNavProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;
const Dashboard = () => {
  const navigation = useNavigation<DashboardNavProp>();
  const [isOnline, setIsOnline] = useState(true);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Today</Text>
        <TouchableOpacity  onPress={() => navigation.navigate('AccountScreen')}>
        <Feather name="settings" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Orders Section */}
      <Text style={styles.sectionLabel}>Orders</Text>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Orders</Text>
        <Text style={styles.cardValue}>12</Text>
      </View>

      {/* Revenue Section */}
      <Text style={styles.sectionLabel}>Revenue</Text>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Revenue</Text>
        <Text style={styles.cardValue}>$120</Text>
      </View>

      {/* Status Section */}
      <Text style={styles.sectionLabel}>Status</Text>
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>{isOnline ? 'Online' : 'Offline'}</Text>
        <Switch
          value={isOnline}
          onValueChange={setIsOnline}
          trackColor={{ true: '#e5e7eb', false: '#e5e7eb' }}
          thumbColor={isOnline ? '#fff' : '#fff'}
        />
      </View>

      {/* Bottom Navigation (static layout) */}
     <View style={styles.footer}>
        <TouchableOpacity style={styles.footerIcon}  onPress={() => navigation.navigate('Dashboard')} >
          <Feather name="home" size={22} color="gray" />
          <Text style={styles.footerLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerIcon}  onPress={() => navigation.navigate('NewOrders')}>
          <MaterialCommunityIcons name="receipt" size={22} color="gray" />
          <Text style={styles.footerLabel}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerIcon}  onPress={() => navigation.navigate('ProductScreen')}>
          <Feather name="list" size={22} color="gray" />
          <Text style={styles.footerLabel}>Products</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerIcon}  onPress={() => navigation.navigate('SalesScreen')}>
          <FontAwesome5 name="chart-line" size={22} color="gray" />
          <Text style={styles.footerLabel}>Sales</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#f1f3f6',
    borderRadius: 12,
    padding: 16,
  },
  cardLabel: {
    fontSize: 14,
    color: '#000',
  },
  cardValue: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  statusText: {
    fontSize: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "#fff",
    paddingVertical: 400,
  },
  footerIcon: {
    alignItems: "center",
    gap: 4,
  },
  footerIconActive: {
    alignItems: "center",
    gap: 4,
  },
  footerLabel: {
    fontSize: 12,
    color: "#6b7280",
  },
  footerLabelActive: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0c7ff2",
  },
});
