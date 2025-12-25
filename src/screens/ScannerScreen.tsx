import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { ViroARSceneNavigator } from '@reactvision/react-viro';
import { colors, typography, spacing, borderRadius, shadows, ar } from '../theme/tokens';
import ARScene from '../components/ar/ARScene';

// Import fixtures for book data
import fixtures from '../assets/fixtures.json';

interface ScannerScreenProps {
  bookId?: string;
  onNavigateBack: () => void;
  onScanComplete: (bookId: string) => void;
}

type ScanState = 'scanning' | 'tracking' | 'playing' | 'fallback' | 'error';

/**
 * ScannerScreen - AR Scanner MVP
 * 
 * Implements:
 * - ViroARSceneNavigator fullscreen
 * - StyleSheet-based HUD overlay (60fps performance)
 * - Deterministic AR: fade in 500ms, pause on loss
 * - 10-second fallback timer for Manual Play Mode
 */
export const ScannerScreen: React.FC<ScannerScreenProps> = ({
  bookId,
  onNavigateBack,
  onScanComplete,
}) => {
  const [scanState, setScanState] = useState<ScanState>('scanning');
  const [detectedBook, setDetectedBook] = useState<typeof fixtures[0] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  
  // Animation refs for HUD overlay
  const instructionOpacity = useRef(new Animated.Value(1)).current;
  const hudOpacity = useRef(new Animated.Value(1)).current;
  const fallbackTimeout = useRef<NodeJS.Timeout | null>(null);

  // Get book data from fixtures
  const currentBook = bookId 
    ? fixtures.find(b => b.bookId === bookId) 
    : fixtures[0];

  // Start fallback timer on mount
  useEffect(() => {
    startFallbackTimer();
    
    return () => {
      if (fallbackTimeout.current) {
        clearTimeout(fallbackTimeout.current);
      }
    };
  }, []);

  const startFallbackTimer = useCallback(() => {
    // Per spec: Fallback if no anchor in 10 seconds
    fallbackTimeout.current = setTimeout(() => {
      if (scanState === 'scanning') {
        setScanState('fallback');
      }
    }, ar.fallbackTimeout);
  }, [scanState]);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimeout.current) {
      clearTimeout(fallbackTimeout.current);
      fallbackTimeout.current = null;
    }
  }, []);

  const handleAnchorFound = useCallback(() => {
    clearFallbackTimer();
    setScanState('tracking');
    
    // Fade out instruction overlay
    Animated.timing(instructionOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setScanState('playing');
    });
    
    if (currentBook) {
      setDetectedBook(currentBook);
    }
  }, [currentBook, instructionOpacity, clearFallbackTimer]);

  const handleAnchorLost = useCallback(() => {
    setScanState('scanning');
    startFallbackTimer();
    
    // Fade in instruction overlay
    Animated.timing(instructionOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [instructionOpacity, startFallbackTimer]);

  const handleVideoComplete = useCallback(() => {
    if (currentBook) {
      onScanComplete(currentBook.bookId);
    }
  }, [currentBook, onScanComplete]);

  const handleError = useCallback((error: string) => {
    setScanState('error');
    setErrorMessage(error);
  }, []);

  const handlePlayFullscreen = useCallback(() => {
    // Manual play mode - simulate AR experience
    setScanState('playing');
    if (currentBook) {
      setDetectedBook(currentBook);
    }
  }, [currentBook]);

  const handleRetry = useCallback(() => {
    setScanState('scanning');
    setErrorMessage('');
    startFallbackTimer();
  }, [startFallbackTimer]);

  const renderARScene = () => {
    if (!currentBook) return null;

    return (
      <ARScene
        targetKey={currentBook.targetKey}
        videoSource={{ uri: `https://cdn.storyverse.app/videos/${currentBook.videoKey}.mp4` }}
        physicalWidth={currentBook.physicalWidthMeters}
        physicalHeight={currentBook.physicalHeightMeters}
        onAnchorFound={handleAnchorFound}
        onAnchorLost={handleAnchorLost}
        onVideoComplete={handleVideoComplete}
        onError={handleError}
      />
    );
  };

  const renderScanningOverlay = () => (
    <Animated.View style={[styles.overlay, { opacity: instructionOpacity }]}>
      <View style={styles.scanFrame}>
        <View style={[styles.cornerTL, styles.corner]} />
        <View style={[styles.cornerTR, styles.corner]} />
        <View style={[styles.cornerBL, styles.corner]} />
        <View style={[styles.cornerBR, styles.corner]} />
      </View>
      
      <Text style={styles.instruction}>
        Point camera at a StoryVerse book cover
      </Text>
    </Animated.View>
  );

  const renderFallbackOverlay = () => (
    <View style={styles.fallbackOverlay}>
      <View style={styles.fallbackContent}>
        <Text style={styles.fallbackIcon}>📱</Text>
        <Text style={styles.fallbackTitle}>Can't detect the book?</Text>
        <Text style={styles.fallbackMessage}>
          Make sure the book cover is well-lit and fully visible
        </Text>
        
        <TouchableOpacity
          style={styles.fallbackButton}
          onPress={handlePlayFullscreen}
          activeOpacity={0.8}
        >
          <Text style={styles.fallbackButtonText}>Play Fullscreen</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.retryButton}
          onPress={handleRetry}
          activeOpacity={0.8}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderErrorOverlay = () => (
    <View style={styles.errorOverlay}>
      <View style={styles.errorContent}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Something went wrong</Text>
        <Text style={styles.errorMessage}>{errorMessage}</Text>
        
        <TouchableOpacity
          style={styles.retryButton}
          onPress={handleRetry}
          activeOpacity={0.8}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTrackingIndicator = () => {
    if (scanState !== 'tracking' && scanState !== 'playing') return null;
    
    return (
      <View style={styles.trackingIndicator}>
        <View style={styles.trackingDot} />
        <Text style={styles.trackingText}>
          {scanState === 'playing' ? 'Playing' : 'Tracking'}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" hidden />
      
      {/* AR View */}
      <ViroARSceneNavigator
        style={styles.arView}
        initialScene={{
          scene: () => renderARScene(),
        }}
        autofocus={true}
      />
      
      {/* HUD Overlay - Uses StyleSheet for 60fps */}
      <SafeAreaView style={styles.hud} pointerEvents="box-none">
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onNavigateBack}
            activeOpacity={0.8}
          >
            <Text style={styles.backIcon}>✕</Text>
          </TouchableOpacity>
          
          {detectedBook && (
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle}>{detectedBook.title}</Text>
            </View>
          )}
        </View>
        
        {/* State-based overlays */}
        {scanState === 'scanning' && renderScanningOverlay()}
        {scanState === 'fallback' && renderFallbackOverlay()}
        {scanState === 'error' && renderErrorOverlay()}
        {renderTrackingIndicator()}
      </SafeAreaView>
    </View>
  );
};

const SCAN_FRAME_SIZE = 280;
const CORNER_SIZE = 40;
const CORNER_THICKNESS = 4;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  arView: {
    flex: 1,
  },
  hud: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'ios' ? spacing.md : spacing.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.bold,
  },
  bookInfo: {
    flex: 1,
    marginLeft: spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  bookTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: SCAN_FRAME_SIZE,
    height: SCAN_FRAME_SIZE * 1.5, // 1:1.5 aspect ratio
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderColor: colors.cyan[400],
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
  },
  instruction: {
    marginTop: spacing.xl,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  fallbackOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  fallbackContent: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginHorizontal: spacing.xl,
    alignItems: 'center',
    ...shadows.lg,
  },
  fallbackIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  fallbackTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  fallbackMessage: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  fallbackButton: {
    backgroundColor: colors.violet[700],
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    width: '100%',
    alignItems: 'center',
    ...shadows.md,
  },
  fallbackButtonText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  retryButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  retryButtonText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.cyan[400],
  },
  errorOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  errorContent: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginHorizontal: spacing.xl,
    alignItems: 'center',
    ...shadows.lg,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  errorTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.status.error,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  trackingIndicator: {
    position: 'absolute',
    bottom: spacing.xl,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  trackingDot: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.status.success,
    marginRight: spacing.sm,
  },
  trackingText: {
    fontSize: typography.fontSize.sm,
    color: colors.text.primary,
  },
});

export default ScannerScreen;

