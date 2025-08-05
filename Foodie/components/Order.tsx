import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';


type OrderNavProp = NativeStackNavigationProp<RootStackParamList, 'OrderDetails'>;
export const OrderScreen: React.FC = () => {
  const navigation = useNavigation<OrderNavProp>();
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your Order</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Restaurant Title */}
        <Text style={styles.restaurantTitle}>From The Burger Joint</Text>

        {/* Ordered Items */}
        {[
          { label: 'Burger', value: 'Classic Burger' },
          { label: 'Side', value: 'Fries' },
          { label: 'Drink', value: 'Coke' },
        ].map((item, index) => (
          <View style={styles.itemRow} key={index}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemLabel}>{item.label}</Text>
              <Text style={styles.itemValue}>{item.value}</Text>
            </View>
            <View style={styles.quantityControls}>
              <TouchableOpacity style={styles.qtyButton}>
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>
              <TextInput style={styles.qtyInput} keyboardType="number-pad" value="1" />
              <TouchableOpacity style={styles.qtyButton}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Promo Input */}
        <View style={styles.promoInputContainer}>
          <TextInput
            placeholder="Promo Code"
            placeholderTextColor="#60778a"
            style={styles.promoInput}
          />
        </View>

        {/* Payment Summary */}
        <Text style={styles.sectionTitle}>Payment Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>$15.00</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>$2.00</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total</Text>
          <Text style={styles.summaryValue}>$17.00</Text>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.checkoutBar}>
        <TouchableOpacity style={styles.checkoutButton} onPress={() => navigation.navigate('CheckOut')}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
    justifyContent: 'space-between',
  },
  backIcon: {
    color: '#111518',
    fontSize: 20,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111518',
  },
  restaurantTitle: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111518',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 72,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  itemInfo: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  itemLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111518',
  },
  itemValue: {
    fontSize: 14,
    color: '#60778a',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f0f2f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111518',
  },
  qtyInput: {
    width: 30,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    color: '#111518',
  },
  promoInputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  promoInput: {
    height: 56,
    borderRadius: 8,
    paddingHorizontal: 16,
    borderColor: '#dbe1e6',
    borderWidth: 1,
    fontSize: 16,
    color: '#111518',
    backgroundColor: '#fff',
  },
  sectionTitle: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111518',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#60778a',
  },
  summaryValue: {
    fontSize: 14,
    color: '#111518',
  },
  checkoutBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  checkoutButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: '#2094f3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OrderScreen;