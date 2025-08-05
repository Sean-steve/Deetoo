import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

const categories = ['Featured', 'Burgers', 'Sides', 'Drinks'];

const menuItems = [
  {
    id: '1',
    category: 'Featured',
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty, melted cheddar, lettuce, tomato, and our signature sauce.',
    price: '$9.99',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
  {
    id: '2',
    category: 'Featured',
    name: 'Spicy Chicken Sandwich',
    description: 'Crispy chicken breast, pepper jack cheese, jalapenos, and a spicy mayo.',
    price: '$10.49',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
  {
    id: '3',
    category: 'Featured',
    name: 'Veggie Burger',
    description: 'Plant-based patty, avocado, sprouts, and a tangy vinaigrette.',
    price: '$8.99',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
  {
    id: '4',
    category: 'Burgers',
    name: 'Double Bacon Burger',
    description: 'Two beef patties, crispy bacon, swiss cheese, and a smoky BBQ sauce.',
    price: '$12.99',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
  {
    id: '5',
    category: 'Sides',
    name: 'Crispy Fries',
    description: 'Golden, crispy fries seasoned to perfection.',
    price: '$3.49',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
  {
    id: '6',
    category: 'Sides',
    name: 'Onion Rings',
    description: 'Thick-cut onion rings with a crunchy batter.',
    price: '$4.29',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
  {
    id: '7',
    category: 'Drinks',
    name: 'Soda',
    description: 'Choose from a variety of refreshing soda flavors.',
    price: '$2.49',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
  {
    id: '8',
    category: 'Drinks',
    name: 'Milkshake',
    description: 'Creamy milkshake in chocolate, vanilla, or strawberry.',
    price: '$5.99',
    image: ('https://images.unsplash.com/photo-1546069901-ba9599a7e63c'),
  },
];

type MenuNavProp = NativeStackNavigationProp<RootStackParamList, 'MenuScreen'>;
export default function MenuScreen() {

  const navigation = useNavigation<MenuNavProp>();
  const [selectedCategory, setSelectedCategory] = useState('Featured');

  const filteredItems = menuItems.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.title}>The Burger Joint</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.tabs}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}>
            <Text
              style={
                selectedCategory === category
                  ? [styles.tabItem, styles.tabItemActive]
                  : styles.tabItem
              }>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View style={styles.itemInfo}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDesc}>{item.description}</Text>
              <View style={styles.priceTag}>
                <Text style={styles.priceText}>{item.price}</Text>
              </View>
            </View>
            <Image source={typeof item.image === 'string' ? { uri: item.image }:item.image} style={styles.itemImage} />
          </View>
        )}
      />

      <TouchableOpacity style={styles.cartButtonContainer}  onPress={() => navigation.navigate('OrderDetails')}>
        <Ionicons name="cart-outline" size={20} color="#fff" />
        <Text style={styles.cartButtonText}>View Cart (2)</Text>
      </TouchableOpacity>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },

  tabItem: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
    paddingBottom: 6,
  },

  tabItemActive: {
    color: '#111827',
    borderBottomWidth: 2,
    borderBottomColor: '#111827',
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  itemInfo: {
    flex: 1,
    marginRight: 12,
  },

  category: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },

  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },

  itemDesc: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },

  priceTag: {
    backgroundColor: '#f3f4f6',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  priceText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },

  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#e5e7eb',
  },

  cartButtonContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cartButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
