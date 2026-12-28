import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSettings } from '../context/SettingsContext';

const MAIN_COLOR = '#2E7D6B';

export default function AboutScreen() {
  const { isDark, language } = useSettings();
  const km = language === 'km';

  const reasons = [
    {
      icon: '🌱',
      title: km ? 'ធម្មជាតិ និងទន់ភ្លន់' : 'Natural & Gentle',
      desc: km
        ? 'ផ្សំពីសារធាតុធម្មជាតិដូចជា ទឹកអង្ករ ស្លឹកត្រចៀកក្រាញ់ និងទឹកឃ្មុំ។'
        : 'Formulated with botanical extracts like rice water, centella, and honey.',
    },
    {
      icon: '🧪',
      title: km ? 'ឆ្លងកាត់ការត្រួតពិនិត្យ' : 'Dermatologist Tested',
      desc: km
        ? 'សុវត្ថិភាពសម្រាប់ស្បែកងាយប្រតិកម្ម គ្មានជាតិអាល់កុល។'
        : 'Safe for sensitive skin, alcohol-free, and suitable for daily use.',
    },
    {
      icon: '💚',
      title: km ? 'តម្លៃសមរម្យ' : 'Affordable Quality',
      desc: km
        ? 'តម្លៃច្បាស់លាស់ជាដុល្លារ និងរៀល ជាមួយការប្រឹក្សាដោយរួសរាយ។'
        : 'Honest prices in both USD and Riel with friendly local skincare advice.',
    },
  ];

  return (
    <ScrollView
      style={[styles.container, isDark && styles.darkBg]}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>
        {km ? 'អំពី GlowPure Skincare' : 'About GlowPure Skincare'}
      </Text>

      <View style={[styles.card, isDark && styles.darkCard]}>
        <Text style={[styles.sectionTitle, isDark && styles.darkText]}>
          {km ? 'រឿងរ៉ាវរបស់យើង' : 'Our Story'}
        </Text>
        <Text style={[styles.bodyText, isDark && styles.darkSubText]}>
          {km
            ? 'GlowPure Skincare ចាប់ផ្តើមនៅភ្នំពេញ ដោយមានគោលដៅនាំយកផលិតផលថែរក្សាស្បែកដែលមានគុណភាព និងតម្លៃសមរម្យជូនអតិថិជនគ្រប់រូប។'
            : 'GlowPure Skincare started in Phnom Penh with a simple goal: making gentle, effective skincare accessible to everyone. We carefully select lightweight formulas that protect and hydrate skin in warm, humid weather.'}
        </Text>
      </View>

      <View style={[styles.card, isDark && styles.darkCard]}>
        <Text style={[styles.sectionTitle, isDark && styles.darkText]}>
          {km ? 'ម្ចាស់ហាង និងម៉ោងបើក' : 'Owner & Opening Hours'}
        </Text>
        <Text style={[styles.infoRow, isDark && styles.darkSubText]}>
          {km ? 'ម្ចាស់ហាង៖ សុខា ចាន់ និងក្រុមការងារ' : 'Owner: Sokha Chan & GlowPure Team'}
        </Text>
        <Text style={[styles.infoRow, isDark && styles.darkSubText]}>
          {km ? 'បើករាល់ថ្ងៃ៖ 8:30 ព្រឹក – 8:30 យប់' : 'Open Daily: 8:30 AM – 8:30 PM'}
        </Text>
      </View>

      <Text style={[styles.reasonsHeading, isDark && styles.darkText]}>
        {km ? 'ហេតុអ្វីជ្រើសរើសយើង' : 'Why Choose Us'}
      </Text>
      {reasons.map((reason) => (
        <View key={reason.title} style={[styles.reasonCard, isDark && styles.darkCard]}>
          <Text style={styles.reasonIcon}>{reason.icon}</Text>
          <View style={styles.reasonTextBox}>
            <Text style={styles.reasonTitle}>{reason.title}</Text>
            <Text style={[styles.reasonDesc, isDark && styles.darkSubText]}>
              {reason.desc}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  darkBg: { backgroundColor: '#121816' },
  darkCard: { backgroundColor: '#1C2623', borderColor: '#2B3A35' },
  darkText: { color: '#F2F7F5' },
  darkSubText: { color: '#A9BDB6' },
  content: { padding: 20, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: '800', color: MAIN_COLOR, marginBottom: 16 },
  card: {
    backgroundColor: '#F7FBF9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#DCEAE4',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1F2D29', marginBottom: 8 },
  bodyText: { fontSize: 14, color: '#4B5E58', lineHeight: 22 },
  infoRow: { fontSize: 14, color: '#4B5E58', marginBottom: 4 },
  reasonsHeading: { fontSize: 18, fontWeight: '700', color: '#1F2D29', marginBottom: 12 },
  reasonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  reasonIcon: { fontSize: 28, marginRight: 14 },
  reasonTextBox: { flex: 1 },
  reasonTitle: { fontSize: 15, fontWeight: '700', color: MAIN_COLOR, marginBottom: 2 },
  reasonDesc: { fontSize: 13, color: '#52635E', lineHeight: 19 },
});
