import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemedText } from '@/components/themed-text';
import Notification from '@/components/notification';
import API_URL from '@/config/api';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Pinterest-inspired colors
const PINTEREST_RED = '#E60023';
const BACKGROUND_COLOR = '#FFFFFF';
const DANGER_RED = '#FF3B30';
const TEXT_PRIMARY = '#111111';
const TEXT_SECONDARY = '#767676';
const BORDER_COLOR = '#E9E9E9';

export default function DashboardScreen() {
  const [userName, setUserName] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [notification, setNotification] = useState<{
    visible: boolean;
    message: string;
    type: 'success' | 'error' | 'info';
  }>({
    visible: false,
    message: '',
    type: 'success',
  });

  useEffect(() => {
    loadUserData();
    checkForSuccessNotifications();
  }, []);

  const checkForSuccessNotifications = async () => {
    try {
      const loginSuccess = await AsyncStorage.getItem('showLoginSuccess');
      const registerSuccess = await AsyncStorage.getItem('showRegisterSuccess');
      
      if (loginSuccess === 'true') {
        await AsyncStorage.removeItem('showLoginSuccess');
        showNotification('Login successful! Welcome back!', 'success');
      } else if (registerSuccess === 'true') {
        await AsyncStorage.removeItem('showRegisterSuccess');
        showNotification('Account created successfully! Welcome to Pinterest!', 'success');
      }
    } catch (error) {
      console.error('Error checking success notifications:', error);
    }
  };
  
  const showNotification = (message: string, type: 'success' | 'error' | 'info') => {
    setNotification({
      visible: true,
      message,
      type,
    });
  };

  const hideNotification = () => {
    setNotification(prev => ({ ...prev, visible: false }));
  };

  const loadUserData = async () => {
    try {
      console.log('Loading user data...');
      console.log('API_URL:', API_URL);
      
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        console.log('No token found, redirecting to login');
        router.replace('/login');
        return;
      }

      if (!API_URL) {
        throw new Error('API URL is not configured. Please check your configuration.');
      }

      console.log('Fetching user data from:', `${API_URL}/auth/me`);
      const response = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load user data');
      }

      setUserName(data.user.name);
      setUserEmail(data.user.email);
      // Update stored user data
      await AsyncStorage.setItem('userName', data.user.name);
      await AsyncStorage.setItem('userEmail', data.user.email);
      console.log('User data loaded successfully');
    } catch (error: any) {
      console.error('Error loading user data:', error);
      console.error('Error details:', {
        message: error?.message,
        stack: error?.stack,
        name: error?.name,
      });
      
      const errorMessage = error?.message || 'Failed to load user data. Please login again.';
      showNotification(errorMessage, 'error');
      
      // Clear invalid token
      try {
        await AsyncStorage.removeItem('token');
      } catch (storageError) {
        console.error('Error clearing token:', storageError);
      }
      
      setTimeout(() => {
        try {
          router.replace('/login');
        } catch (navError) {
          console.error('Navigation error:', navError);
        }
      }, 2000);
    } finally {
      setIsLoading(false);
    }
  };

  const performLogout = async () => {
    try {
      console.log('Performing logout...');
      
      // Clear all stored data
      try {
        await AsyncStorage.multiRemove(['token', 'userName', 'userEmail', 'userId']);
        console.log('Storage cleared successfully');
      } catch (multiError) {
        // If multiRemove fails, clear individually
        console.log('multiRemove failed, clearing individually...');
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('userName');
        await AsyncStorage.removeItem('userEmail');
        await AsyncStorage.removeItem('userId');
        console.log('Storage cleared individually');
      }
      
      showNotification('Logged out successfully', 'success');
      
      // Redirect immediately
      router.replace('/login');
    } catch (error) {
      console.error('Error logging out:', error);
      // Still redirect even if clearing fails
      router.replace('/login');
    }
  };

  const handleLogout = () => {
    console.log('Logout button clicked');
    performLogout();
  };

  const performDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      console.log('Deleting account...');
      const token = await AsyncStorage.getItem('token');
      
      if (!token) {
        console.error('No token found');
        showNotification('Not authenticated. Please login again.', 'error');
        setTimeout(() => {
          router.replace('/login');
        }, 2000);
        return;
      }

      console.log('Sending delete request to API:', `${API_URL}/auth/me`);
      console.log('Platform:', Platform.OS);
      console.log('Token exists:', !!token);
      
      const response = await fetch(`${API_URL}/auth/me`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      console.log('Delete response status:', response.status);
      console.log('Delete response ok:', response.ok);

      if (!response.ok) {
        let errorMessage = 'Failed to delete account';
        try {
          const data = await response.json();
          errorMessage = data.error || errorMessage;
          console.error('Delete error response:', data);
        } catch (parseError) {
          console.error('Failed to parse error response:', parseError);
        }
        throw new Error(errorMessage);
      }

      console.log('Account deleted from server, clearing local storage...');
      
      // Clear all stored data
      try {
        await AsyncStorage.multiRemove(['token', 'userName', 'userEmail', 'userId']);
        console.log('Local storage cleared successfully');
      } catch (multiError) {
        // If multiRemove fails, clear individually
        console.log('multiRemove failed, clearing individually...');
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('userName');
        await AsyncStorage.removeItem('userEmail');
        await AsyncStorage.removeItem('userId');
        console.log('Local storage cleared individually');
      }

      // Show success notification
      showNotification('Account deleted successfully', 'success');
      
      // Wait a moment for notification to show, then redirect
      setTimeout(() => {
        router.replace('/login');
      }, 2000);
    } catch (error: any) {
      console.error('Error deleting account:', error);
      console.error('Error type:', error?.constructor?.name);
      console.error('Error message:', error?.message);
      console.error('Error stack:', error?.stack);
      
      let errorMessage = 'Failed to delete account. Please try again.';
      
      // Check for network errors
      if (error?.message?.includes('Network request failed') || 
          error?.message?.includes('Failed to fetch') ||
          error?.message?.includes('NetworkError')) {
        errorMessage = 'Network error. Make sure your backend is running and your phone is on the same Wi-Fi network.';
      } else if (error?.message) {
        errorMessage = error.message;
      }
      
      showNotification(errorMessage, 'error');
      setIsDeleting(false);
    }
  };

  const handleDeleteAccount = () => {
    console.log('Delete account button clicked');
    console.log('Platform:', Platform.OS);
    
    // Use window.confirm for web, Alert.alert for native
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Are you sure you want to delete your account? This action cannot be undone.'
      );
      if (confirmed) {
        console.log('User confirmed account deletion (web)');
        performDeleteAccount();
      } else {
        console.log('Delete account cancelled (web)');
      }
    } else {
      // For native platforms, use Alert
      console.log('Showing Alert.alert for native platform');
      Alert.alert(
        'Delete Account',
        'Are you sure you want to delete your account? This action cannot be undone.',
        [
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => {
              console.log('Delete account cancelled');
            },
          },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => {
              console.log('User confirmed account deletion (native)');
              performDeleteAccount();
            },
          },
        ],
        { cancelable: true }
      );
    }
  };

  const handleCreate = () => {
    // Navigate to create/modal screen
    router.push('/modal');
  };

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={PINTEREST_RED} />
          <ThemedText style={styles.loadingText}>Loading...</ThemedText>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Notification
          message={notification.message}
          type={notification.type}
          visible={notification.visible}
          onClose={hideNotification}
          duration={3000}
        />
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <View style={styles.avatar}>
                <ThemedText style={styles.avatarText}>
                  {getInitials(userName)}
                </ThemedText>
              </View>
              <View style={styles.userInfo}>
                <ThemedText style={styles.headerTitle}>Pinterest</ThemedText>
                <ThemedText style={styles.userEmail}>{userEmail}</ThemedText>
              </View>
            </View>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <View style={styles.welcomeSection}>
            <View style={styles.welcomeHeader}>
              <ThemedText style={styles.welcomeEmoji}>👋</ThemedText>
              <View style={styles.welcomeTextContainer}>
                <ThemedText style={styles.welcomeText}>Welcome back,</ThemedText>
                <ThemedText style={styles.userNameText}>{userName}!</ThemedText>
              </View>
            </View>
            <ThemedText style={styles.welcomeSubtext}>"The only way to do great work is to love what you do." - Steve Jobs</ThemedText>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsSection}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleLogout}
              activeOpacity={0.7}
            >
              <View style={styles.actionButtonContent}>
                <View style={[styles.actionIconContainer, { backgroundColor: PINTEREST_RED + '20' }]}>
                  <Ionicons name="log-out-outline" size={24} color={PINTEREST_RED} />
                </View>
                <View style={styles.actionButtonText}>
                  <ThemedText style={styles.actionButtonTitle}>Logout</ThemedText>
                  <ThemedText style={styles.actionButtonSubtitle}>Sign out of your account</ThemedText>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, isDeleting && styles.actionButtonDisabled]}
              onPress={handleDeleteAccount}
              activeOpacity={0.7}
              disabled={isDeleting}
            >
              <View style={styles.actionButtonContent}>
                <View style={[styles.actionIconContainer, { backgroundColor: DANGER_RED + '20' }]}>
                  {isDeleting ? (
                    <ActivityIndicator size="small" color={DANGER_RED} />
                  ) : (
                    <Ionicons name="trash-outline" size={24} color={DANGER_RED} />
                  )}
                </View>
                <View style={styles.actionButtonText}>
                  <ThemedText style={[styles.actionButtonTitle, { color: DANGER_RED }]}>
                    {isDeleting ? 'Deleting Account...' : 'Delete Account'}
                  </ThemedText>
                  <ThemedText style={styles.actionButtonSubtitle}>
                    Permanently delete your account
                  </ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Floating Create Button */}
        <TouchableOpacity 
          style={styles.fab} 
          activeOpacity={0.8}
          onPress={handleCreate}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  safeArea: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: TEXT_SECONDARY,
  },
  header: {
    backgroundColor: BACKGROUND_COLOR,
    paddingTop: 10,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: PINTEREST_RED,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  userInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_PRIMARY,
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: TEXT_SECONDARY,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 32,
  },
  welcomeSection: {
    marginBottom: 40,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
  },
  welcomeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  welcomeEmoji: {
    fontSize: 48,
    marginRight: 16,
  },
  welcomeTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '400',
    color: TEXT_SECONDARY,
    marginBottom: 4,
  },
  userNameText: {
    fontSize: 28,
    fontWeight: '700',
    color: TEXT_PRIMARY,
  },
  welcomeSubtext: {
    fontSize: 16,
    fontWeight: '400',
    color: TEXT_SECONDARY,
    fontStyle: 'italic',
  },
  actionsSection: {
    gap: 16,
  },
  actionButton: {
    backgroundColor: BACKGROUND_COLOR,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionButtonDisabled: {
    opacity: 0.6,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionButtonText: {
    flex: 1,
  },
  actionButtonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: TEXT_PRIMARY,
    marginBottom: 4,
  },
  actionButtonSubtitle: {
    fontSize: 14,
    color: TEXT_SECONDARY,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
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
