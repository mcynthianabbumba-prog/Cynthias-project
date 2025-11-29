import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const PINTEREST_RED = '#E60023';
const BACKGROUND_COLOR = '#FFFFFF';
const TEXT_PRIMARY = '#111111';
const TEXT_SECONDARY = '#767676';
const BORDER_COLOR = '#E9E9E9';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 2;
const GAP = 8;
const PIN_WIDTH = (width - (GAP * (COLUMN_COUNT + 1))) / COLUMN_COUNT;

export default function HomeScreen() {
  // Mock pins data - in a real app, this would come from an API
  const pins = [
    { id: 1, image: '🌴', title: 'Tropical Paradise', height: 280 },
    { id: 2, image: '🌅', title: 'Sunset Beach', height: 320 },
    { id: 3, image: '🏖️', title: 'Beach Vibes', height: 240 },
    { id: 4, image: '🌊', title: 'Ocean Waves', height: 300 },
    { id: 5, image: '🌺', title: 'Tropical Flowers', height: 260 },
    { id: 6, image: '☀️', title: 'Summer Days', height: 290 },
    { id: 7, image: '🏝️', title: 'Island Life', height: 270 },
    { id: 8, image: '🌴', title: 'Palm Trees', height: 310 },
    { id: 9, image: '🌅', title: 'Golden Hour', height: 250 },
    { id: 10, image: '🏖️', title: 'Sandy Beaches', height: 280 },
  ];

  // Organize pins into columns for masonry layout
  const columns: typeof pins[][] = [[], []];
  pins.forEach((pin, index) => {
    columns[index % COLUMN_COUNT].push(pin);
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <ThemedText style={styles.headerTitle}>Home</ThemedText>
          <View style={styles.headerRight}>
            <ThemedText style={styles.headerSubtitle}>For you</ThemedText>
          </View>
        </View>
      </View>

      {/* Pinterest Logo (centered) */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <ThemedText style={styles.logoText}>P</ThemedText>
        </View>
      </View>

      {/* Masonry Grid */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.gridContainer}>
          {columns.map((column, columnIndex) => (
            <View key={columnIndex} style={styles.column}>
              {column.map((pin) => (
                <TouchableOpacity
                  key={pin.id}
                  style={[styles.pin, { width: PIN_WIDTH, height: pin.height }]}
                  activeOpacity={0.9}
                  onPress={() => {
                    // Navigate to chat or pin detail
                    router.push({
                      pathname: '/chat',
                      params: { id: pin.id.toString(), name: pin.title }
                    });
                  }}
                >
                  <View style={styles.pinImage}>
                    <ThemedText style={styles.pinEmoji}>{pin.image}</ThemedText>
                  </View>
                  <View style={styles.pinOverlay}>
                    <ThemedText style={styles.pinTitle} numberOfLines={2}>
                      {pin.title}
                    </ThemedText>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Floating Create Button */}
      <TouchableOpacity 
        style={styles.fab}
        activeOpacity={0.8}
        onPress={() => {
          // Navigate to create pin screen or show modal
          router.push('/modal');
        }}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_PRIMARY,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: TEXT_SECONDARY,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PINTEREST_RED,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  gridContainer: {
    flexDirection: 'row',
    paddingHorizontal: GAP,
    paddingTop: GAP,
  },
  column: {
    flex: 1,
    marginHorizontal: GAP / 2,
  },
  pin: {
    marginBottom: GAP,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    overflow: 'hidden',
    position: 'relative',
  },
  pinImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8E8E8',
  },
  pinEmoji: {
    fontSize: 60,
  },
  pinOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 12,
  },
  pinTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: PINTEREST_RED,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
