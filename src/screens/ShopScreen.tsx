import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
} from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../theme/tokens';
import { GlassCard, SkeletonRow } from '../components/ui';

interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  imageUrl?: string;
  bookId: string;
}

interface ShopScreenProps {
  onNavigateBack: () => void;
  onPurchase: (productId: string) => void;
}

/**
 * ShopScreen - Headless Shopify storefront
 * 
 * Features:
 * - Product listing via Storefront API
 * - Loading skeleton states
 * - Purchase flow integration
 */
export const ShopScreen: React.FC<ShopScreenProps> = ({
  onNavigateBack,
  onPurchase,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate Shopify Storefront API fetch
    const fetchProducts = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1200));
      
      setProducts([
        {
          id: 'prod-001',
          title: 'The Midnight Garden',
          description: 'A magical journey through an enchanted garden that comes alive at night.',
          price: '$24.99',
          bookId: 'book-001',
        },
        {
          id: 'prod-002',
          title: 'Ocean Explorers',
          description: 'Dive deep into underwater adventures with amazing sea creatures.',
          price: '$24.99',
          bookId: 'book-002',
        },
        {
          id: 'prod-003',
          title: 'Stars Above',
          description: 'Explore the cosmos and discover the wonders of space.',
          price: '$24.99',
          bookId: 'book-003',
        },
        {
          id: 'prod-004',
          title: 'Magic Mirror Bundle',
          description: 'Personalized AR experience featuring your child as the story hero.',
          price: '$39.99',
          bookId: 'bundle-magic',
        },
      ]);
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  const renderSkeletonList = () => (
    <View style={styles.skeletonList}>
      {[1, 2, 3].map((i) => (
        <GlassCard key={i} style={styles.productCard}>
          <View style={styles.productContent}>
            <SkeletonRow variant="thumbnail" height={100} width={100} />
            <View style={styles.productInfo}>
              <SkeletonRow width="70%" height={18} style={{ marginBottom: spacing.sm }} />
              <SkeletonRow width="100%" height={14} style={{ marginBottom: spacing.xs }} />
              <SkeletonRow width="80%" height={14} style={{ marginBottom: spacing.md }} />
              <SkeletonRow width="30%" height={20} />
            </View>
          </View>
        </GlassCard>
      ))}
    </View>
  );

  const renderProduct = ({ item }: { item: Product }) => (
    <GlassCard style={styles.productCard}>
      <View style={styles.productContent}>
        <View style={styles.productImage}>
          {item.imageUrl ? (
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderText}>{item.title[0]}</Text>
            </View>
          )}
        </View>
        
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>{item.title}</Text>
          <Text style={styles.productDescription} numberOfLines={2}>
            {item.description}
          </Text>
          <View style={styles.productFooter}>
            <Text style={styles.productPrice}>{item.price}</Text>
            <TouchableOpacity
              style={styles.buyButton}
              onPress={() => onPurchase(item.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.buyButtonText}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </GlassCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Shop</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Upsell Banner */}
      <GlassCard variant="elevated" style={styles.upsellBanner}>
        <View style={styles.upsellContent}>
          <Text style={styles.upsellIcon}>✨</Text>
          <View style={styles.upsellText}>
            <Text style={styles.upsellTitle}>Magic Mirror Experience</Text>
            <Text style={styles.upsellDescription}>
              See your child become the hero of the story
            </Text>
          </View>
        </View>
      </GlassCard>

      {/* Product List */}
      {isLoading ? (
        renderSkeletonList()
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.productList}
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
  upsellBanner: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  upsellContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  upsellIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  upsellText: {
    flex: 1,
  },
  upsellTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.amber[400],
    marginBottom: spacing.xs,
  },
  upsellDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  productList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  skeletonList: {
    paddingHorizontal: spacing.lg,
  },
  productCard: {
    marginBottom: spacing.md,
  },
  productContent: {
    flexDirection: 'row',
    padding: spacing.md,
  },
  productImage: {
    width: 100,
    height: 150,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginRight: spacing.md,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.violet[900],
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.violet[400],
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  productDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.amber[400],
  },
  buyButton: {
    backgroundColor: colors.violet[700],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  buyButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
});

export default ShopScreen;

