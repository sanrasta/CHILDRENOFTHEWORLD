import React, { useEffect, useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  View,
  ViewStyle,
} from 'react-native';
import { colors, borderRadius, shadows, typography, spacing } from '../../theme/tokens';

interface ScanPortalButtonProps {
  onPress: () => void;
  label?: string;
  isActive?: boolean;
  style?: ViewStyle;
}

/**
 * ScanPortalButton - Midnight Library Design System
 * 
 * Primary CTA button for initiating AR scan.
 * Features pulsing glow animation when active.
 */
export const ScanPortalButton: React.FC<ScanPortalButtonProps> = ({
  onPress,
  label = 'Scan to Unlock Magic',
  isActive = true,
  style,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isActive) {
      pulseAnim.setValue(1);
      glowAnim.setValue(0);
      return;
    }

    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimation.start();
    glowAnimation.start();

    return () => {
      pulseAnimation.stop();
      glowAnimation.stop();
    };
  }, [isActive, pulseAnim, glowAnim]);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 0.8],
  });

  return (
    <View style={[styles.wrapper, style]}>
      <Animated.View
        style={[
          styles.glowRing,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        <TouchableOpacity
          onPress={onPress}
          activeOpacity={0.8}
          style={styles.button}
          disabled={!isActive}
        >
          <Text style={styles.icon}>📷</Text>
          <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const BUTTON_SIZE = 180;

const styles = StyleSheet.create({
  wrapper: {
    width: BUTTON_SIZE + 40,
    height: BUTTON_SIZE + 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: BUTTON_SIZE + 20,
    height: BUTTON_SIZE + 20,
    borderRadius: borderRadius.full,
    backgroundColor: colors.violet[700],
    ...shadows.glow,
  },
  buttonContainer: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  button: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.full,
    backgroundColor: colors.violet[700],
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.violet[500],
    ...shadows.lg,
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
});

export default ScanPortalButton;

