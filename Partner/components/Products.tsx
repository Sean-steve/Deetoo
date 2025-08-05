import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView, StyleSheet, 
  Dimensions 
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type ProductsNavProp = NativeStackNavigationProp<RootStackParamList, 'ProductScreen'>;


type Product = {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  available: boolean;
};

const products: Product[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    price: '$12.99',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6yCn3qX_MVm0Zm41kzokGpQeI6NkFGIJD0JezWvdCXKYapV8KVyrVfDxcrgVBAkxsMG64xcY0RC2s3H_2kVRfbgAWXBr81z0QbxcoA8Q_GMN4YM-kwYFULAyg2pJlK9_aMKbZ060N3ke9vjykA4Z7NTMl1wd9NgLoaq7_u_GqK0zRxV7ehCbPhXQ-UFkmw65TeOFS9pKRxE6RBl50f_bq8ysoyr_tp4B8aB2Y6Uzf-0dMASM2oFYZo8i10VM-nK60Jp51gUbeN1c',
    available: true,
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    price: '$14.99',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2somnNiagbBl2s2U-K-LE18DtJ_MZ6Nn1sghhCVAnjD1qYTrt7nO4LE7_0w_3-mZ_GhR81-28pDrhLtbOeFhrl_NoPz90Ekc8oCAzizy68xVm80qFS8LBhESGUQ9PryxKEKD5g41zQQAk4W7tNFQEQn2qAzgwVEwipvFu7bwcRf06VXKjgDsjpZrFrx0l_7GMQFcAPaEEfaQWYFF46DErM1GVLPext_hstRni3jAyHc2_fsJ6daaOyvdR_w3H48fa1Adhc8rH3k0',
    available: true,
  },
  {
    id: '3',
    name: 'Classic Burger',
    price: '$9.99',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb6YPmctx6jNPoGN3xrULMDGvGBV_IlWzKKP0Y5p-UnPenCn-FqvGBMiQpXwW8kFH78OlreOINEWiucZpIlpRikd-kVBmWxREg-HBbscTu1tWwWj4MypJen4e5K3TE55yiXH5Askmv14Cdcg-w2MY0Lt4DZc5ltkCpD9gvdty0ymfE7MjZQwmZDUi2-pPl6aamQx5LjrrWp60h3jHcMnqPeZwC7zxBbwLwhoDoVcccls9sV-pfL6dnu_Y1GTH2CR7n_dR68nuRzWg',
    available: false,
  },
];

const ProductScreen = () => {
  const navigation = useNavigation<ProductsNavProp>();
  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back" size={24} color="#6b7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Products</Text>
        <TouchableOpacity>
          <MaterialIcons name="more-vert" size={24} color="#6b7280" />
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <ScrollView style={styles.listContainer}>
        {products.map((p) => (
          <View key={p.id} style={styles.productRow}>
            <Image source={{ uri: p.imageUrl }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <View style={styles.productHeader}>
                <Text style={styles.productName}>{p.name}</Text>
                <TouchableOpacity>
                  <MaterialIcons name="edit" size={20} color="#6b7280" />
                </TouchableOpacity>
              </View>
              <Text style={styles.productPrice}>{p.price}</Text>
              <View style={styles.availabilityRow}>
                <Text
                  style={[
                    styles.availabilityText,
                    !p.available && styles.unavailableText,
                  ]}
                >
                  {p.available ? 'Available' : 'Not Available'}
                </Text>
                <TouchableOpacity style={styles.switchTouchable}>
                  <View
                    style={[
                      styles.switchTrack,
                      p.available && styles.switchTrackOn,
                    ]}
                  >
                    <View
                      style={[
                        styles.switchThumb,
                        p.available && styles.switchThumbOn,
                      ]}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddProduct')}>
          <MaterialIcons name="add" size={24} color="#fff" />
          <Text style={styles.addBtnText}>Add New Product</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductScreen;


const { width } = Dimensions.get('window');

const styles= StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f0f2f5' },
  header: {
    height: 64,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111418' },
  listContainer: { flex: 1 },
  productRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderBottomColor: '#e5e7eb',
    borderBottomWidth: 1,
  },
  productImage: { width: 80, height: 80, borderRadius: 8 },
  productInfo: { flex: 1, marginLeft: 12 },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productName: { fontSize: 16, fontWeight: '600', color: '#111418' },
  productPrice: { marginTop: 4, fontSize: 16, fontWeight: 'bold', color: '#111418' },
  availabilityRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  availabilityText: { fontSize: 14, fontWeight: '500', color: '#4b5563' },
  unavailableText: { color: '#9ca3af' },
  switchTouchable: { padding: 8 },
  switchTrack: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    padding: 2,
  },
  switchTrackOn: { backgroundColor: '#0c7ff2' },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    transform: [{ translateX: 0 }],
    transitionDuration: '200ms',
  },
  switchThumbOn: { transform: [{ translateX: 20 }] },
  footer: {
    position: 'absolute',
    bottom: 0,
    width,
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  addBtn: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#0c7ff2',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
