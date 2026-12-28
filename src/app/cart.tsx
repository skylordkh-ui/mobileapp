import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { CartItem, useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import { formatRiel } from '../data/products';

const MAIN_COLOR = '#2E7D6B';

export default function CartScreen() {
  const router = useRouter();
  const { items, updateQuantity, checkout, totalUsd } = useCart();
  const { isDark } = useSettings();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    checkout();
    setOrderPlaced(true);
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemIconBox}>
        <Text style={styles.itemIcon}>{item.product.icon}</Text>
      </View>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.product.name}</Text>
        <Text style={styles.itemPrice}>
          ${(item.product.priceUsd * item.quantity).toFixed(2)} •{' '}
          {formatRiel(item.product.priceUsd * item.quantity)}
        </Text>
      </View>
      <View style={styles.qtyControls}>
        <Pressable
          style={({ pressed }) => [styles.qtyBtn, pressed && styles.pressed]}
          onPress={() => updateQuantity(item.product.id, -1)}
        >
          <Text style={styles.qtyBtnText}>-</Text>
        </Pressable>
        <Text style={styles.qtyText}>{item.quantity}</Text>
        <Pressable
          style={({ pressed }) => [styles.qtyBtn, pressed && styles.pressed]}
          onPress={() => updateQuantity(item.product.id, 1)}
        >
          <Text style={styles.qtyBtnText}>+</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, isDark && { backgroundColor: '#121816' }]}>
      {items.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>{orderPlaced ? '🎉' : '🛒'}</Text>
          <Text style={styles.emptyTitle}>
            {orderPlaced ? 'Order Confirmed!' : 'Your cart is empty'}
          </Text>
          <Text style={styles.emptyText}>
            {orderPlaced
              ? 'Thank you for shopping with GlowPure Skincare. We will prepare your order soon.'
              : 'Add products from the Products tab to see them here.'}
          </Text>
          <Pressable
            style={({ pressed }) => [styles.browseButton, pressed && styles.pressed]}
            onPress={() => {
              setOrderPlaced(false);
              router.push('/products');
            }}
          >
            <Text style={styles.browseButtonText}>Browse Products</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.product.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
          />
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <View style={styles.totalValues}>
                <Text style={styles.totalUsd}>${totalUsd.toFixed(2)}</Text>
                <Text style={styles.totalRiel}>{formatRiel(totalUsd)}</Text>
              </View>
            </View>
            <Pressable
              style={({ pressed }) => [
                styles.checkoutButton,
                pressed && styles.pressed,
              ]}
              onPress={handleCheckout}
            >
              <Text style={styles.checkoutButtonText}>Place Order</Text>
            </Pressable>
          </View>
        </>
      )}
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
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5ECE9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  itemIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F2F9F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemIcon: {
    fontSize: 24,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2D29',
  },
  itemPrice: {
    fontSize: 13,
    color: MAIN_COLOR,
    fontWeight: '600',
    marginTop: 2,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: MAIN_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  qtyText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2D29',
    minWidth: 20,
    textAlign: 'center',
  },
  footer: {
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: '#E5ECE9',
    backgroundColor: '#FAFCFB',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2D29',
  },
  totalValues: {
    alignItems: 'flex-end',
  },
  totalUsd: {
    fontSize: 22,
    fontWeight: '800',
    color: MAIN_COLOR,
  },
  totalRiel: {
    fontSize: 14,
    color: '#52635E',
    fontWeight: '600',
  },
  checkoutButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: MAIN_COLOR,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#52635E',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 20,
  },
  browseButton: {
    backgroundColor: MAIN_COLOR,
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 12,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
});
