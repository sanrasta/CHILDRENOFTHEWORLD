import React, { useState, useRef, useEffect } from 'react';
import {
  ViroARScene,
  ViroARImageMarker,
  ViroVideo,
  ViroARTrackingTargets,
  ViroAnimations,
  ViroNode,
} from '@reactvision/react-viro';
import { ar } from '../../theme/tokens';

// Register AR tracking targets - will be populated from fixtures.json
ViroARTrackingTargets.createTargets({
  midnight_garden_cover: {
    source: require('../../assets/targets/placeholder.png'),
    orientation: 'Up',
    physicalWidth: 0.15, // meters
  },
  ocean_explorers_cover: {
    source: require('../../assets/targets/placeholder.png'),
    orientation: 'Up',
    physicalWidth: 0.15,
  },
  stars_above_cover: {
    source: require('../../assets/targets/placeholder.png'),
    orientation: 'Up',
    physicalWidth: 0.15,
  },
});

// Register animations for fade effects
ViroAnimations.registerAnimations({
  fadeIn: {
    properties: { opacity: 1 },
    duration: ar.fadeInDuration,
    easing: 'EaseInEaseOut',
  },
  fadeOut: {
    properties: { opacity: 0 },
    duration: 200,
    easing: 'EaseInEaseOut',
  },
});

interface ARSceneProps {
  targetKey: string;
  videoSource: { uri: string } | number;
  physicalWidth: number;
  physicalHeight: number;
  onAnchorFound: () => void;
  onAnchorLost: () => void;
  onVideoComplete: () => void;
  onError: (error: string) => void;
}

/**
 * ARScene - Core AR image tracking scene
 * 
 * Implements:
 * - Image marker detection
 * - Deterministic AR behavior (fade in 500ms, pause on loss)
 * - Video overlay with muted playback
 */
export const ARScene: React.FC<ARSceneProps> = ({
  targetKey,
  videoSource,
  physicalWidth,
  physicalHeight,
  onAnchorFound,
  onAnchorLost,
  onVideoComplete,
  onError,
}) => {
  const [isAnchorFound, setIsAnchorFound] = useState(false);
  const [opacity, setOpacity] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const handleAnchorFound = () => {
    setIsAnchorFound(true);
    setIsPaused(false);
    onAnchorFound();
  };

  const handleAnchorUpdated = () => {
    // Anchor is still being tracked - keep video playing
    if (!isAnchorFound) {
      handleAnchorFound();
    }
  };

  const handleAnchorRemoved = () => {
    // Per spec: On anchor lost, pause video immediately and opacity to 0
    setIsAnchorFound(false);
    setIsPaused(true);
    setOpacity(0);
    onAnchorLost();
  };

  const handleVideoFinish = () => {
    onVideoComplete();
  };

  const handleVideoError = (event: any) => {
    onError(event.nativeEvent?.error || 'Video playback error');
  };

  return (
    <ViroARScene>
      <ViroARImageMarker
        target={targetKey}
        onAnchorFound={handleAnchorFound}
        onAnchorUpdated={handleAnchorUpdated}
        onAnchorRemoved={handleAnchorRemoved}
      >
        <ViroNode
          opacity={opacity}
          animation={{
            name: isAnchorFound ? 'fadeIn' : 'fadeOut',
            run: true,
            onFinish: () => setOpacity(isAnchorFound ? 1 : 0),
          }}
        >
          <ViroVideo
            source={videoSource}
            width={physicalWidth}
            height={physicalHeight}
            position={[0, 0, 0]}
            rotation={[-90, 0, 0]}
            paused={isPaused}
            loop={true}
            muted={true}
            volume={0}
            onFinish={handleVideoFinish}
            onError={handleVideoError}
          />
        </ViroNode>
      </ViroARImageMarker>
    </ViroARScene>
  );
};

export default ARScene;

