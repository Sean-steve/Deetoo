import React from 'react';
import { View, Text, StyleSheet, ImageBackground, ScrollView, TouchableOpacity } from 'react-native';
import { Feather, AntDesign, Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';


type OrderTrackingNavProp = NativeStackNavigationProp<RootStackParamList, 'OrderTracking'>;
export default function OrderTracking() {
  const navigation = useNavigation<OrderTrackingNavProp>();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}>
        <View>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity>
              <Feather name="arrow-left" size={24} color="#111518" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Order Tracking</Text>
            <View style={{ width: 24 }} />
          </View>

          {/* Cover Image */}
          <ImageBackground
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9mLcjAwHHdV3LIKBkXE3_6TEZk1ibXQ1P1Hy90u0pYNDUP_ibzLFaBU2fGt0u7tLdo3HcJEv_VpPxCj6YStcwXYa9r1AmaTUs8Hs6g6sIYrRrd2N6NiWR4_4XtzQtpdfg_Bv_dJ0ZvfyWj-Ff1DRfArxyG9HBL_Xo_AsTXPrOu0tuyZc6gNu2OSvMMHS-FZvI9zJeejm1Z2WkVgq9WQKA4Rg7cKPRVV0kHiABvzJgOWA2HTJ8fGnQebYKQEzv2AvDGrPapicZNQq-' }}
            style={styles.coverImage}
            imageStyle={{ borderRadius: 12 }}
          />

          {/* Order Status */}
          <Text style={styles.sectionTitle}>Order Status</Text>

          <View style={styles.infoCard}>
            <View style={styles.iconWrapper}>
              <Feather name="truck" size={24} color="#111518" />
            </View>
            <View style={styles.textWrapper}>
              <Text style={styles.label}>On the Way</Text>
              <Text style={styles.subLabel}>Estimated delivery: 20-30 min</Text>
            </View>
          </View>

          {/* Courier Info */}
          <View style={styles.infoCard}>
            <ImageBackground
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZEPgFbgaycunhQ-yplP69XWaPbXWJQZXsaom9pexa8LZlzqcM5ayI4VCzaFKtVnH4j0mqJCQ3U2djRd3v3wYqtJwVJzDX1JgPjptB4RZgTgCrIuXOKzEcnAQprJfo8vE9VK_1vBif1Ap0f0AwvyUU8q8zR1yAuLRSFJ6X4OGzQfoKjaRPX21FKvtwujYnJYGOtaTWyPTaFReazeX0Z_AfRchtjgFwLaP60f9o9foF_BDwoDobCdCYyxRqTJZ4QnMYK7cCuu57SXd3' }}
              style={styles.avatarRound}
              imageStyle={{ borderRadius: 28 }}
            />
            <View style={styles.textWrapper}>
              <Text style={styles.label}>Courier Information</Text>
              <Text style={styles.subLabel}>Courier: Alex</Text>
            </View>
          </View>

          {/* Restaurant Info */}
          <View style={styles.infoCard}>
            <ImageBackground
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4qbJ1-mHGuJgavA99IVQJXmED8pkpvDWSUC0hEb011bLtns-fEAvTfzMomMupJRNm-hZt7v0J-H_Gfh0bS8inIV-T17S-EGIyM3YmaUPKT7B4KMAJtE7K6rklo-Agis9Y5Ev_kDuuOfWk6sUzMiDCgvk_81KADOsnmwFwmWEcnQjHWzCQncUqRlxEiIa-L_8uPuJ_oVpMRKltN5WWePyRr-QCOnTh-lB9hbrH3qm7JqGgS7vWPScqv1ZpTg4Bi5YKmC9Jl0MGMJd_' }}
              style={styles.avatarSquare}
              imageStyle={{ borderRadius: 12 }}
            />
            <View style={styles.textWrapper}>
              <Text style={styles.label}>Restaurant Information</Text>
              <Text style={styles.subLabel}>Restaurant: The Burger Joint</Text>
            </View>
          </View>
        </View>

        {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeScreen')}><Ionicons name="home" size={24} color="#111518" /><Text style={styles.navTextActive}>Home</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Ionicons name="search" size={24} color="#60778a" /><Text style={styles.navText}>Search</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('MenuScreen')}><MaterialCommunityIcons name="receipt" size={24} color="#60778a" /><Text style={styles.navText}>Orders</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('AccountScreen')}><FontAwesome name="user-circle" size={24} color="#60778a" /><Text style={styles.navText}>Account</Text></TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111518',
  },
  coverImage: {
    height: 200,
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111518',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
    minHeight: 72,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f0f2f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrapper: {
    flex: 1,
    flexDirection: 'column',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111518',
  },
  subLabel: {
    fontSize: 14,
    color: '#60778a',
  },
  avatarRound: {
    width: 56,
    height: 56,
  },
  avatarSquare: {
    width: 56,
    height: 56,
  },
 bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#f0f2f5',
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#60778a',
  },
  navTextActive: {
    fontSize: 12,
    color: '#111518',
  },
});
