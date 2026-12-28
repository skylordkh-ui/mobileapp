import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSettings } from '../context/SettingsContext';

const MAIN_COLOR = '#2E7D6B';

export default function HomeScreen() {
  const router = useRouter();
  const { isDark, language } = useSettings();
  const km = language === 'km';

  return (
    <ScrollView
      style={[styles.container, isDark && styles.darkBg]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.heroCard, isDark && styles.darkCard]}>
        <Text style={styles.heroIcon}>🌿</Text>
        <Text style={styles.brandName}>GlowPure Skincare</Text>
        <Text style={[styles.slogan, isDark && styles.darkSubText]}>
          {km
            ? 'ផលិតផលថែរក្សាស្បែកធម្មជាតិ សម្រាប់អាកាសធាតុកម្ពុជា។'
            : "Gentle daily skincare for Phnom Penh's weather."}
        </Text>
      </View>

      <View style={[styles.infoBox, isDark && styles.darkCard]}>
        <Text style={[styles.infoTitle, isDark && styles.darkText]}>
          {km ? 'សូមស្វាគមន៍' : 'Welcome'}
        </Text>
        <Text style={[styles.infoText, isDark && styles.darkSubText]}>
          {km
            ? 'ស្វែងរកហ្វូមលាងមុខ ថូន័រ សេរ៉ូម និងឡេការពារកម្តៅថ្ងៃ។ តម្លៃគិតជាដុល្លារ និងរៀល។'
            : 'Browse our cleansers, toners, serums, and sunscreens. All prices are listed in USD and Riel.'}
        </Text>
      </View>

      <View style={styles.buttonGroup}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/products')}
        >
          <Text style={styles.primaryButtonText}>
            {km ? 'មើលផលិតផល' : 'See our Products'}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            isDark && styles.darkSecondaryBtn,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/about')}
        >
          <Text style={styles.secondaryButtonText}>
            {km ? 'អំពីយើង' : 'About Us'}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            isDark && styles.darkSecondaryBtn,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/contact')}
        >
          <Text style={styles.secondaryButtonText}>
            {km ? 'ទំនាក់ទំនង' : 'Contact Us'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  darkBg: { backgroundColor: '#121816' },
  darkCard: { backgroundColor: '#1C2623', borderColor: '#2B3A35' },
  darkText: { color: '#F2F7F5' },
  darkSubText: { color: '#A9BDB6' },
  darkSecondaryBtn: { backgroundColor: '#1C2623' },
  content: { padding: 20, paddingBottom: 32 },
  heroCard: {
    width: '100%',
    backgroundColor: '#F4F8F6',
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  heroIcon: { fontSize: 44, marginBottom: 10 },
  brandName: {
    fontSize: 26,
    fontWeight: '700',
    color: MAIN_COLOR,
    textAlign: 'center',
    marginBottom: 6,
  },
  slogan: { fontSize: 15, color: '#4B5E58', textAlign: 'center', lineHeight: 21 },
  infoBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  infoTitle: { fontSize: 16, fontWeight: '700', color: '#1F2D29', marginBottom: 4 },
  infoText: { fontSize: 14, color: '#52635E', lineHeight: 20 },
  buttonGroup: { width: '100%', gap: 10 },
  primaryButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: MAIN_COLOR,
  },
  secondaryButtonText: { color: MAIN_COLOR, fontSize: 15, fontWeight: '600' },
  buttonPressed: { opacity: 0.8 },
});
