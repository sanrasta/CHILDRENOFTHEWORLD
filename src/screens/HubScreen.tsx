import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { colors, typography, spacing } from '../theme/tokens';
import { GlassCard, ScanPortalButton, BookCoverCard } from '../components/ui';

// Sample data - will be replaced with API data
const featuredBooks = [
  { id: 'book-001', title: 'The Midnight Garden', theme: 'fantasy-nature', isUnlocked: true },
  { id: 'book-002', title: 'Ocean Explorers', theme: 'underwater-adventure', isUnlocked: false },
  { id: 'book-003', title: 'Stars Above', theme: 'space-discovery', isUnlocked: false },
];

interface HubScreenProps {
  onNavigateToScanner: () => void;
  onNavigateToLibrary: () => void;
  onNavigateToShop: () => void;
}

/**
 * HubScreen - Main landing screen
 * 
 * Features:
 * - "Discover New Adventures" carousel
 * - Primary scan CTA button
 * - Quick access to Library and Shop
 */
export const HubScreen: React.FC<HubScreenProps> = ({
  onNavigateToScanner,
  onNavigateToLibrary,
  onNavigateToShop,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back</Text>
          <Text style={styles.title}>StoryVerse</Text>
        </View>

        {/* Scan Portal */}
        <View style={styles.scanSection}>
          <ScanPortalButton onPress={onNavigateToScanner} />
          <Text style={styles.scanHint}>
            Point your camera at any StoryVerse book cover
          </Text>
        </View>

        {/* Discover Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Discover New Adventures</Text>
          </View>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carousel}
          >
            {featuredBooks.map((book) => (
              <BookCoverCard
                key={book.id}
                title={book.title}
                theme={book.theme}
                isUnlocked={book.isUnlocked}
                onPress={() => {
                  if (book.isUnlocked) {
                    onNavigateToScanner();
                  } else {
                    onNavigateToShop();
                  }
                }}
                style={styles.bookCard}
              />
            ))}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionsGrid}>
            <GlassCard style={styles.actionCard}>
              <View style={styles.actionContent}>
                <Text style={styles.actionIcon}>📚</Text>
                <Text style={styles.actionLabel}>My Library</Text>
                <Text
                  style={styles.actionLink}
                  onPress={onNavigateToLibrary}
                >
                  View All
                </Text>
              </View>
            </GlassCard>
            
            <GlassCard style={styles.actionCard}>
              <View style={styles.actionContent}>
                <Text style={styles.actionIcon}>🛒</Text>
                <Text style={styles.actionLabel}>Shop</Text>
                <Text
                  style={styles.actionLink}
                  onPress={onNavigateToShop}
                >
                  Browse
                </Text>
              </View>
            </GlassCard>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  greeting: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  scanSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  scanHint: {
    fontSize: typography.fontSize.sm,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  section: {
    paddingTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  carousel: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.md,
  },
  bookCard: {
    marginRight: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  actionCard: {
    flex: 1,
  },
  actionContent: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  actionLabel: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  actionLink: {
    fontSize: typography.fontSize.sm,
    color: colors.cyan[400],
  },
});

export default HubScreen;

