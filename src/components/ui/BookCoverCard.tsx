import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
  ViewStyle,
} from 'react-native';
import { colors, borderRadius, shadows, typography, spacing } from '../../theme/tokens';
import { GlassCard } from './GlassCard';

interface BookCoverCardProps {
  title: string;
  theme?: string;
  coverImage?: ImageSourcePropType;
  coverUrl?: string;
  isUnlocked?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

/**
 * BookCoverCard - Midnight Library Design System
 * 
 * Displays a book cover with title and lock status.
 * Maintains 1:1.5 aspect ratio per AR asset spec.
 */
export const BookCoverCard: React.FC<BookCoverCardProps> = ({
  title,
  theme,
  coverImage,
  coverUrl,
  isUnlocked = false,
  onPress,
  style,
}) => {
  const imageSource = coverImage || (coverUrl ? { uri: coverUrl } : null);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={!onPress}
      style={style}
    >
      <GlassCard variant={isUnlocked ? 'elevated' : 'default'}>
        <View style={styles.container}>
          <View style={styles.coverContainer}>
            {imageSource ? (
              <Image
                source={imageSource}
                style={styles.cover}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.placeholderCover}>
                <Text style={styles.placeholderText}>{title[0]}</Text>
              </View>
            )}
            
            {!isUnlocked && (
              <View style={styles.lockOverlay}>
                <Text style={styles.lockIcon}>🔒</Text>
              </View>
            )}
          </View>
          
          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={2}>
              {title}
            </Text>
            {theme && (
              <Text style={styles.theme} numberOfLines={1}>
                {theme}
              </Text>
            )}
          </View>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
};

const COVER_WIDTH = 140;
const COVER_HEIGHT = COVER_WIDTH * 1.5; // 1:1.5 aspect ratio

const styles = StyleSheet.create({
  container: {
    width: COVER_WIDTH + spacing.md * 2,
  },
  coverContainer: {
    width: COVER_WIDTH,
    height: COVER_HEIGHT,
    margin: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    backgroundColor: colors.slate[800],
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  placeholderCover: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.violet[900],
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.violet[400],
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    fontSize: 32,
  },
  info: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  theme: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
    textTransform: 'capitalize',
  },
});

export default BookCoverCard;

