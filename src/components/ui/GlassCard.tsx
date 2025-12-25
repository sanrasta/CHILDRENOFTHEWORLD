import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius, shadows } from '../../theme/tokens';

interface GlassCardProps {
  children: ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'subtle';
}

/**
 * GlassCard - Midnight Library Design System
 * 
 * A frosted glass-style card component with blur effect appearance.
 * Uses semi-transparent backgrounds with subtle borders for depth.
 */
export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  variant = 'default',
}) => {
  const variantStyles = {
    default: styles.default,
    elevated: styles.elevated,
    subtle: styles.subtle,
  };

  return (
    <View style={[styles.container, variantStyles[variant], style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  default: {
    backgroundColor: 'rgba(30, 41, 59, 0.8)', // slate-800 with opacity
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)', // slate-600 with opacity
    ...shadows.md,
  },
  elevated: {
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.3)', // violet-700 with opacity
    ...shadows.lg,
    ...shadows.glow,
  },
  subtle: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.3)',
    ...shadows.sm,
  },
});

export default GlassCard;

