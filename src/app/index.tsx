import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const MAIN_COLOR = '#2E7D6B';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <Text style={styles.heroIcon}>🌿✨</Text>
        <Text style={styles.brandName}>GlowPure Skincare</Text>
        <Text style={styles.slogan}>Gentle botanical care for healthy, radiant skin.</Text>
      </View>

      <View style={styles.highlightBox}>
        <Text style={styles.highlightTitle}>Welcome to GlowPure</Text>
        <Text style={styles.highlightText}>
          Discover daily cleansers, hydrating toners, brightening serums, and sun
          protection crafted for Cambodia&apos;s tropical climate.
        </Text>
      </View>

      <View style={styles.buttonGroup}>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push('/products')}
        >
          <Text style={styles.primaryButtonText}>See our Products</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/about')}
        >
          <Text style={styles.secondaryButtonText}>About Us</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/contact')}
        >
          <Text style={styles.secondaryButtonText}>Contact Us</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  heroCard: {
    width: '100%',
    backgroundColor: '#F2F9F6',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#D6EBE3',
  },
  heroIcon: {
    fontSize: 54,
    marginBottom: 12,
  },
  brandName: {
    fontSize: 28,
    fontWeight: '800',
    color: MAIN_COLOR,
    textAlign: 'center',
    marginBottom: 8,
  },
  slogan: {
    fontSize: 15,
    color: '#4B5E58',
    textAlign: 'center',
    lineHeight: 22,
  },
  highlightBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  highlightTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2D29',
    marginBottom: 6,
  },
  highlightText: {
    fontSize: 14,
    color: '#52635E',
    lineHeight: 21,
  },
  buttonGroup: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#F2F9F6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: MAIN_COLOR,
  },
  secondaryButtonText: {
    color: MAIN_COLOR,
    fontSize: 16,
    fontWeight: '700',
  },
});
