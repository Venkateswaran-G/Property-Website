import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { WalkthroughDirection, WalkthroughNode } from '@/types/walkthrough';

export interface CinematicWalkthroughStageProps {
  node: WalkthroughNode;
  direction: WalkthroughDirection;
  isPlaying: boolean;
  isStaticMode: boolean;
  isMuted: boolean;
  onImageLoad?: () => void;
}

const transitionEase = [0.22, 1, 0.36, 1] as const;

const roomTransitionVariants = {
  enter: (dir: WalkthroughDirection) => {
    switch (dir) {
      case 'left':
        return { opacity: 0, x: '-5%', scale: 1.04 };
      case 'right':
        return { opacity: 0, x: '5%', scale: 1.04 };
      case 'back':
        return { opacity: 0, scale: 1.1 };
      case 'straight':
      default:
        return { opacity: 0, scale: 0.95 };
    }
  },
  center: {
    opacity: 1,
    x: '0%',
    scale: 1,
    transition: { duration: 0.85, ease: transitionEase },
  },
  exit: (dir: WalkthroughDirection) => {
    switch (dir) {
      case 'left':
        return {
          opacity: 0,
          x: '5%',
          scale: 1.02,
          transition: { duration: 0.75, ease: transitionEase },
        };
      case 'right':
        return {
          opacity: 0,
          x: '-5%',
          scale: 1.02,
          transition: { duration: 0.75, ease: transitionEase },
        };
      case 'back':
        return {
          opacity: 0,
          scale: 0.95,
          transition: { duration: 0.75, ease: transitionEase },
        };
      case 'straight':
      default:
        return {
          opacity: 0,
          scale: 1.12,
          transition: { duration: 0.85, ease: transitionEase },
        };
    }
  },
};

function getAmbientCameraKeyframes(pan: WalkthroughNode['cameraPan']) {
  switch (pan) {
    case 'pan-left':
      return { scale: [1.06, 1.09, 1.06], x: ['1.5%', '-1.5%', '1.5%'], y: ['0%', '-0.5%', '0%'] };
    case 'pan-right':
      return { scale: [1.06, 1.09, 1.06], x: ['-1.5%', '1.5%', '-1.5%'], y: ['0%', '-0.5%', '0%'] };
    case 'dolly-out':
      return { scale: [1.11, 1.04, 1.11], x: ['0%', '0.5%', '0%'], y: ['-0.5%', '0.5%', '-0.5%'] };
    case 'dolly-in':
    default:
      return { scale: [1.03, 1.11, 1.03], x: ['0%', '-0.5%', '0%'], y: ['0.4%', '-0.4%', '0.4%'] };
  }
}

export function CinematicWalkthroughStage({
  node,
  direction,
  isPlaying,
  isStaticMode,
  isMuted,
  onImageLoad,
}: CinematicWalkthroughStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = isPlaying && !isStaticMode && !prefersReducedMotion;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#171916]">
      <AnimatePresence mode="sync" custom={direction}>
        <motion.div
          key={node.nodeId}
          custom={direction}
          variants={prefersReducedMotion ? undefined : roomTransitionVariants}
          initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
          animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
          exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
          className="absolute inset-0 h-full w-full"
        >
          <motion.div
            animate={
              shouldAnimate
                ? getAmbientCameraKeyframes(node.cameraPan)
                : { scale: 1.02, x: '0%', y: '0%' }
            }
            transition={
              shouldAnimate
                ? { duration: 14, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.6, ease: 'easeOut' }
            }
            className="h-full w-full will-change-transform"
          >
            {node.videoUrl ? (
              <video
                src={node.videoUrl}
                poster={node.posterUrl}
                autoPlay={isPlaying}
                loop
                muted={isMuted}
                playsInline
                onLoadedData={onImageLoad}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={node.posterUrl}
                alt={`${node.displayName} — ${node.floorLabel}`}
                onLoad={onImageLoad}
                className="h-full w-full object-cover"
              />
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Subtle architectural vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171916]/90 via-transparent to-[#171916]/35"
      />
    </div>
  );
}
