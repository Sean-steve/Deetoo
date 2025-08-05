import React from 'react';
import { View, Text, TextInput, ScrollView, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

const categories = [
  { title: 'All', image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092' },
  { title: 'Pizza', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349' },
  { title: 'Sushi', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c' },
  { title: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349' },
  { title: 'Mexican', image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092' },
];

const featured = [
  { name: 'The Italian Place', time: '4.5 · 30-45 min', image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092' },
  { name: 'Cozy Corner Cafe', time: '4.2 · 20-30 min', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349' },
  { name: 'Fine Dining Delights', time: '4.8 · 45-60 min', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c' },
];

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'HomeScreen'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavProp>();
  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={24} color="#60778a" />
        <TextInput
          placeholder="Search for restaurants or food"
          placeholderTextColor="#60778a"
          style={styles.searchInput}
        />
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {categories.map((cat, index) => (
          <View key={index} style={styles.categoryItem}>
            <ImageBackground source={{ uri: cat.image }} style={styles.categoryImage} imageStyle={styles.imageRadius} />
            <Text style={styles.categoryText}>{cat.title}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Featured Section */}
      <Text style={styles.featuredHeader}>Featured Restaurants</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScroll}>
        {featured.map((res, index) => (
          <View key={index} style={styles.featuredItem}>
            <TouchableOpacity onPress={() => navigation.navigate('RestaurantList')}>
            <ImageBackground source={{ uri: res.image }} style={styles.featuredImage} imageStyle={styles.imageRadius} />
            </TouchableOpacity>
            <Text style={styles.restaurantName}>{res.name}</Text>
            <Text style={styles.restaurantInfo}>{res.time}</Text>
          </View>
        ))}
      </ScrollView>

       <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScroll}>
        {featured.map((res, index) => (
          <View key={index} style={styles.featuredItem}>
            <TouchableOpacity onPress={() => navigation.navigate('RestaurantList')}>
            <ImageBackground source={{ uri: res.image }} style={styles.featuredImage} imageStyle={styles.imageRadius} />
            </TouchableOpacity>
            <Text style={styles.restaurantName}>{res.name}</Text>
            <Text style={styles.restaurantInfo}>{res.time}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeScreen')}><Ionicons name="home" size={24} color="#111518" /><Text style={styles.navTextActive}>Home</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Ionicons name="search" size={24} color="#60778a" /><Text style={styles.navText}>Search</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('MenuScreen')}><MaterialCommunityIcons name="receipt" size={24} color="#60778a" /><Text style={styles.navText}>Orders</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><FontAwesome name="user-circle" size={24} color="#60778a" /><Text style={styles.navText}>Account</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#f0f2f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 16,
    color: '#111518',
  },
  categoryScroll: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  categoryImage: {
    width: 40,
    height: 40,
    marginBottom: 4,
  },
  imageRadius: {
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#60778a',
    fontWeight: 'bold',
  },
  featuredHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111518',
    marginVertical: 12,
  },
  featuredScroll: {
    paddingVertical: 10,
  },
  featuredItem: {
    width: 140,
    marginRight: 16,
  },
  featuredImage: {
    height: 120,
    marginBottom: 6,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111518',
  },
  restaurantInfo: {
    fontSize: 13,
    color: '#60778a',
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
    