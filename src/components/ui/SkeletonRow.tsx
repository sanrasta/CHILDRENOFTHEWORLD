import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ViewStyle } from 'react-native';
import { colors, borderRadius } from '../../theme/tokens';

interface SkeletonRowProps {
  width?: number | string;
  height?: number;
  style?: ViewStyle;
  variant?: 'text' | 'card' | 'avatar' | 'thumbnail';
}

/**
 * SkeletonRow - Midnight Library Design System
 * 
 * A loading placeholder with shimmer animation.
 * Used for content loading states throughout the app.
 */
export const SkeletonRow: React.FC<SkeletonRowProps> = ({
  width = '100%',
  height = 16,
  style,
  variant = 'text',
}) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();

    return () => animation.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const variantStyles = {
    text: { height, borderRadius: borderRadius.sm },
    card: { height: height || 120, borderRadius: borderRadius.lg },
    avatar: { 
      height: height || 48, 
      width: height || 48, 
      borderRadius: borderRadius.full 
    },
    thumbnail: { 
      height: height || 80, 
      borderRadius: borderRadius.md 
    },
  };

  return (
    <Animated.View
      style={[
        styles.skeleton,
        variantStyles[variant],
        { width, opacity },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.slate[700],
  },
});

export default SkeletonRow;

