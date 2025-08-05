import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from "react-native";
import { ArrowRight, Bell, ClockCounterClockwise, CreditCard, Globe, House, Lifebuoy, MagnifyingGlass, MapPin, Person, Receipt, User } from "phosphor-react-native";
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import FontAwesome from "@expo/vector-icons/build/FontAwesome";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";


type AccountNavProp = NativeStackNavigationProp<RootStackParamList, 'AccountScreen'>;
export default function Account() {
  const navigation = useNavigation<AccountNavProp>();
  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.headerContainer}>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuACIZM4sXlFCJ4Kh3p2lNy36UGH2fBUXq07Fxw9OVoHOs94mKlrw3C1aAGZIBHW2gyIIUJDAVJzpkKaavG3YRdvBv79lX3mhPATlMPlYZVCYKOnTPTSDxahHM6EdzGh73gZ8DzTG9oZnPWjwCGIHUkr0K0pUnGDeTvaTvvhurhjW9XmBzgniqBIVO7ObLNKwPwGZfX1TL3czlYTV-SV46d_b2Ch4nljS4VN27FPcbRKbBOm0A4kaeSzkZVr89CYSc03sbRI4KkHdtEY",
            }}
            style={styles.avatar}
          />
          <Text style={styles.accountTitle}>Account</Text>
        </View>

        {/* Basic Account Sections */}
        {[
          { icon: ClockCounterClockwise, title: "Order History" },
          { icon: CreditCard, title: "Payment Methods" },
          { icon: MapPin, title: "Saved Addresses" },
        ].map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <View style={styles.iconTextRow}>
              <View style={styles.iconBox}>
                <item.icon size={24} color="#111518" />
              </View>
              <Text style={styles.itemTitle}>{item.title}</Text>
            </View>
            <ArrowRight size={24} color="#111518" />
          </View>
        ))}

        {/* App Settings Section */}
        <Text style={styles.sectionTitle}>App Settings</Text>
        {[
          {
            icon: Bell,
            title: "Notifications",
            description: "Manage delivery and promotional notifications",
          },
          {
            icon: Globe,
            title: "Language",
            description: "Choose your preferred language",
          },
          {
            icon: Lifebuoy,
            title: "Help & Support",
            description: "Get assistance with your orders or account",
          },
        ].map((item, index) => (
          <View key={index} style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              <Text style={styles.settingDescription}>{item.description}</Text>
            </View>
            <ArrowRight size={24} color="#111518" />
          </View>
        ))}

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

     {/* Bottom Navigation */}
      {/* <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeScreen')}><Ionicons name="home" size={24} color="#111518" /><Text style={styles.navTextActive}>Home</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Ionicons name="search" size={24} color="#60778a" /><Text style={styles.navText}>Search</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('MenuScreen')}><MaterialCommunityIcons name="receipt" size={24} color="#60778a" /><Text style={styles.navText}>Orders</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><FontAwesome name="user-circle" size={24} color="#60778a" /><Text style={styles.navText}>Account</Text></TouchableOpacity>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "space-between",
  },
  headerContainer: {
    padding: 16,
    paddingBottom: 8,
    backgroundColor: "#ffffff",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 999,
    marginBottom: 12,
  },
  accountTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111518",
  },
  itemRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    height: 56,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
  },
  iconTextRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconBox: {
    backgroundColor: "#f0f2f5",
    padding: 8,
    borderRadius: 8,
  },
  itemTitle: {
    fontSize: 16,
    color: "#111518",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
    color: "#111518",
  },
  settingRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 72,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111518",
  },
  settingDescription: {
    fontSize: 14,
    color: "#60778a",
  },
  logoutContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  logoutButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: "#f0f2f5",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111518",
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


