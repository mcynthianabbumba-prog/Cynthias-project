import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { router } from 'expo-router';

export default function SplashScreen() {
  useEffect(() => {
    // Navigate to login after a short delay
    const timer = setTimeout(() => {
      try {
        router.replace('/login');
      } catch (error) {
        console.error('Navigation error:', error);
        // Fallback navigation
        setTimeout(() => {
          try {
            router.push('/login');
          } catch (e) {
            console.error('Fallback navigation also failed:', e);
          }
        }, 500);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>P</Text>
        </View>
        <Text style={styles.appName}>Pinterest</Text>
        <Text style={styles.tagline}>Discover ideas for every interest</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E60023',
  },
  content: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E60023',
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 16,
    opacity: 0.9,
    color: '#FFFFFF',
    fontWeight: '300',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
