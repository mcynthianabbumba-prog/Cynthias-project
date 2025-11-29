import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const PINTEREST_RED = '#E60023';
const BACKGROUND_COLOR = '#FFFFFF';
const TEXT_PRIMARY = '#111111';
const TEXT_SECONDARY = '#767676';
const BORDER_COLOR = '#E9E9E9';
const SEARCH_BG = '#F5F5F5';

const { width } = Dimensions.get('window');
const CATEGORY_SIZE = (width - 48) / 3; // 3 columns with padding

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock categories - in a real app, this would come from an API
  const categories = [
    { id: 1, emoji: '👥', title: 'People', color: '#FF6B6B' },
    { id: 2, emoji: '🍽️', title: 'Food', color: '#4ECDC4' },
    { id: 3, emoji: '👒', title: 'Fashion', color: '#FFE66D' },
    { id: 4, emoji: '💬', title: 'Quotes', color: '#95E1D3' },
    { id: 5, emoji: '🔨', title: 'DIY', color: '#F38181' },
    { id: 6, emoji: '👸', title: 'Beauty', color: '#AA96DA' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>Search</ThemedText>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={TEXT_SECONDARY} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for ideas"
            placeholderTextColor={TEXT_SECONDARY}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.cameraIcon}>
            <Ionicons name="camera-outline" size={20} color={TEXT_SECONDARY} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Grid */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.gridContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[styles.categoryCard, { width: CATEGORY_SIZE, height: CATEGORY_SIZE }]}
              activeOpacity={0.8}
              onPress={() => {
                // Navigate to category or search results
                router.push({
                  pathname: '/chat',
                  params: { id: category.id.toString(), name: category.title }
                });
              }}
            >
              <View style={[styles.categoryEmojiContainer, { backgroundColor: category.color + '20' }]}>
                <ThemedText style={styles.categoryEmoji}>{category.emoji}</ThemedText>
              </View>
              <ThemedText style={styles.categoryTitle} numberOfLines={1}>
                {category.title}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SEARCH_BG,
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: TEXT_PRIMARY,
  },
  cameraIcon: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  categoryCard: {
    backgroundColor: BACKGROUND_COLOR,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    padding: 16,
  },
  categoryEmojiContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryEmoji: {
    fontSize: 32,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_PRIMARY,
    textAlign: 'center',
  },
});

