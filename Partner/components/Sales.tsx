import React from "react";
import { View, Text, ScrollView, ImageBackground, Pressable, StyleSheet, TouchableOpacity } from "react-native";
import { Feather, MaterialCommunityIcons, FontAwesome5, AntDesign } from "@expo/vector-icons";
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type SalesNavProp = NativeStackNavigationProp<RootStackParamList, 'SalesScreen'>;

const SalesScreen = () => {
  const navigation = useNavigation<SalesNavProp>();
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable>
          <AntDesign name="arrowleft" size={24} color="black" />
        </Pressable>
        <Text style={styles.headerTitle}>Sales</Text>
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Summary */}
        <Text style={styles.sectionTitle}>Summary</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <Text style={styles.cardLabel}>Total sales</Text>
            <Text style={styles.cardValue}>$1,250</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.cardLabel}>Average order value</Text>
            <Text style={styles.cardValue}>$25</Text>
          </View>
          <View style={styles.summaryCardFull}>
            <Text style={styles.cardLabel}>Total orders</Text>
            <Text style={styles.cardValue}>50</Text>
          </View>
        </View>

        {/* Top Selling Items */}
        <Text style={styles.sectionTitle}>Top selling items</Text>
        <View style={styles.itemList}>
          {[
            {
              name: "Chicken Sandwich",
              sold: "10 units sold",
              image:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuBjLZGMJICKsHfhUgqKAABmVRBxSO5dPfFYjKTeXMGw5SC2WQlqRsSJigjy7c6FlsFkrspGXnwXmNIRoYhOYdNamxIVd4alGXlbkJSy4fuxRm_k5o1gZPxTDehwVlxk3njPhUrWhqu3uz7pORZTwd1A40ltOyaMTFWvs-b3uwMjiojnwCTx-WuhpR3wQUtTlDz1o0zTAwQUXpHNmKwzPmeFTTkL981achGomzQe6t85ilWB77i2Xor7j_qm5E_owBtI5MhHZ02hEbU",
            },
            {
              name: "Fries",
              sold: "8 units sold",
              image:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCukynWBUJ3LqzzZhg5YxqY8wNqXRzlu8BVlj3A9aut2jEadvy1z8gkoaIX8gcpqGWRUewaOiIQzPnLSC7zJ7q7RJTDUqC9xyFDuvpYcLBzUBLd5gR6MZEygeC72OFnS2ay_afO339H1yofFNpaGgCrXWjAaBdk9XcIVIA8AHQ8UoUYopkygTNDH89-gCagTEXdeLidsbF9-X53H6EQnZXLtzpRr_1ar0tGcji2uiB0ZtywcFo4VDlzFxg3NnZz2MdHi1TrqvZ5E3g",
            },
            {
              name: "Coke",
              sold: "5 units sold",
              image:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuDlmjYADc6tOgf5sID4TQfgdwtUMqA_CNClt_OcUL_LhoW699EWHzsVxlIVgsc_xOSubqXYzQvHbTn3W_zpHnSZo7FWiyKvmFsVh_C0K842Nnm1QUMjiNccVuzCP57IgxVWkbGJSXKQl8nmZYHk-C3y9xqpeLRr-Jc6FAV6U5hEXfNEEK_z8WKNPjxzyYsTGFKpW1hmKLi1ZoFQCJjTYbmCdnCdLU8YtyHx57URZzSwwoAfOkRdFwJu3JOP7ai-5QzteAnCOlVIRIc",
            },
          ].map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <ImageBackground source={{ uri: item.image }} style={styles.itemImage} imageStyle={{ borderRadius: 12 }} />
              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemSub}>{item.sold}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Reports */}
        <Text style={styles.sectionTitle}>Reports</Text>
        <View style={styles.reportCard}>
          <View style={styles.reportIcon}>
            <Feather name="download" size={24} color="#0c7ff2" />
          </View>
          <Text style={styles.reportLabel}>Download sales report</Text>
          <Feather name="chevron-right" size={24} color="gray" />
        </View>
      </ScrollView>

      {/* Footer Navigation */}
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

export default SalesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  header: {
    backgroundColor: "#fff",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginRight: 24,
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    paddingBottom: 12,
    paddingHorizontal: 8,
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },
  summaryCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 12,
  },
  summaryCardFull: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 12,
  },
  cardLabel: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
  },
  itemList: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 8,
    marginBottom: 20,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  itemImage: {
    width: 64,
    height: 64,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  itemSub: {
    fontSize: 12,
    color: "#6b7280",
  },
  reportCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 16,
    gap: 16,
  },
  reportIcon: {
    backgroundColor: "#dbeafe",
    padding: 12,
    borderRadius: 12,
  },
  reportLabel: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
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
