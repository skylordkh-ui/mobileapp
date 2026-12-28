import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const MAIN_COLOR = '#2E7D6B';

const REASONS = [
  {
    icon: '🌱',
    title: 'Natural & Gentle',
    desc: 'Formulated with botanical extracts like rice water, centella, and honey.',
  },
  {
    icon: '🧪',
    title: 'Dermatologist Tested',
    desc: 'Safe for sensitive skin, alcohol-free, and suitable for daily use.',
  },
  {
    icon: '💚',
    title: 'Affordable Quality',
    desc: 'Honest prices in both USD and Riel with friendly local skincare advice.',
  },
];

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>About GlowPure Skincare</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Our Story</Text>
        <Text style={styles.bodyText}>
          GlowPure Skincare started in Phnom Penh with a simple goal: making gentle,
          effective skincare accessible to everyone. We carefully select lightweight
          formulas that protect and hydrate skin in warm, humid weather. Whether you
          are building your first routine or looking for targeted care, our team is
          here to help your skin glow naturally.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Owner & Opening Hours</Text>
        <Text style={styles.infoRow}>Owner: Sokha Chan &amp; GlowPure Team</Text>
        <Text style={styles.infoRow}>Open Daily: 8:30 AM – 8:30 PM</Text>
      </View>

      <Text style={styles.reasonsHeading}>Why Choose Us</Text>
      {REASONS.map((reason) => (
        <View key={reason.title} style={styles.reasonCard}>
          <Text style={styles.reasonIcon}>{reason.icon}</Text>
          <View style={styles.reasonTextBox}>
            <Text style={styles.reasonTitle}>{reason.title}</Text>
            <Text style={styles.reasonDesc}>{reason.desc}</Text>
          </View>
        </View>
      ))}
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
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: MAIN_COLOR,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#F7FBF9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#DCEAE4',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2D29',
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 14,
    color: '#4B5E58',
    lineHeight: 22,
  },
  infoRow: {
    fontSize: 14,
    color: '#4B5E58',
    marginBottom: 4,
  },
  reasonsHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2D29',
    marginBottom: 12,
  },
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
  reasonIcon: {
    fontSize: 28,
    marginRight: 14,
  },
  reasonTextBox: {
    flex: 1,
  },
  reasonTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: MAIN_COLOR,
    marginBottom: 2,
  },
  reasonDesc: {
    fontSize: 13,
    color: '#52635E',
    lineHeight: 19,
  },
});
