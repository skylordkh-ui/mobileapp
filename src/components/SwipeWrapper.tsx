import { usePathname, useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

const TAB_ROUTES = ['/', '/about', '/products', '/contact', '/cart', '/history'] as const;

export function SwipeWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Only capture horizontal swipes, ignore vertical scrolling
        return (
          Math.abs(gestureState.dx) > 25 &&
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.5
        );
      },
      onPanResponderRelease: (_, gestureState) => {
        const currentIndex = TAB_ROUTES.indexOf(
          pathnameRef.current as (typeof TAB_ROUTES)[number]
        );
        if (currentIndex === -1) return;

        if (gestureState.dx < -50 && currentIndex < TAB_ROUTES.length - 1) {
          // Swipe left -> next tab
          router.push(TAB_ROUTES[currentIndex + 1]);
        } else if (gestureState.dx > 50 && currentIndex > 0) {
          // Swipe right -> previous tab
          router.push(TAB_ROUTES[currentIndex - 1]);
        }
      },
    })
  ).current;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
