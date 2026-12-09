import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Compass,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Sparkles,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { WalkthroughDirection, WalkthroughGraph, WalkthroughNode } from '@/types/walkthrough';
import { cn } from '@/utils/cn';
import { CinematicWalkthroughStage } from '@/components/walkthrough/CinematicWalkthroughStage';

export interface WalkthroughPlayerProps {
  graph: WalkthroughGraph;
  isOpen: boolean;
  onClose: () => void;
}

const DIRECTION_ICON: Record<WalkthroughDirection, typeof ArrowUp> = {
  left: ArrowLeft,
  straight: ArrowUp,
  right: ArrowRight,
  back: Undo2,
};

const GUIDED_TOUR_INTERVAL_MS = 6500;

export function WalkthroughPlayer({ graph, isOpen, onClose }: WalkthroughPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [currentNodeId, setCurrentNodeId] = useState(graph.initialNodeId);
  const [transitionDirection, setTransitionDirection] = useState<WalkthroughDirection>('straight');
  const [history, setHistory] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isGuidedTour, setIsGuidedTour] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isStaticMode, setIsStaticMode] = useState(false);

  const nodesById = useMemo(() => {
    const map = new Map<string, WalkthroughNode>();
    for (const node of graph.nodes) {
      map.set(node.nodeId, node);
    }
    return map;
  }, [graph.nodes]);

  const currentNode = nodesById.get(currentNodeId) ?? graph.nodes[0];

  const floors = useMemo(() => {
    const seen = new Map<string, string>();
    for (const node of graph.nodes) {
      if (!seen.has(node.floorId)) {
        seen.set(node.floorId, node.floorLabel);
      }
    }
    return Array.from(seen.entries()).map(([floorId, floorLabel]) => ({ floorId, floorLabel }));
  }, [graph.nodes]);

  const roomsOnCurrentFloor = useMemo(
    () => graph.nodes.filter((n) => n.floorId === currentNode?.floorId),
    [graph.nodes, currentNode?.floorId]
  );

  const outgoingEdges = useMemo(
    () => graph.edges.filter((edge) => edge.sourceNodeId === currentNode?.nodeId),
    [graph.edges, currentNode?.nodeId]
  );

  const adjacentNodes = useMemo(
    () =>
      outgoingEdges
        .map((edge) => nodesById.get(edge.destinationNodeId))
        .filter((n): n is WalkthroughNode => Boolean(n)),
    [outgoingEdges, nodesById]
  );

  // Reset state whenever opened
  useEffect(() => {
    if (!isOpen) return;
    setCurrentNodeId(graph.initialNodeId);
    setTransitionDirection('straight');
    setHistory([]);
    setIsPlaying(true);
    setIsGuidedTour(false);
    setIsStaticMode(false);
  }, [isOpen, graph.initialNodeId]);

  // Preload adjacent node posters for instant, seamless room-to-room transitions
  useEffect(() => {
    if (!isOpen) return;
    adjacentNodes.forEach((node) => {
      const img = new Image();
      img.src = node.posterUrl;
    });
  }, [isOpen, adjacentNodes]);

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const navigateToNode = useCallback(
    (
      destinationNodeId: string,
      direction: WalkthroughDirection = 'straight',
      pushHistory = true,
      fromGuidedTour = false
    ) => {
      if (!nodesById.has(destinationNodeId) || destinationNodeId === currentNodeId) return;
      if (!fromGuidedTour) {
        setIsGuidedTour(false);
      }
      if (pushHistory && currentNodeId) {
        setHistory((prev) => [...prev, currentNodeId]);
      }
      setTransitionDirection(direction);
      setCurrentNodeId(destinationNodeId);
      setIsPlaying(true);
    },
    [currentNodeId, nodesById]
  );

  // Guided Auto-Explore progression
  useEffect(() => {
    if (!isOpen || !isGuidedTour || !isPlaying || isStaticMode) return;
    const timer = window.setInterval(() => {
      const currentIndex = graph.nodes.findIndex((n) => n.nodeId === currentNodeId);
      const nextIndex = (currentIndex + 1) % graph.nodes.length;
      const nextNode = graph.nodes[nextIndex];
      if (nextNode) {
        navigateToNode(nextNode.nodeId, 'straight', true, true);
      }
    }, GUIDED_TOUR_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isOpen, isGuidedTour, isPlaying, isStaticMode, currentNodeId, graph.nodes, navigateToNode]);

  // Keyboard shortcuts (Escape to exit, Space to play/pause)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      } else if (e.key === ' ' && !isStaticMode) {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, isStaticMode]);

  const handleBack = () => {
    const previous = history[history.length - 1];
    if (!previous) return;
    setIsGuidedTour(false);
    setHistory((prev) => prev.slice(0, -1));
    setTransitionDirection('back');
    setCurrentNodeId(previous);
    setIsPlaying(true);
  };

  const handleSelectFloor = (floorId: string) => {
    const firstRoomOnFloor = graph.nodes.find((n) => n.floorId === floorId);
    if (firstRoomOnFloor) {
      navigateToNode(firstRoomOnFloor.nodeId, 'straight');
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await containerRef.current.requestFullscreen();
    }
  };

  if (!isOpen || !currentNode) return null;

  const currentIndex = graph.nodes.findIndex((n) => n.nodeId === currentNode.nodeId);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${graph.propertyName} Interactive Walkthrough`}
      className="fixed inset-0 z-50 flex flex-col bg-[#171916] text-[#F7F5EF]"
    >
      {/* Top Bar: Property, Room & Floor Info + Media Controls */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FFFFFF]/10 bg-[#171916]/90 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-3">
          <Compass className="h-5 w-5 text-[#C6A46A]" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C6A46A]">
              {graph.propertyName} · {currentNode.floorLabel} ({currentIndex + 1}/
              {graph.nodes.length})
            </p>
            <h2 className="font-editorial text-xl leading-tight text-[#F7F5EF] sm:text-2xl">
              {currentNode.displayName}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsStaticMode(false);
              setIsGuidedTour((prev) => !prev);
              setIsPlaying(true);
            }}
            aria-pressed={isGuidedTour}
            className={cn(
              'inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer',
              isGuidedTour
                ? 'border-[#C6A46A] bg-[#C6A46A]/20 text-[#C6A46A]'
                : 'border-[#FFFFFF]/20 text-[#F7F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A]'
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {isGuidedTour ? 'Guided Tour On' : 'Guided Tour'}
            </span>
          </button>

          {!isStaticMode && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause walkthrough animation' : 'Play walkthrough animation'}
              className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 text-xs uppercase tracking-[0.1em] hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          )}

          {currentNode.videoUrl && (
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 text-xs uppercase tracking-[0.1em] hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setIsStaticMode((prev) => !prev);
              setIsGuidedTour(false);
            }}
            aria-label={isStaticMode ? 'Enable motion walkthrough' : 'Switch to still gallery'}
            className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 text-xs uppercase tracking-[0.1em] hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isStaticMode ? 'Motion View' : 'Still View'}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 text-xs uppercase tracking-[0.1em] hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit walkthrough"
            className="inline-flex items-center gap-1.5 bg-[#C6A46A] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#171916] hover:bg-[#b89558] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </header>

      {/* Main Animated First-Person Viewport */}
      <div className="relative flex-1 overflow-hidden bg-[#171916]">
        <CinematicWalkthroughStage
          node={currentNode}
          direction={transitionDirection}
          isPlaying={isPlaying}
          isStaticMode={isStaticMode}
          isMuted={isMuted}
        />

        {/* Bottom Overlay: Room Description + Directional Navigation */}
        <div className="absolute right-0 bottom-0 left-0 z-10 px-4 pb-5 sm:px-8 sm:pb-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl border border-[#FFFFFF]/10 bg-[#171916]/75 p-4 backdrop-blur-md">
              <p className="text-xs tracking-[0.14em] uppercase text-[#C6A46A]">
                {currentNode.floorLabel}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#F7F5EF]/90">
                {currentNode.description}
              </p>
            </div>

            {/* Directional Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 border border-[#F7F5EF]/35 bg-[#171916]/80 px-4 py-3 text-xs font-medium tracking-[0.1em] uppercase text-[#F7F5EF] backdrop-blur-md hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
                >
                  <Undo2 className="h-4 w-4" aria-hidden="true" />
                  <span>Previous Room</span>
                </button>
              )}

              {outgoingEdges.map((edge) => {
                const Icon = DIRECTION_ICON[edge.direction];
                return (
                  <button
                    key={`${edge.sourceNodeId}-${edge.destinationNodeId}-${edge.direction}`}
                    type="button"
                    onClick={() => navigateToNode(edge.destinationNodeId, edge.direction)}
                    className="inline-flex items-center gap-2 border border-[#C6A46A]/60 bg-[#171916]/85 px-4 py-3 text-xs font-medium tracking-[0.1em] uppercase text-[#F7F5EF] backdrop-blur-md transition-colors hover:bg-[#C6A46A] hover:text-[#171916] cursor-pointer"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{edge.buttonLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar: Floor Selector + Room Selector */}
      <footer className="border-t border-[#FFFFFF]/10 bg-[#171916] px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Floor Selector */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#858B78]">
              <Layers className="h-3.5 w-3.5 text-[#C6A46A]" aria-hidden="true" />
              Floor:
            </span>
            <div className="flex gap-1.5">
              {floors.map((floor) => {
                const active = floor.floorId === currentNode.floorId;
                return (
                  <button
                    key={floor.floorId}
                    type="button"
                    onClick={() => handleSelectFloor(floor.floorId)}
                    className={cn(
                      'px-3 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer',
                      active
                        ? 'bg-[#C6A46A] text-[#171916]'
                        : 'border border-[#FFFFFF]/15 text-[#F7F5EF]/80 hover:border-[#C6A46A]'
                    )}
                  >
                    {floor.floorLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Room Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <span className="shrink-0 text-[11px] font-medium tracking-[0.14em] uppercase text-[#858B78]">
              Rooms:
            </span>
            <div className="flex gap-1.5">
              {roomsOnCurrentFloor.map((room) => {
                const active = room.nodeId === currentNode.nodeId;
                return (
                  <button
                    key={room.nodeId}
                    type="button"
                    onClick={() => navigateToNode(room.nodeId, 'straight')}
                    className={cn(
                      'shrink-0 px-3 py-1.5 text-xs transition-colors cursor-pointer',
                      active
                        ? 'border border-[#C6A46A] bg-[#343832] text-[#F7F5EF]'
                        : 'border border-[#FFFFFF]/10 text-[#F7F5EF]/75 hover:border-[#FFFFFF]/35 hover:text-[#F7F5EF]'
                    )}
                  >
                    {room.displayName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
