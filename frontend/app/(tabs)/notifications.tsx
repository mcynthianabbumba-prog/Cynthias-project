import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const PINTEREST_RED = '#E60023';
const BACKGROUND_COLOR = '#FFFFFF';
const TEXT_PRIMARY = '#111111';
const TEXT_SECONDARY = '#767676';
const BORDER_COLOR = '#E9E9E9';

export default function NotificationsScreen() {
  // Mock notifications - in a real app, this would come from an API
  const notifications = [
    { 
      id: 1, 
      user: 'Anna', 
      message: 'pinned your post', 
      avatar: '👩',
      time: '2h ago',
      type: 'pin'
    },
    { 
      id: 2, 
      user: 'John', 
      message: 'I like this fashion', 
      avatar: '👨',
      time: '3h ago',
      type: 'like'
    },
    { 
      id: 3, 
      user: 'Sarah', 
      message: 'I love it', 
      avatar: '👩',
      time: '5h ago',
      type: 'comment'
    },
    { 
      id: 4, 
      user: 'Mike', 
      message: 'Shared a pin', 
      avatar: '👨',
      time: '1d ago',
      type: 'share'
    },
    { 
      id: 5, 
      user: 'Emma', 
      message: 'New fashion in town', 
      avatar: '👩',
      time: '1d ago',
      type: 'pin'
    },
    { 
      id: 6, 
      user: 'David', 
      message: 'I love the hair style', 
      avatar: '👨',
      time: '2d ago',
      type: 'comment'
    },
  ];

  const getInitials = (name: string) => {
    return name[0].toUpperCase();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <ThemedText style={styles.headerTitle}>Notification</ThemedText>
          <View style={styles.headerRight}>
            <ThemedText style={styles.headerSubtitle}>Notifications</ThemedText>
            <Ionicons name="notifications-outline" size={20} color={TEXT_SECONDARY} style={styles.bellIcon} />
          </View>
        </View>
      </View>

      {/* Notifications List */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {notifications.map((notification) => (
          <TouchableOpacity
            key={notification.id}
            style={styles.notificationItem}
            activeOpacity={0.7}
            onPress={() => {
              // Navigate to notification detail or related content
              router.push({
                pathname: '/chat',
                params: { id: notification.id.toString(), name: notification.user }
              });
            }}
          >
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <ThemedText style={styles.avatarEmoji}>{notification.avatar}</ThemedText>
              </View>
            </View>
            <View style={styles.notificationContent}>
              <ThemedText style={styles.notificationText}>
                <ThemedText style={styles.userName}>{notification.user} </ThemedText>
                {notification.message}
              </ThemedText>
              <ThemedText style={styles.notificationTime}>{notification.time}</ThemedText>
            </View>
          </TouchableOpacity>
        ))}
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
    gap: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: TEXT_SECONDARY,
  },
  bellIcon: {
    marginLeft: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  notificationItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: BORDER_COLOR,
  },
  avatarEmoji: {
    fontSize: 24,
  },
  notificationContent: {
    flex: 1,
    justifyContent: 'center',
  },
  notificationText: {
    fontSize: 16,
    color: TEXT_PRIMARY,
    marginBottom: 4,
    lineHeight: 22,
  },
  userName: {
    fontWeight: '600',
    color: TEXT_PRIMARY,
  },
  notificationTime: {
    fontSize: 13,
    color: TEXT_SECONDARY,
  },
});

