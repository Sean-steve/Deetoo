import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';


type AccountNavProp = NativeStackNavigationProp<RootStackParamList, 'AccountScreen'>;

const AccountScreen = () => {
 const navigation = useNavigation<AccountNavProp>();
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="arrow-back" size={24} color="#4B5563" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Earnings</Text>
        <View style={styles.iconSpacer} />
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.contentContainer}>

        {/* Earnings Summary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.label}>Today's Earnings</Text>
              <Text style={styles.amount}>$125.50</Text>
              <Text style={styles.subLabel}>12 deliveries</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="arrow-forward" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.label}>This Week's Earnings</Text>
              <Text style={styles.amount}>$560.75</Text>
              <Text style={styles.subLabel}>56 deliveries</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="arrow-forward" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Completed Deliveries */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Completed Deliveries</Text>
          {[
            { id: '#12345', time: '10:30 AM', miles: '1.2 miles', price: '$15.25' },
            { id: '#67890', time: '11:15 AM', miles: '2.5 miles', price: '$22.50' },
            { id: '#11223', time: '12:00 PM', miles: '0.8 miles', price: '$18.75' },
          ].map((item) => (
            <View style={styles.deliveryItem} key={item.id}>
              <View>
                <Text style={styles.deliveryTitle}>Order {item.id}</Text>
                <Text style={styles.deliverySubtitle}>
                  {item.time} • {item.miles}
                </Text>
              </View>
              <Text style={styles.deliveryAmount}>{item.price}</Text>
            </View>
          ))}
        </View>

        {/* Tips Received */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tips Received</Text>
          <View style={styles.tipCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.tipLabel}>Total Tips</Text>
                <Text style={styles.tipAmount}>$10.00</Text>
                <Text style={styles.tipSubLabel}>From 3 orders</Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="arrow-forward" size={24} color="#0f766e" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  iconButton: {
    padding: 6,
    borderRadius: 999,
  },
  iconSpacer: {
    width: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  contentContainer: {
    padding: 24,
  },
  card: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
  },
  amount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  subLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  deliveryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
  },
  deliveryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  deliverySubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  deliveryAmount: {
    fontWeight: '600',
    color: '#111827',
    fontSize: 15,
  },
  tipCard: {
    backgroundColor: '#CCFBF1',
    padding: 16,
    borderRadius: 12,
  },
  tipLabel: {
    fontSize: 14,
    color: '#0f766e',
  },
  tipAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#134e4a',
  },
  tipSubLabel: {
    fontSize: 14,
    color: '#0f766e',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  navItem: {
    alignItems: 'center',
    gap: 2,
  },
  navText: {
    fontSize: 12,
    color: '#6B7280',
  },
  navItemActive: {
    alignItems: 'center',
    gap: 2,
  },
  navTextActive: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '600',
  },
});
