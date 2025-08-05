import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Switch,
  StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'HomeScreen'>;

export interface Request {
  id: string;
  customer: string;
  vendor: string;
}

export const requests: Request[] = [
  { id: "1", customer: "Sarah", vendor: "The Daily Grind" },
  { id: "2", customer: "David", vendor: "Pizza Palace" },
  { id: "3", customer: "Emily", vendor: "Sushi Spot" },
  { id: "4", customer: "Michael", vendor: "Burger Barn" },
];



export default function HomeScreen() {
  const navigation = useNavigation<HomeNavProp>();
  const [online, setOnline] = React.useState(true);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('AccountScreen')}>
        <Image
          source={{
            uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYzPYAhvF7QdF9cqzCx-CIAK2GKfH7w32oOanP5PsCE-RSb8_dnwWNdEygojdDYD0UTXUsPl_lagFBeBdf2drDwDosLyNGZYuTYIS2QU9yK6UcV7YAwW993fkhyOZYED81TEtTKi6XF7Y9KTx-v9_GEWv7MPzCLq0lgPS955CkUforVaiaY8WxvZ_LK6huDGllxSMscPtC3VqpYHgoo5eMifPbSU4QUOehBd0UlK6-iy0omvkrSdWKkxIoKnJMDE4bV4izPljESHI",
          }}
          style={styles.avatar}
        />
        </TouchableOpacity>
        <Text style={styles.title}>Dashboard</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="settings-outline" size={24} color="gray" />
        </TouchableOpacity>
      </View>

      {/* Online Toggle */}
      <View style={styles.statusCard}>
        <Text style={styles.statusText}>You are Online</Text>
        <Switch
          value={online}
          onValueChange={setOnline}
          trackColor={{ true: "#197fe5", false: "#ccc" }}
          thumbColor="#fff"
        />
      </View>

      {/* New Requests */}
      <Text style={styles.sectionTitle}>New Requests</Text>
      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.requestList}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.requestCard} onPress={() => navigation.navigate('OrderDetails')}>
            <View>
              
              <Text style={styles.customerText}>
                Customer: {item.customer}
              </Text>
              <Text style={styles.vendorText}>Vendor: {item.vendor}</Text>
            
            </View>
            <TouchableOpacity style={styles.acceptButton} onPress={() => navigation.navigate('DeliveryTracking')}>
              <Text style={styles.acceptText}>Accept</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb", // Tailwind bg-gray-50
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
    paddingBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827", // Tailwind text-gray-900
  },
  statusCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  statusText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  requestList: {
    paddingBottom: 32,
  },
  requestCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  customerText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
  },
  vendorText: {
    fontSize: 14,
    color: "#6b7280", // Tailwind text-gray-500
  },
  acceptButton: {
    backgroundColor: "#197fe5",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  acceptText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
});
