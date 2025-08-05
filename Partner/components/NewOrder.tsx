import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons, FontAwesome5, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type OrderNavProp = NativeStackNavigationProp<RootStackParamList, 'NewOrders'>;


const orders = [
  { customer: 'Alex', orderId: '123456' },
  { customer: 'Sarah', orderId: '789012' },
  { customer: 'David', orderId: '345678' },
  { customer: 'Emily', orderId: '901234' },
  { customer: 'Michael', orderId: '567890' },
];

const NewOrders = () => {
  const navigation = useNavigation<OrderNavProp>();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>New Orders</Text>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color="#111418" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {orders.map((order) => (
          <TouchableOpacity key={order.orderId} style={styles.orderCard}  onPress={() => navigation.navigate('OrderDetails')}>
            <View>
              <Text style={styles.customer}>Customer: {order.customer}</Text>
              <Text style={styles.orderId}>Order #{order.orderId}</Text>
            </View>
            <TouchableOpacity style={styles.viewBtn} onPress={() => navigation.navigate('OrderDetails')}>
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>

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

export default NewOrders;

const styles=StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111418',
    textAlign: 'center',
    paddingLeft: 32,
  },
  orderCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#f0f2f5',
  },
  customer: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111418',
  },
  orderId: {
    fontSize: 14,
    color: '#60758a',
  },
  viewBtn: {
    backgroundColor: '#f0f2f5',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  viewText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111418',
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "#fff",
    paddingVertical: 40,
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
