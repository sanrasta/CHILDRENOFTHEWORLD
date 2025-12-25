# StoryVerse - Phygital AR Book Universe

A React Native Expo application that brings physical books to life through augmented reality. Scan book covers to trigger AR video overlays, unlock digital library content, and access personalized experiences.

## Tech Stack

- **Mobile**: React Native with Expo SDK 52 (development builds)
- **AR Engine**: @reactvision/react-viro for native image tracking
- **Styling**: NativeWind (TailwindCSS for React Native)
- **Backend**: NestJS + PostgreSQL (separate repository)
- **AI Pipeline**: n8n workflow integration (triggered via backend webhooks)
- **Commerce**: Headless Shopify Storefront API

## Project Structure

```
StoryVerse/
├── src/
│   ├── assets/
│   │   ├── targets/          # AR image markers
│   │   ├── videos/           # AR overlay videos
│   │   └── fixtures.json     # Book/target configuration
│   ├── components/
│   │   ├── ar/               # AR-specific components
│   │   │   └── ARScene.tsx   # ViroARScene implementation
│   │   └── ui/               # UI design system components
│   │       ├── GlassCard.tsx
│   │       ├── BookCoverCard.tsx
│   │       ├── ScanPortalButton.tsx
│   │       └── SkeletonRow.tsx
│   ├── screens/
│   │   ├── ScannerScreen.tsx # Main AR scanner
│   │   ├── HubScreen.tsx     # Home/discovery
│   │   ├── LibraryScreen.tsx # User's unlocked books
│   │   └── ShopScreen.tsx    # Shopify storefront
│   ├── lib/
│   │   ├── api/              # Backend API client
│   │   ├── shopify/          # Storefront API client
│   │   └── analytics/        # Event tracking
│   └── theme/
│       └── tokens.ts         # Midnight Library design tokens
├── tailwind.config.js        # TailwindCSS configuration
├── app.json                  # Expo configuration
└── App.tsx                   # Root component
```

## Design System: Midnight Library

Color palette:
- Background: slate-900 (#0f172a)
- Primary: violet-700 (#6d28d9)
- Secondary: amber-400 (#fbbf24)
- Accent: cyan-400 (#22d3ee)

## Getting Started

### Prerequisites

- Node.js 18+
- Xcode 15+ (iOS development)
- Android Studio (Android development)
- Physical iOS/Android device (AR requires camera)

### Installation

```bash
# Install dependencies
npm install

# Generate native projects
npx expo prebuild --clean

# Run on iOS (requires physical device for AR)
npx expo run:ios --device

# Run on Android
npx expo run:android
```

### Important Notes

1. **No Expo Go**: This project uses native modules (ViroReact) and requires development builds. Use `npx expo run:ios` or `npx expo run:android` for testing.

2. **Physical Device Required**: AR functionality requires a physical device with camera access. Simulator/emulator will not work for AR features.

3. **Asset Requirements**:
   - Target images and overlay videos must share the exact same aspect ratio
   - Use 1:1.5 aspect ratio across all v1 assets
   - Videos should be MP4 H.264, muted by default

## AR Behavior

The AR scanner implements deterministic behavior:

1. **On anchor found**: Fade opacity 0 to 1 over 500ms
2. **On anchor lost**: Pause video immediately, opacity to 0
3. **Fallback**: If no anchor in 10 seconds, show "Play Fullscreen" button

## Development Constraints

- App never calls n8n directly (security requirement)
- ScannerScreen uses StyleSheet and Animated API for 60fps performance
- Avoid NativeWind utility churn on ScannerScreen

## Environment Variables

Create a `.env` file with:

```
EXPO_PUBLIC_API_URL=https://api.storyverse.app
EXPO_PUBLIC_SHOPIFY_DOMAIN=your-store.myshopify.com
EXPO_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=your-storefront-token
```

## Phases

- Phase 0: Asset slots and product spec
- Phase 1: Scaffolding (complete)
- Phase 2: AR Scanner MVP
- Phase 3: Backend foundation (NestJS + Postgres)
- Phase 4: n8n personalization pipeline
- Phase 5: Commerce (headless Shopify)
- Phase 6: Global polish (i18n, privacy)

## License

Proprietary - All rights reserved

