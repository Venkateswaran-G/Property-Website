import { create } from 'zustand';
import { MANOR_SPACES, type ManorFloor } from '@/data/ashbourneManorSpaces';

export type ExplorationPhase = 'arrival' | 'entering' | 'exploring';
export type ExplorationMode = 'self' | 'guided';
export type ManorModalType = 'none' | 'floorplan' | 'gallery' | 'about' | 'booking';

interface ManorState {
  phase: ExplorationPhase;
  mode: ExplorationMode;
  guidedPaused: boolean;
  guidedIndex: number;
  currentSpaceId: string;
  exploredSpaceIds: string[];
  activeFloor: ManorFloor;
  frontDoorOpen: boolean;
  doorwayPrompt: string | null;
  roomEntryBanner: string | null;
  selectedHotspotId: string | null;
  activeModal: ManorModalType;
  soundEnabled: boolean;
  isLoaded: boolean;
  loadProgress: number;
  webglError: boolean;
  playerPos: [number, number, number];
  playerYaw: number;
  teleportTargetSpaceId: string | null;
  mobileMoveInput: { x: number; y: number };

  setLoaded: (progress: number) => void;
  setWebglError: (hasError: boolean) => void;
  enterManor: () => void;
  setPhase: (phase: ExplorationPhase) => void;
  setMode: (mode: ExplorationMode) => void;
  toggleGuidedPaused: () => void;
  setGuidedIndex: (index: number) => void;
  setCurrentSpace: (spaceId: string) => void;
  setFrontDoorOpen: (open: boolean) => void;
  setDoorwayPrompt: (prompt: string | null) => void;
  setSelectedHotspotId: (id: string | null) => void;
  setActiveModal: (modal: ManorModalType) => void;
  toggleSound: () => void;
  updatePlayerTransform: (pos: [number, number, number], yaw: number) => void;
  navigateToSpace: (spaceId: string) => void;
  clearTeleportTarget: () => void;
  setMobileMoveInput: (input: { x: number; y: number }) => void;
  goToNextSpace: () => void;
  goToPreviousSpace: () => void;
}

export const useManorStore = create<ManorState>((set, get) => ({
  phase: 'arrival',
  mode: 'self',
  guidedPaused: false,
  guidedIndex: 0,
  currentSpaceId: 'exterior-approach',
  exploredSpaceIds: ['exterior-approach'],
  activeFloor: 'exterior',
  frontDoorOpen: false,
  doorwayPrompt: null,
  roomEntryBanner: null,
  selectedHotspotId: null,
  activeModal: 'none',
  soundEnabled: false,
  isLoaded: false,
  loadProgress: 0,
  webglError: false,
  playerPos: [0, 1.75, 22],
  playerYaw: 0,
  teleportTargetSpaceId: null,
  mobileMoveInput: { x: 0, y: 0 },

  setLoaded: (progress) =>
    set({
      loadProgress: progress,
      isLoaded: progress >= 100,
    }),

  setWebglError: (hasError) => set({ webglError: hasError }),

  enterManor: () =>
    set({
      phase: 'entering',
      frontDoorOpen: true,
      mode: 'self',
      activeModal: 'none',
    }),

  setPhase: (phase) => set({ phase }),

  setMode: (mode) =>
    set((state) => ({
      mode,
      guidedPaused: false,
      frontDoorOpen: mode === 'guided' ? true : state.frontDoorOpen,
      phase: mode === 'guided' ? 'exploring' : state.phase,
      guidedIndex:
        mode === 'guided'
          ? Math.max(
              0,
              MANOR_SPACES.findIndex((s) => s.id === state.currentSpaceId)
            )
          : state.guidedIndex,
    })),

  toggleGuidedPaused: () => set((state) => ({ guidedPaused: !state.guidedPaused })),

  setGuidedIndex: (index) => set({ guidedIndex: index }),

  setCurrentSpace: (spaceId) => {
    const space = MANOR_SPACES.find((s) => s.id === spaceId);
    if (!space) return;
    const prev = get();
    if (prev.currentSpaceId === spaceId) return;

    const explored = prev.exploredSpaceIds.includes(spaceId)
      ? prev.exploredSpaceIds
      : [...prev.exploredSpaceIds, spaceId];

    set({
      currentSpaceId: spaceId,
      activeFloor: space.floor,
      exploredSpaceIds: explored,
      roomEntryBanner: space.name.toUpperCase(),
    });
  },

  setFrontDoorOpen: (open) => set({ frontDoorOpen: open }),
  setDoorwayPrompt: (prompt) => set({ doorwayPrompt: prompt }),
  setSelectedHotspotId: (id) => set({ selectedHotspotId: id }),
  setActiveModal: (modal) => set({ activeModal: modal }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

  updatePlayerTransform: (pos, yaw) => set({ playerPos: pos, playerYaw: yaw }),

  navigateToSpace: (spaceId) => {
    const space = MANOR_SPACES.find((s) => s.id === spaceId);
    if (!space) return;
    set({
      phase: 'exploring',
      mode: 'self',
      frontDoorOpen: true,
      teleportTargetSpaceId: spaceId,
      activeModal: 'none',
    });
  },

  clearTeleportTarget: () => set({ teleportTargetSpaceId: null }),
  setMobileMoveInput: (input) => set({ mobileMoveInput: input }),

  goToNextSpace: () => {
    const { currentSpaceId, navigateToSpace } = get();
    const idx = MANOR_SPACES.findIndex((s) => s.id === currentSpaceId);
    const next = MANOR_SPACES[(idx + 1) % MANOR_SPACES.length];
    if (next) navigateToSpace(next.id);
  },

  goToPreviousSpace: () => {
    const { currentSpaceId, navigateToSpace } = get();
    const idx = MANOR_SPACES.findIndex((s) => s.id === currentSpaceId);
    const prevIdx = idx <= 0 ? MANOR_SPACES.length - 1 : idx - 1;
    const prev = MANOR_SPACES[prevIdx];
    if (prev) navigateToSpace(prev.id);
  },
}));
