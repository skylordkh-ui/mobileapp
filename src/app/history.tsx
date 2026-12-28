import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { OrderRecord, useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import { formatRiel } from '../data/products';

const MAIN_COLOR = '#2E7D6B';

export default function HistoryScreen() {
  const { orders } = useCart();
  const { isDark, language } = useSettings();

  const renderOrder = ({ item }: { item: OrderRecord }) => (
    <View style={[styles.card, isDark && styles.darkCard]}>
      <View style={styles.headerRow}>
        <Text style={[styles.orderDate, isDark && styles.darkSubText]}>
          {item.date}
        </Text>
        <Text style={styles.orderTotal}>
          ${item.totalUsd.toFixed(2)} ({formatRiel(item.totalUsd)})
        </Text>
      </View>
      {item.items.map((ci) => (
        <Text
          key={ci.product.id}
          style={[styles.itemLine, isDark && styles.darkText]}
        >
          {ci.product.icon} {ci.product.name} × {ci.quantity}
        </Text>
      ))}
    </View>
  );

  return (
    <View style={[styles.container, isDark && styles.darkBg]}>
      {orders.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>🧾</Text>
          <Text style={[styles.emptyTitle, isDark && styles.darkText]}>
            {language === 'km' ? 'មិនទាន់មានប្រវត្តិការបញ្ជាទិញ' : 'No past orders yet'}
          </Text>
          <Text style={[styles.emptyText, isDark && styles.darkSubText]}>
            {language === 'km'
              ? 'ការបញ្ជាទិញរបស់អ្នកនឹងបង្ហាញនៅទីនេះបន្ទាប់ពីទូទាត់។'
              : 'Your completed orders will appear here after checkout.'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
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
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FAFCFB',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5ECE9',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5ECE9',
    paddingBottom: 6,
  },
  orderDate: {
    fontSize: 12,
    color: '#52635E',
  },
  orderTotal: {
    fontSize: 13,
    fontWeight: '700',
    color: MAIN_COLOR,
  },
  itemLine: {
    fontSize: 14,
    color: '#1F2D29',
    marginTop: 4,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 18,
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
