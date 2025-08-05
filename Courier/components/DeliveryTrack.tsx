import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground, ScrollView, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type DeliveryNavProp = NativeStackNavigationProp<RootStackParamList, 'DeliveryTracking'>;
 const DeliveryTracking = () => {
  const navigation = useNavigation<DeliveryNavProp>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="arrow-back" size={24} color="#0e141b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delivery Tracking</Text>
      </View>
      <View style={styles.mapContainer}>
        <ImageBackground
          source={{
            uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7eUssbBA0cjiPKMSdKYeApsGcwjrXU8OSOdsYtOOuvrqPFJfQjYVy4gxH8cW9q9qHIImCecs-5O-GyM1ZT-Chn_wdQsQNAGPiSA_lFqd__NmcPeh_Wan12d0a_X8ThPVleirzBttFNmF4p76meoigTLdPUyFMVILwgeFHGtpkJlKICNfmfeTAPsOfn9F6Xml_XuX2xrpOOXISEFTd_F2diRwyrf5e5g6DebHzrsK2sXlxfbtZLNEJvuIJylJjQXgo3NpST_ZZSco',
          }}
          resizeMode="cover"
          style={styles.mapImage}
        >
          <View style={styles.floatingButtons}>
            <View style={styles.verticalButtonGroup}>
              <TouchableOpacity style={styles.smallIconButton}>
                <MaterialIcons name="add" size={24} color="#0e141b" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.smallIconButton}>
                <MaterialIcons name="remove" size={24} color="#0e141b" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.smallIconButton}>
              <MaterialIcons name="near-me" size={24} color="#0e141b" />
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
      <View style={styles.bottomSheet}>
        <View style={styles.bottomHandle} />

        <ScrollView contentContainerStyle={styles.bottomContent}>
        
          <View style={styles.card}>
            <View style={styles.cardIcon}>
              <MaterialIcons name="local-shipping" size={28} color="#0e141b" />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.orderTitle}>Order #12345</Text>
              <Text style={styles.orderSubtitle}>Pizza Place</Text>
            </View>
            <Text style={styles.orderStatus}>Picked Up</Text>
          </View>

       
          <View style={styles.timeline}>
           
            <View style={styles.timelineItem}>
              <View style={styles.timelineIcon}>
                <MaterialIcons name="storefront" size={18} color="#64748b" />
              </View>
              <View>
                <Text style={styles.timelineText}>123 Main St, San Francisco</Text>
                <Text style={styles.timelineSub}>Pick up location</Text>
              </View>
            </View>

            
            <View style={styles.timelineItem}>
              <View style={[styles.timelineIcon, styles.timelineCurrent]}>
                <MaterialIcons name="person-pin-circle" size={18} color="white" />
              </View>
              <View>
                <Text style={styles.timelineText}>You are here</Text>
                <Text style={styles.timelineSub}>Estimated arrival: 5:32 PM</Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineIcon}>
                <MaterialIcons name="home" size={18} color="#64748b" />
              </View>
              <View>
                <Text style={styles.timelineText}>456 Oak Ave, San Francisco</Text>
                <Text style={styles.timelineSub}>Delivery address</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.callButton}>
              <MaterialIcons name="call" size={20} color="white" />
              <Text style={styles.callText}>Call Customer</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.messageButton}>
              <MaterialIcons name="chat" size={20} color="#0e141b" />
              <Text style={styles.messageText}>Message</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default DeliveryTracking;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
    backgroundColor: '#f8fafc',
    zIndex: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    paddingRight: 40,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0e141b',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapImage: {
    flex: 1,
  },
  floatingButtons: {
    position: 'absolute',
    top: 16,
    right: 16,
    gap: 12,
    alignItems: 'flex-end',
  },
  verticalButtonGroup: {
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  smallIconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  bottomHandle: {
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardText: {
    flex: 1,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0e141b',
  },
  orderSubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  orderStatus: {
    fontSize: 13,
    fontWeight: '500',
    color: '#059669',
    backgroundColor: '#d1fae5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  timeline: {
    paddingLeft: 12,
    borderLeftWidth: 1,
    borderLeftColor: '#e2e8f0',
    gap: 12,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  timelineIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineCurrent: {
    backgroundColor: '#3b82f6',
  },
  timelineText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0e141b',
  },
  timelineSub: {
    fontSize: 12,
    color: '#64748b',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  callButton: {
    flex: 1,
    backgroundColor: '#197fe5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 12,
  },
  callText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  messageButton: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 12,
  },
  messageText: {
    color: '#0e141b',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

