import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { CartItem, useCart } from '../context/CartContext';
import { formatRiel } from '../data/products';

const MAIN_COLOR = '#2E7D6B';

export default function CartScreen() {
  const { items, updateQuantity, clearCart, totalUsd } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setOrderPlaced(true);
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemCard}>
      <Text style={styles.itemIcon}>{item.product.icon}</Text>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.product.name}</Text>
        <Text style={styles.itemPrice}>
          ${(item.product.priceUsd * item.quantity).toFixed(2)} (
          {formatRiel(item.product.priceUsd * item.quantity)})
        </Text>
      </View>
      <View style={styles.qtyControls}>
        <Pressable
          style={styles.qtyBtn}
          onPress={() => updateQuantity(item.product.id, -1)}
        >
          <Text style={styles.qtyBtnText}>-</Text>
        </Pressable>
        <Text style={styles.qtyText}>{item.quantity}</Text>
        <Pressable
          style={styles.qtyBtn}
          onPress={() => updateQuantity(item.product.id, 1)}
        >
          <Text style={styles.qtyBtnText}>+</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {items.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>
            {orderPlaced ? 'Order Confirmed!' : 'Your cart is empty'}
          </Text>
          <Text style={styles.emptyText}>
            {orderPlaced
              ? 'Thank you for shopping with GlowPure Skincare.'
              : 'Add products from the Products tab to see them here.'}
          </Text>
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
              <Text style={styles.totalLabel}>Total:</Text>
              <View style={styles.totalValues}>
                <Text style={styles.totalUsd}>${totalUsd.toFixed(2)}</Text>
                <Text style={styles.totalRiel}>{formatRiel(totalUsd)}</Text>
              </View>
            </View>
            <Pressable style={styles.checkoutButton} onPress={handleCheckout}>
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
    backgroundColor: '#F7FBF9',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#DCEAE4',
  },
  itemIcon: {
    fontSize: 28,
    marginRight: 12,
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
    width: 30,
    height: 30,
    borderRadius: 8,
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
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5ECE9',
    backgroundColor: '#FFFFFF',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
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
    fontSize: 20,
    fontWeight: '800',
    color: MAIN_COLOR,
  },
  totalRiel: {
    fontSize: 14,
    color: '#52635E',
  },
  checkoutButton: {
    backgroundColor: MAIN_COLOR,
    paddingVertical: 14,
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
    padding: 24,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: MAIN_COLOR,
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: '#52635E',
    textAlign: 'center',
  },
});
