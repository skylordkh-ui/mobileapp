import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import { formatRiel, PRODUCTS } from '../../data/products';

const MAIN_COLOR = '#2E7D6B';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();
  const { isDark, language } = useSettings();
  const [added, setAdded] = useState(false);

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={[styles.container, isDark && styles.darkBg, styles.center]}>
        <Text style={[styles.notFound, isDark && styles.darkText]}>
          {language === 'km' ? 'រកមិនឃើញផលិតផលទេ' : 'Product not found.'}
        </Text>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>
            {language === 'km' ? 'ត្រឡប់ក្រោយ' : 'Go Back'}
          </Text>
        </Pressable>
      </View>
    );
  }

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <ScrollView
      style={[styles.container, isDark && styles.darkBg]}
      contentContainerStyle={styles.content}
    >
      <Pressable onPress={() => router.back()} style={styles.backLink}>
        <Text style={styles.backLinkText}>
          ← {language === 'km' ? 'ត្រឡប់ទៅផលិតផល' : 'Back to Products'}
        </Text>
      </Pressable>

      <View style={[styles.imageCard, isDark && styles.darkCard]}>
        <Text style={styles.icon}>{product.icon}</Text>
      </View>

      <Text style={styles.category}>{product.category}</Text>
      <Text style={[styles.name, isDark && styles.darkText]}>{product.name}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.priceUsd}>${product.priceUsd.toFixed(2)}</Text>
        <Text style={[styles.priceRiel, isDark && styles.darkSubText]}>
          • {formatRiel(product.priceUsd)}
        </Text>
      </View>

      <View style={[styles.specCard, isDark && styles.darkCard]}>
        <Text style={[styles.specTitle, isDark && styles.darkText]}>
          {language === 'km' ? 'ព័ត៌មានលម្អិត' : 'Product Details'}
        </Text>
        <Text style={[styles.description, isDark && styles.darkSubText]}>
          {product.description}
        </Text>
      </View>

      <Pressable style={styles.addButton} onPress={handleAdd}>
        <Text style={styles.addButtonText}>
          {added
            ? language === 'km'
              ? 'បានបន្ថែមទៅកន្ត្រក ✓'
              : 'Added to Cart ✓'
            : language === 'km'
              ? '+ បន្ថែមទៅកន្ត្រក'
              : '+ Add to Cart'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  darkBg: {
    backgroundColor: '#121816',
  },
  darkCard: {
    backgroundColor: '#1C2623',
    borderColor: '#2B3A35',
  },
  darkText: {
    color: '#F2F7F5',
  },
  darkSubText: {
    color: '#A9BDB6',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    padding: 20,
  },
  backLink: {
    marginBottom: 14,
  },
  backLinkText: {
    color: MAIN_COLOR,
    fontSize: 15,
    fontWeight: '600',
  },
  imageCard: {
    height: 160,
    backgroundColor: '#F4F8F6',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  icon: {
    fontSize: 72,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    color: MAIN_COLOR,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2D29',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 18,
  },
  priceUsd: {
    fontSize: 22,
    fontWeight: '800',
    color: MAIN_COLOR,
  },
  priceRiel: {
    fontSize: 16,
    color: '#52635E',
    fontWeight: '600',
  },
  specCard: {
    backgroundColor: '#FAFCFB',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECE9',
    marginBottom: 22,
  },
  specTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2D29',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#52635E',
    lineHeight: 22,
  },
  addButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  notFound: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  backBtn: {
    backgroundColor: MAIN_COLOR,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
