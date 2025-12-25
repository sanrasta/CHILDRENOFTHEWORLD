import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { colors, typography, spacing, borderRadius } from '../theme/tokens';
import { BookCoverCard, SkeletonRow, GlassCard } from '../components/ui';

interface Book {
  id: string;
  title: string;
  theme: string;
  isUnlocked: boolean;
}

interface LibraryScreenProps {
  onNavigateToScanner: (bookId: string) => void;
  onNavigateBack: () => void;
}

/**
 * LibraryScreen - User's unlocked book collection
 * 
 * Features:
 * - Grid display of unlocked books
 * - Loading skeleton states
 * - Empty state when no books
 */
export const LibraryScreen: React.FC<LibraryScreenProps> = ({
  onNavigateToScanner,
  onNavigateBack,
}) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch - will be replaced with actual API call
    const fetchLibrary = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setBooks([
        { id: 'book-001', title: 'The Midnight Garden', theme: 'fantasy-nature', isUnlocked: true },
      ]);
      setIsLoading(false);
    };

    fetchLibrary();
  }, []);

  const renderSkeletonGrid = () => (
    <View style={styles.skeletonGrid}>
      {[1, 2, 3, 4].map((i) => (
        <GlassCard key={i} style={styles.skeletonCard}>
          <SkeletonRow variant="thumbnail" height={180} style={styles.skeletonCover} />
          <View style={styles.skeletonInfo}>
            <SkeletonRow width="80%" height={14} style={styles.skeletonTitle} />
            <SkeletonRow width="60%" height={12} />
          </View>
        </GlassCard>
      ))}
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📚</Text>
      <Text style={styles.emptyTitle}>Your library is empty</Text>
      <Text style={styles.emptyMessage}>
        Scan a StoryVerse book cover or visit the shop to unlock your first adventure
      </Text>
    </View>
  );

  const renderBook = ({ item }: { item: Book }) => (
    <BookCoverCard
      title={item.title}
      theme={item.theme}
      isUnlocked={item.isUnlocked}
      onPress={() => onNavigateToScanner(item.id)}
      style={styles.bookCard}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My Library</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      {isLoading ? (
        renderSkeletonGrid()
      ) : books.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={books}
          renderItem={renderBook}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: colors.text.primary,
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  placeholder: {
    width: 40,
  },
  grid: {
    padding: spacing.lg,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  bookCard: {
    width: '48%',
  },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  skeletonCard: {
    width: '48%',
    marginBottom: spacing.md,
    padding: spacing.sm,
  },
  skeletonCover: {
    marginBottom: spacing.sm,
    borderRadius: borderRadius.md,
  },
  skeletonInfo: {
    padding: spacing.xs,
  },
  skeletonTitle: {
    marginBottom: spacing.xs,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default LibraryScreen;

