import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SwipeWrapper } from '../components/SwipeWrapper';
import { CartProvider, useCart } from '../context/CartContext';
import { SettingsProvider, useSettings } from '../context/SettingsContext';

const MAIN_COLOR = '#2E7D6B';

function HeaderControls() {
  const { language, toggleLanguage, isDark, toggleDark } = useSettings();

  return (
    <View style={styles.headerControls}>
      <Pressable onPress={toggleLanguage} style={styles.headerBtn}>
        <Text style={styles.headerBtnText}>
          {language === 'en' ? 'ខ្មែរ' : 'EN'}
        </Text>
      </Pressable>
      <Pressable onPress={toggleDark} style={styles.headerBtn}>
        <Ionicons
          name={isDark ? 'sunny-outline' : 'moon-outline'}
          size={16}
          color="#FFFFFF"
        />
      </Pressable>
    </View>
  );
}

function TabNavigator() {
  const { totalItems } = useCart();
  const { isDark, language } = useSettings();

  return (
    <Tabs
      screenLayout={({ children }) => <SwipeWrapper>{children}</SwipeWrapper>}
      screenOptions={{
        animation: 'shift',
        tabBarActiveTintColor: MAIN_COLOR,
        tabBarInactiveTintColor: isDark ? '#8FA39C' : '#7A8A85',
        tabBarStyle: {
          backgroundColor: isDark ? '#18221F' : '#FFFFFF',
          borderTopColor: isDark ? '#2B3A35' : '#E5ECE9',
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        headerStyle: {
          backgroundColor: MAIN_COLOR,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '700',
        },
        headerRight: () => <HeaderControls />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: language === 'km' ? 'ទំព័រដើម' : 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: language === 'km' ? 'អំពីយើង' : 'About',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: language === 'km' ? 'ផលិតផល' : 'Products',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="sparkles-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: language === 'km' ? 'ទំនាក់ទំនង' : 'Contact',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="call-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: language === 'km' ? 'កន្ត្រក' : 'Cart',
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#D94F70',
            color: '#FFFFFF',
            fontSize: 11,
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: language === 'km' ? 'ប្រវត្តិ' : 'History',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="product/[id]"
        options={{
          href: null,
          title: language === 'km' ? 'ព័ត៌មានលម្អិត' : 'Product Details',
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

export default function RootLayout() {
  return (
    <SettingsProvider>
      <CartProvider>
        <TabNavigator />
      </CartProvider>
    </SettingsProvider>
  );
}

const styles = StyleSheet.create({
  headerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginRight: 12,
  },
  headerBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  headerBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
