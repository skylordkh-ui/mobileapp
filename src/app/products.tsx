import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatRiel, PRODUCTS, Product } from '../data/products';

const MAIN_COLOR = '#2E7D6B';

export default function ProductsScreen() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (product: Product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((current) => (current === product.id ? null : current));
    }, 1000);
  };

  const renderItem = ({ item }: { item: Product }) => {
    const isJustAdded = addedId === item.id;
    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.iconBox}>
            <Text style={styles.icon}>{item.icon}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceUsd}>${item.priceUsd.toFixed(2)}</Text>
              <Text style={styles.priceRiel}>({formatRiel(item.priceUsd)})</Text>
            </View>
          </View>
        </View>
        <Pressable
          style={[styles.addButton, isJustAdded && styles.addedButton]}
          onPress={() => handleAdd(item)}
        >
          <Text style={styles.addButtonText}>
            {isJustAdded ? 'Added to Cart ✓' : 'Add to Cart'}
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text style={styles.headerText}>
            Our Skincare Collection ({PRODUCTS.length} items)
          </Text>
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
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '800',
    color: MAIN_COLOR,
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#F7FBF9',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#DCEAE4',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  icon: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: MAIN_COLOR,
    textTransform: 'uppercase',
    marginBottom: 2,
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
    fontSize: 15,
    fontWeight: '800',
    color: MAIN_COLOR,
  },
  priceRiel: {
    fontSize: 13,
    color: '#52635E',
  },
  addButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 10,
    borderRadius: 10,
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
});
