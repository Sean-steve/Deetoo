import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView , StyleSheet} from 'react-native';
import { Feather, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type OrderNavProp = NativeStackNavigationProp<RootStackParamList, 'OrderDetails'>;

const OrderDetails = () => {

  const navigation = useNavigation<OrderNavProp>();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Feather name="arrow-left" size={20} color="#334155" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order #34562</Text>
        <View style={styles.placeholderIcon} />
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        <View style={styles.cardList}>
          <ItemCard title="Chicken Sandwich" quantity="1x" price="$12.99" imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuAdSHqzwWwCubMz2FUjBHu2S3GLGcQnspgJ6xuOY0TrzP0n1V9IOH7M7K02MQrF5t7oDivdHmzQ9nr9dsbozVcANU-ORUzNOJudb0aJ2fGr_9-I6GunUNdsZVXJ_D7Q2jKfRZKq_oSeaC6PV61YJnAEq6yImko2_KDCLeYbYvOr_Bt0dPfzYsMSdaMtk6Kj7gFrv1hXf4L3CdoI1xsWlEeKO2lnmqSM7hJ2C0RxqBacr2CMh3NH2hS8B2bkYj_aiCGiPxWclqqUiVo" />
          <ItemCard title="Fries" quantity="1x" price="$3.50" imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBUNHAsJZl0pneoUVSUeqmwELR8KT-ydAX1G7HS1MDxlBzJffRnXPUZiugoTwQRnVK8l2ZQ_Wn2uw8wvazmTMQkODfYQOsY65EHQtcwfnSmfz58ENiP4bQTNZGO4pFvHytJdTy0_RdXQX5N804TEFg9Tx1XrnFvKOMmqgGCT5Bap_JVCTARUi3EmNteMKEYFDok5y9fWuXrkzqbTHGf6r5e0nmYq7w1jaIDOFEPfKckrgfSBMG9x7tZ0_HyV6MJGmFQK1eat_mEW4Y" />
          <ItemCard title="Coke" quantity="1x" price="$2.00" imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBb4D0JLCfI0fA2E9-gTeprHjJ5twsaNX387VWwnfLyBD6LbFjBRS0ZROGpdXl82BUj1F-Wz9fX5echsT9ReDGSTCv9qk13hykne2A2oE4TdFgUP_n11ceujXAOma-mZYB5pGAF1cQqBOIKyakXY02b1ttzvY0YsNlxWIpIzT9vK86dv5gHj2Xl2AsNusvXq9TA793ZrPVkVSqBlfESHDYsulu4R7T1828lIUAzYfFH24m4JDIw2Qu0v1l_6KXGlSLbrEuXwFIr3HA" />
        </View>

        <Text style={styles.sectionTitle}>Locations</Text>
        <View style={styles.locationsContainer}>
          <View style={styles.locationRow}>
            <Text style={styles.label}>Pickup</Text>
            <Text style={styles.value}>Restaurant Name</Text>
            <Text style={styles.subtext}>123 Main Street</Text>
          </View>
          <View style={styles.locationRow}>
            <Text style={styles.label}>Drop-off</Text>
            <Text style={styles.value}>Customer Name</Text>
            <Text style={styles.subtext}>456 Oak Avenue</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Contact</Text>
        <View style={styles.contactRow}>
          <View style={styles.contactIconWrapper}>
            <Feather name="phone" size={20} color="#64748b" />
          </View>
          <Text style={styles.contactText}>Call Customer</Text>
          <Feather name="chevron-right" size={16} color="#94a3b8" />
        </View>
        <View style={styles.contactRow}>
          <View style={styles.contactIconWrapper}>
            <MaterialIcons name="message" size={20} color="#64748b" />
          </View>
          <Text style={styles.contactText}>Message Customer</Text>
          <Feather name="chevron-right" size={16} color="#94a3b8" />
        </View>

        <View style={styles.mapImage} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.startButton} onPress={() => navigation.navigate('DeliveryTracking')}>
          <Text style={styles.startButtonText}>Start Delivery</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const ItemCard = ({ title, quantity, price, imageUrl }: { title: string; quantity: string; price: string; imageUrl: string }) => (
  <View style={styles.itemCard}>
    <Image source={{ uri: imageUrl }} style={styles.itemImage} />
    <View style={styles.itemInfo}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemQuantity}>{quantity}</Text>
    </View>
    <Text style={styles.itemPrice}>{price}</Text>
  </View>
);
export default OrderDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  placeholderIcon: {
    width: 32,
    height: 32,
  },
  contentContainer: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 16,
  },
  cardList: {
    gap: 16,
    marginBottom: 24,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a',
  },
  itemQuantity: {
    fontSize: 14,
    color: '#64748b',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a',
  },
  locationsContainer: {
    marginBottom: 24,
  },
  locationRow: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#64748b',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a',
  },
  subtext: {
    fontSize: 14,
    color: '#64748b',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  contactIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactText: {
    flex: 1,
    fontSize: 16,
    color: '#334155',
  },
  mapImage: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 12,
    backgroundColor: '#cbd5e1',
    marginBottom: 24,
  },
  footer: {
    backgroundColor: '#ffffff',
    padding: 16,
    paddingBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  startButton: {
    height: 56,
    borderRadius: 12,
    backgroundColor: '#197fe5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f8fafc',
  },
});

