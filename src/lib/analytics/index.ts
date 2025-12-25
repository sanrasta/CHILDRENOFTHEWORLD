/**
 * Analytics - Event Tracking
 * 
 * Tracks user events for AR experiences, navigation, and commerce.
 */

export type EventName =
  | 'screen_view'
  | 'scan_started'
  | 'scan_target_found'
  | 'scan_target_lost'
  | 'scan_video_started'
  | 'scan_video_completed'
  | 'scan_fallback_triggered'
  | 'library_viewed'
  | 'shop_viewed'
  | 'product_viewed'
  | 'checkout_started'
  | 'purchase_completed';

export interface AnalyticsEvent {
  name: EventName;
  properties?: Record<string, string | number | boolean>;
  timestamp?: number;
}

class Analytics {
  private isEnabled: boolean = true;
  private queue: AnalyticsEvent[] = [];

  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  track(name: EventName, properties?: Record<string, string | number | boolean>) {
    if (!this.isEnabled) return;

    const event: AnalyticsEvent = {
      name,
      properties,
      timestamp: Date.now(),
    };

    this.queue.push(event);

    // In production, batch send to analytics backend
    if (__DEV__) {
      console.log('[Analytics]', event);
    }
  }

  screenView(screenName: string) {
    this.track('screen_view', { screen_name: screenName });
  }

  // AR-specific tracking
  scanStarted(bookId: string) {
    this.track('scan_started', { book_id: bookId });
  }

  scanTargetFound(bookId: string) {
    this.track('scan_target_found', { book_id: bookId });
  }

  scanTargetLost(bookId: string) {
    this.track('scan_target_lost', { book_id: bookId });
  }

  scanVideoStarted(bookId: string) {
    this.track('scan_video_started', { book_id: bookId });
  }

  scanVideoCompleted(bookId: string, watchDuration: number) {
    this.track('scan_video_completed', {
      book_id: bookId,
      watch_duration_ms: watchDuration,
    });
  }

  scanFallbackTriggered(bookId: string) {
    this.track('scan_fallback_triggered', { book_id: bookId });
  }

  // Commerce tracking
  productViewed(productId: string, productTitle: string) {
    this.track('product_viewed', {
      product_id: productId,
      product_title: productTitle,
    });
  }

  checkoutStarted(productId: string, price: number) {
    this.track('checkout_started', {
      product_id: productId,
      price,
    });
  }

  purchaseCompleted(productId: string, price: number, orderId: string) {
    this.track('purchase_completed', {
      product_id: productId,
      price,
      order_id: orderId,
    });
  }
}

export const analytics = new Analytics();
export default analytics;

