import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';


type CheckOutNavProp = NativeStackNavigationProp<RootStackParamList, 'CheckOut'>;
export default function CheckoutScreen() {
    const navigation = useNavigation<CheckOutNavProp>();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.sectionTitle}>Order Summary</Text>
      <View style={styles.orderItem}><Text>Spicy Chicken Sandwich</Text><Text>$12.98</Text></View>
      <Text style={styles.subItem}>x2</Text>
      <View style={styles.orderItem}><Text>Fries</Text><Text>$3.99</Text></View>
      <Text style={styles.subItem}>x1</Text>
      <View style={styles.orderItem}><Text>Coke</Text><Text>$2.49</Text></View>
      <Text style={styles.subItem}>x1</Text>

      <View style={styles.orderItem}><Text>Subtotal</Text><Text>$19.46</Text></View>
      <View style={styles.orderItem}><Text>Delivery Fee</Text><Text>$2.99</Text></View>
      <View style={styles.orderItem}><Text>Taxes</Text><Text>$1.50</Text></View>

      <Text style={styles.sectionTitle}>Delivery Address</Text>
      <View style={styles.addressRow}>
        <Ionicons name="location-outline" size={20} color="#000" style={styles.addressIcon} />
        <View>
          <Text style={styles.addressLabel}>Home</Text>
          <Text style={styles.addressDetail}>123 Elm Street, Apt 4B</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Payment Method</Text>
      <View style={styles.paymentRow}>
        <Ionicons name="card-outline" size={20} color="#000" style={styles.paymentIcon} />
        <Text>Credit Card</Text>
      </View>

      <TextInput placeholder="Enter card number" style={styles.input} />
      <View style={styles.cardDetailsRow}>
        <TextInput placeholder="MM/YY" style={styles.inputHalf} />
        <TextInput placeholder="123" style={styles.inputHalf} />
      </View>

      <Text style={styles.sectionTitle}>Delivery Instructions</Text>
      <TextInput placeholder="Leave at the front door" style={styles.input} multiline numberOfLines={3} />

      <Text style={styles.sectionTitle}>Tip</Text>
      <View style={styles.tipRow}>
        {['15%', '20%', '25%', 'Other'].map((tip, i) => (
          <TouchableOpacity key={i} style={styles.tipButton}><Text>{tip}</Text></TouchableOpacity>
        ))}
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalAmount}>$25.00</Text>
      </View>

      <TouchableOpacity style={styles.placeOrderButton} onPress={() => navigation.navigate('OrderTracking')}>
        <Text style={styles.placeOrderText}>Place Order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  subItem: {
    marginLeft: 4,
    color: '#6b7280', // tailwind gray-500
    marginBottom: 8,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  addressIcon: {
    marginRight: 10,
  },
  addressLabel: {
    fontWeight: '600',
  },
  addressDetail: {
    color: '#6b7280',
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  paymentIcon: {
    marginRight: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  cardDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputHalf: {
    flex: 0.48,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  tipRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  tipButton: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  placeOrderButton: {
    backgroundColor: '#dbeafe',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  placeOrderText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
