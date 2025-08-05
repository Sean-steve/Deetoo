import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type OrderDetailsNavProp = NativeStackNavigationProp<RootStackParamList, 'OrderDetails'>;


const OrderDetails = () => {
  const navigation = useNavigation<OrderDetailsNavProp>();
  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back" size={24} color="#111418" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Incoming Order</Text>
      </View>

      {/* Main content */}
      <ScrollView contentContainerStyle={styles.main}>
        {/* New Order Banner */}
        <View style={styles.banner}>
          <View style={styles.iconWrapper}>
            <MaterialIcons name="receipt-long" size={28} color="#0c7ff2" />
          </View>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>New Order Received</Text>
            <Text style={styles.bannerSub}>Order #123456</Text>
          </View>
        </View>

        {/* Order Details */}
        <View>
          <Text style={styles.sectionTitle}>Order Details</Text>
          <View style={styles.card}>
            <OrderItem label="Items" sublabel="2 items" />
            <OrderItem label="Customer Address" sublabel="123 Main St, Anytown" />
            <OrderItem label="Customer Notes" sublabel='"Leave at the door, please."' noBorder />
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.rejectBtn}>
          <Text style={styles.rejectText}>Reject</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.acceptBtn}>
          <Text style={styles.acceptText}>Accept</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default OrderDetails;
const OrderItem = ({
  label,
  sublabel,
  noBorder,
}: {
  label: string;
  sublabel: string;
  noBorder?: boolean;
}) => (
  <View style={[styles.orderItem, noBorder && styles.noBorder]}>
    <View style={{ flex: 1 }}>
      <Text style={styles.orderItemLabel}>{label}</Text>
      <Text style={styles.orderItemSub}>{sublabel}</Text>
    </View>
    <MaterialIcons name="chevron-right" size={24} color="#9ca3af" />
  </View>
);


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f7f8fa',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111418',
    paddingRight: 24,
  },
  main: {
    padding: 16,
    gap: 24,
  },
  banner: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  iconWrapper: {
    backgroundColor: '#f0f2f5',
    borderRadius: 999,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111418',
  },
  bannerSub: {
    fontSize: 16,
    color: '#60758a',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111418',
    paddingHorizontal: 4,
    paddingTop: 8,
    paddingBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  orderItemLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111418',
  },
  orderItemSub: {
    fontSize: 14,
    color: '#60758a',
    marginTop: 4,
  },
  footer: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  rejectBtn: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#f0f2f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rejectText: {
    color: '#111418',
    fontWeight: 'bold',
    fontSize: 16,
  },
  acceptBtn: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#0c7ff2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
