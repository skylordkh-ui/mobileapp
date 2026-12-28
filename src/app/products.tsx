import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import { formatRiel, PRODUCTS, Product } from '../data/products';

const MAIN_COLOR = '#2E7D6B';
const CATEGORIES = ['All', 'Cleanser', 'Toner', 'Serum', 'Moisturizer', 'Sunscreen', 'Lip Care'];

export default function ProductsScreen() {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isDark, language } = useSettings();
  const km = language === 'km';
  const [addedId, setAddedId] = useState<string | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getQty = (id: string) => quantities[id] ?? 1;

  const changeQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };

  const handleAdd = (product: Product) => {
    const qty = getQty(product.id);
    addToCart(product, qty);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((current) => (current === product.id ? null : current));
    }, 1000);
  };

  const renderItem = ({ item }: { item: Product }) => {
    const isJustAdded = addedId === item.id;
    return (
      <View style={[styles.card, isDark && { backgroundColor: '#1C2623', borderColor: '#2B3A35' }]}>
        <Pressable
          style={styles.row}
          onPress={() => router.push(`/product/${item.id}`)}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>{item.icon}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceUsd}>${item.priceUsd.toFixed(2)}</Text>
              <Text style={styles.priceRiel}>• {formatRiel(item.priceUsd)}</Text>
            </View>
          </View>
        </Pressable>
        <View style={styles.actionRow}>
          <View style={styles.qtyBox}>
            <Pressable
              style={styles.qtyBtn}
              onPress={() => changeQty(item.id, -1)}
            >
              <Text style={styles.qtyBtnText}>-</Text>
            </Pressable>
            <Text style={[styles.qtyValue, isDark && { color: '#F2F7F5' }]}>
              {getQty(item.id)}
            </Text>
            <Pressable
              style={styles.qtyBtn}
              onPress={() => changeQty(item.id, 1)}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </Pressable>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              isJustAdded && styles.addedButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => handleAdd(item)}
          >
            <Text style={styles.addButtonText}>
              {isJustAdded
                ? km
                  ? 'បានបន្ថែម ✓'
                  : 'Added ✓'
                : km
                  ? '+ បន្ថែម'
                  : '+ Add to Cart'}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, isDark && { backgroundColor: '#121816' }]}>
      <View style={[styles.controlsContainer, isDark && { backgroundColor: '#121816', borderBottomColor: '#2B3A35' }]}>
        <TextInput
          style={[styles.searchInput, isDark && { backgroundColor: '#1C2623', borderColor: '#2B3A35', color: '#F2F7F5' }]}
          placeholder={km ? 'ស្វែងរកផលិតផល...' : 'Search skincare products...'}
          placeholderTextColor="#7A8A85"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products match your search.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  controlsContainer: {
    paddingTop: 14,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF3F1',
  },
  searchInput: {
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: '#F5F8F7',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#DCEAE4',
    color: '#1F2D29',
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#F2F9F6',
    borderWidth: 1,
    borderColor: '#D6EBE3',
  },
  chipActive: {
    backgroundColor: MAIN_COLOR,
    borderColor: MAIN_COLOR,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: MAIN_COLOR,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5ECE9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: '#F2F9F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#DCEAE4',
  },
  icon: {
    fontSize: 30,
  },
  info: {
    flex: 1,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEF7F4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 4,
  },
  category: {
    fontSize: 10,
    fontWeight: '700',
    color: MAIN_COLOR,
    textTransform: 'uppercase',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2D29',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#52635E',
    lineHeight: 18,
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priceUsd: {
    fontSize: 16,
    fontWeight: '800',
    color: MAIN_COLOR,
  },
  priceRiel: {
    fontSize: 13,
    color: '#52635E',
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCEAE4',
    borderRadius: 10,
    paddingHorizontal: 4,
    paddingVertical: 4,
    gap: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 7,
    backgroundColor: '#EEF7F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    color: MAIN_COLOR,
    fontSize: 16,
    fontWeight: '700',
  },
  qtyValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2D29',
    minWidth: 18,
    textAlign: 'center',
  },
  addButton: {
    flex: 1,
    backgroundColor: MAIN_COLOR,
    paddingVertical: 11,
    borderRadius: 11,
    alignItems: 'center',
  },
  addedButton: {
    backgroundColor: '#1F5C4E',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  emptyText: {
    textAlign: 'center',
    color: '#7A8A85',
    marginTop: 40,
    fontSize: 15,
  },
});
