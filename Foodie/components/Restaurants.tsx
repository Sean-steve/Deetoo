import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';



interface Restaurant {
  id: string;
  name: string;
  rating: number;
  cuisine: string;
  price: string;
  deliveryTime: string;
  deliveryFee: string;
  image: string;
}

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'The Burger Joint',
    rating: 4.5,
    cuisine: 'American',
    price: '$$',
    deliveryTime: '20–30 min',
    deliveryFee: '0.99 delivery fee',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
  },
  {
    id: '2',
    name: 'Sushi Express',
    rating: 4.2,
    cuisine: 'Japanese',
    price: '$$',
    deliveryTime: '30–45 min',
    deliveryFee: '1.99 delivery fee',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
  },
  {
    id: '3',
    name: 'Pizza Palace',
    rating: 4.7,
    cuisine: 'Italian',
    price: '$$',
    deliveryTime: '25–35 min',
    deliveryFee: 'Free delivery',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092',
  },
  {
    id: '4',
    name: 'Taco Fiesta',
    rating: 4.3,
    cuisine: 'Mexican',
    price: '$',
    deliveryTime: '15–25 min',
    deliveryFee: '0.99 delivery fee',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092',
  },
  {
    id: '5',
    name: 'Noodle House',
    rating: 4.6,
    cuisine: 'Asian',
    price: '$$',
    deliveryTime: '20–30 min',
    deliveryFee: '1.49 delivery fee',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
  },
];

type RestaurantNavProp = NativeStackNavigationProp<RootStackParamList, 'RestaurantList'>;

export default function RestaurantsList() {
  const navigation = useNavigation<RestaurantNavProp>();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.title}>Restaurants</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.filters}>
        <TouchableOpacity style={styles.filterButton}><Text>Sort</Text></TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}><Text>Price</Text></TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}><Text>Dietary</Text></TouchableOpacity>
      </View>


<FlatList
  data={restaurants}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate('MenuScreen')}>
      <View style={styles.restaurantItem}>
        <View style={styles.restaurantInfo}>
          <Text style={styles.deliveryTime}>{item.delivery}</Text>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.meta}>{item.rating} · {item.cuisine} · {item.price}</Text>
        </View>
        <Image
          source={typeof item.image === 'string' ? { uri: item.image } : item.image}
          style={styles.image}
        />
      </View>
    </TouchableOpacity>
  )}
  contentContainerStyle={styles.listContent}
/>


      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeScreen')}><Ionicons name="home" size={24} color="#111518" /><Text style={styles.navTextActive}>Home</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Ionicons name="search" size={24} color="#60778a" /><Text style={styles.navText}>Search</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('MenuScreen')}><MaterialCommunityIcons name="receipt" size={24} color="#60778a" /><Text style={styles.navText}>Orders</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><FontAwesome name="user-circle" size={24} color="#60778a" /><Text style={styles.navText}>Account</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// styles/RestaurantsListScreen.styles.ts

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },

  filters: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },

  filterButton: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 80,
  },

  restaurantItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  restaurantInfo: {
    flex: 1,
    marginRight: 12,
  },

  deliveryTime: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 2,
  },

  meta: {
    fontSize: 14,
    color: '#6b7280',
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#e5e7eb',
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







