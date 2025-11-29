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

export default function ProfileScreen() {
  // Mock user data - in a real app, this would come from an API
  const userName = 'Cynthia';
  const userBio = 'Lover of creativity\nSharing inspiration daily';
  const stats = {
    pins: 120,
    followers: '1.2k',
    following: 540,
  };

  // Mock pin categories
  const pinCategories = [
    { id: 1, emoji: '🍂', title: 'Fashion ideas', color: '#FF6B6B' },
    { id: 2, emoji: '🏠', title: 'Kitchen decor', color: '#4ECDC4' },
    { id: 3, emoji: '🌿', title: 'DIY projects', color: '#FFE66D' },
    { id: 4, emoji: '🎈', title: 'Birthday ideas', color: '#95E1D3' },
    { id: 5, emoji: '🌊', title: 'Nature ideas', color: '#F38181' },
    { id: 6, emoji: '🎨', title: 'Wallpaper ideas', color: '#AA96DA' },
  ];

  // Organize pins into columns for masonry layout
  const columns: typeof pinCategories[][] = [[], []];
  pinCategories.forEach((pin, index) => {
    columns[index % COLUMN_COUNT].push(pin);
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>Profile</ThemedText>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <ThemedText style={styles.avatarEmoji}>👩</ThemedText>
              </View>
            </View>
            <View style={styles.profileActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="add" size={24} color={TEXT_PRIMARY} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="settings-outline" size={24} color={TEXT_PRIMARY} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="share-outline" size={24} color={TEXT_PRIMARY} />
              </TouchableOpacity>
            </View>
          </View>

          <ThemedText style={styles.userName}>{userName}</ThemedText>
          <ThemedText style={styles.userBio}>{userBio}</ThemedText>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>Pins {stats.pins}</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>Followers {stats.followers}</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>Following {stats.following}</ThemedText>
            </View>
          </View>

          <View style={styles.createPinsSection}>
            <ThemedText style={styles.createPinsText}>Create Pins</ThemedText>
          </View>
        </View>

        {/* Pin Categories Grid */}
        <View style={styles.gridContainer}>
          {columns.map((column, columnIndex) => (
            <View key={columnIndex} style={styles.column}>
              {column.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[styles.categoryPin, { width: PIN_WIDTH, height: PIN_WIDTH }]}
                  activeOpacity={0.9}
                  onPress={() => {
                    router.push({
                      pathname: '/chat',
                      params: { id: category.id.toString(), name: category.title }
                    });
                  }}
                >
                  <View style={[styles.categoryPinImage, { backgroundColor: category.color + '20' }]}>
                    <ThemedText style={styles.categoryPinEmoji}>{category.emoji}</ThemedText>
                  </View>
                  <View style={styles.categoryPinOverlay}>
                    <ThemedText style={styles.categoryPinTitle} numberOfLines={2}>
                      {category.title}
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
          router.push('/modal');
        }}
      >
        <View style={styles.fabContent}>
          <ThemedText style={styles.fabText}>Add/Create</ThemedText>
        </View>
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
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_PRIMARY,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  profileSection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: BORDER_COLOR,
  },
  avatarEmoji: {
    fontSize: 40,
  },
  profileActions: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
    justifyContent: 'flex-end',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: TEXT_PRIMARY,
    marginBottom: 8,
  },
  userBio: {
    fontSize: 15,
    color: TEXT_SECONDARY,
    lineHeight: 22,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '600',
    color: TEXT_PRIMARY,
  },
  createPinsSection: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: BORDER_COLOR,
  },
  createPinsText: {
    fontSize: 16,
    fontWeight: '600',
    color: TEXT_PRIMARY,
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
  categoryPin: {
    marginBottom: GAP,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    overflow: 'hidden',
    position: 'relative',
  },
  categoryPinImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryPinEmoji: {
    fontSize: 40,
  },
  categoryPinOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 12,
  },
  categoryPinTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    minWidth: 120,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2C2C2C',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabContent: {
    paddingHorizontal: 16,
  },
  fabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

