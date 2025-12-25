import React, { useState, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { HubScreen, LibraryScreen, ShopScreen } from './src/screens';
import ScannerScreen from './src/screens/ScannerScreen';
import { colors } from './src/theme/tokens';

// Import global CSS for NativeWind
import './global.css';

type Screen = 'hub' | 'scanner' | 'library' | 'shop';

/**
 * StoryVerse - Phygital AR Book Universe
 * 
 * Main app component handling navigation between screens.
 * Uses simple state-based navigation for MVP.
 */
export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('hub');
  const [selectedBookId, setSelectedBookId] = useState<string | undefined>();

  const navigateToScanner = useCallback((bookId?: string) => {
    setSelectedBookId(bookId);
    setCurrentScreen('scanner');
  }, []);

  const navigateToHub = useCallback(() => {
    setCurrentScreen('hub');
    setSelectedBookId(undefined);
  }, []);

  const navigateToLibrary = useCallback(() => {
    setCurrentScreen('library');
  }, []);

  const navigateToShop = useCallback(() => {
    setCurrentScreen('shop');
  }, []);

  const handleScanComplete = useCallback((bookId: string) => {
    console.log('Scan complete for book:', bookId);
    // TODO: Track scan event and navigate to post-scan experience
    navigateToHub();
  }, [navigateToHub]);

  const handlePurchase = useCallback((productId: string) => {
    console.log('Purchase initiated for product:', productId);
    // TODO: Integrate with Shopify Storefront API
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'scanner':
        return (
          <ScannerScreen
            bookId={selectedBookId}
            onNavigateBack={navigateToHub}
            onScanComplete={handleScanComplete}
          />
        );
      
      case 'library':
        return (
          <LibraryScreen
            onNavigateToScanner={navigateToScanner}
            onNavigateBack={navigateToHub}
          />
        );
      
      case 'shop':
        return (
          <ShopScreen
            onNavigateBack={navigateToHub}
            onPurchase={handlePurchase}
          />
        );
      
      case 'hub':
      default:
        return (
          <HubScreen
            onNavigateToScanner={() => navigateToScanner()}
            onNavigateToLibrary={navigateToLibrary}
            onNavigateToShop={navigateToShop}
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
});
