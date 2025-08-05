import React from "react";
import { View, Text, Image, Linking, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type AccountNavProp = NativeStackNavigationProp<RootStackParamList, 'AccountScreen'>;
export default function AccountScreen() {
  const navigation = useNavigation<AccountNavProp>();
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileContainer}>
        <Image
          source={{ uri: "https://lh3.googleusercontent.com/a/ACg8ocKwjN_Y7R-n8CQBwdfqSgOK8bZk8z-s_Y0Z_9dY5qXJ=s288-c-no" }}
          style={styles.profileImage}
        />
        <Text style={styles.name}>John Appleseed</Text>
        <Text style={styles.subtitle}>The Hungry Lion</Text>

        <View style={styles.row}>
          <Feather name="phone" size={16} color="#637488" style={styles.icon} />
          <Text style={styles.info}>+1 415 555 0132</Text>
        </View>
        <View style={styles.row}>
          <MaterialIcons name="email" size={16} color="#637488" style={styles.icon} />
          <Text style={styles.info}>john.appleseed@hungrylion.com</Text>
        </View>
      </View>

      <View style={styles.linkGroup}>
        <LinkItem icon="refresh-ccw" label="Contact Support" />
        <LinkItem icon="help-circle" label="FAQs" />
        <LinkItem icon="credit-card" label="Payment Settings" />
      </View>

      <TouchableOpacity style={styles.logoutBtn}>
        <Feather name="log-out" size={24} color="#ef4444" />
        <Text style={styles.logoutText}>LOGOUT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const LinkItem = ({ icon, label }: { icon: keyof typeof Feather.glyphMap; label: string }) => (
  <TouchableOpacity style={styles.linkItem}>
    <View style={styles.linkIconWrapper}>
      <Feather name={icon} size={20} color="#111418" />
    </View>
    <Text style={styles.linkLabel}>{label}</Text>
    <Feather name="chevron-right" size={20} color="#ccc" style={styles.arrowIcon} />
  </TouchableOpacity>
);


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 24,
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  profileImage: {
    width: 112,
    height: 112,
    borderRadius: 56,
    marginBottom: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111418",
  },
  subtitle: {
    fontSize: 16,
    color: "#637488",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  icon: {
    marginRight: 8,
  },
  info: {
    fontSize: 14,
    color: "#637488",
  },
  linkGroup: {
    gap: 12,
  },
  linkItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 1,
    marginBottom: 8,
  },
  linkIconWrapper: {
    backgroundColor: "#e0e7ff",
    padding: 8,
    borderRadius: 8,
  },
  linkLabel: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#111418",
    fontWeight: "500",
  },
  arrowIcon: {
    marginLeft: "auto",
  },
  logoutBtn: {
    marginTop: 32,
    flexDirection: "row",
    backgroundColor: "#fee2e2",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutText: {
    marginLeft: 8,
    color: "#ef4444",
    fontWeight: "bold",
    fontSize: 16,
  },
});
