import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  Layers,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { MANOR_SPACES, type ManorFloor } from '@/data/ashbourneManorSpaces';
import { useManorStore } from '@/stores/useManorStore';
import { cn } from '@/utils/cn';

function LiveMinimap() {
  const playerPos = useManorStore((s) => s.playerPos);
  const activeFloor = useManorStore((s) => s.activeFloor);
  const setActiveModal = useManorStore((s) => s.setActiveModal);

  // Map world X [-16, 16] and Z [-28, 24] into SVG 112x112 viewBox
  const mapX = Math.max(8, Math.min(104, ((playerPos[0] + 16) / 32) * 96 + 8));
  const mapZ = Math.max(8, Math.min(104, ((24 - playerPos[2]) / 52) * 96 + 8));

  return (
    <button
      type="button"
      onClick={() => setActiveModal('floorplan')}
      title="Open Interactive Floor Plan"
      className="group hidden flex-col items-center border border-[#FFFFFF]/15 bg-[#171916]/75 p-2.5 backdrop-blur-md transition-colors hover:border-[#C6A46A] sm:flex cursor-pointer"
    >
      <svg width="96" height="96" viewBox="0 0 112 112" aria-label="Ashbourne Manor Minimap">
        {/* Gardens */}
        <rect
          x="10"
          y="8"
          width="92"
          height="96"
          fill="none"
          stroke="#858B78"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        {/* Manor Footprint */}
        <rect
          x="22"
          y="36"
          width="68"
          height="42"
          fill="#343832"
          fillOpacity="0.55"
          stroke="#C6A46A"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {/* Entrance Hall Center */}
        <line x1="46" y1="36" x2="46" y2="78" stroke="#F7F5EF" strokeOpacity="0.25" />
        <line x1="66" y1="36" x2="66" y2="78" stroke="#F7F5EF" strokeOpacity="0.25" />
        {/* Player Dot */}
        <circle cx={mapX} cy={112 - mapZ} r="4.5" fill="#C6A46A" />
        <circle cx={mapX} cy={112 - mapZ} r="8" fill="#C6A46A" fillOpacity="0.28" />
      </svg>
      <span className="mt-1 text-[9px] font-medium tracking-[0.16em] uppercase text-[#C6A46A]">
        {activeFloor === 'first' ? 'First Floor' : activeFloor === 'ground' ? 'Ground Floor' : 'Grounds'}
      </span>
    </button>
  );
}

function MobileTouchJoystick() {
  const setMobileMoveInput = useManorStore((s) => s.setMobileMoveInput);
  const padRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  const handleTouch = (clientX: number, clientY: number) => {
    if (!padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2 - 12;
    const dx = Math.max(-maxR, Math.min(maxR, clientX - cx));
    const dy = Math.max(-maxR, Math.min(maxR, clientY - cy));
    setKnob({ x: dx, y: dy });
    setMobileMoveInput({ x: dx / maxR, y: -dy / maxR });
  };

  const reset = () => {
    setKnob({ x: 0, y: 0 });
    setMobileMoveInput({ x: 0, y: 0 });
  };

  return (
    <div
      ref={padRef}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) handleTouch(t.clientX, t.clientY);
      }}
      onTouchMove={(e) => {
        const t = e.touches[0];
        if (t) handleTouch(t.clientX, t.clientY);
      }}
      onTouchEnd={reset}
      onTouchCancel={reset}
      aria-label="Movement joystick"
      className="relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-[#C6A46A]/50 bg-[#171916]/65 backdrop-blur-md md:hidden"
    >
      <div
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        className="h-9 w-9 rounded-full bg-[#C6A46A]/90 shadow"
      />
    </div>
  );
}

export function ManorHud() {
  const phase = useManorStore((s) => s.phase);
  const mode = useManorStore((s) => s.mode);
  const guidedPaused = useManorStore((s) => s.guidedPaused);
  const currentSpaceId = useManorStore((s) => s.currentSpaceId);
  const exploredSpaceIds = useManorStore((s) => s.exploredSpaceIds);
  const activeFloor = useManorStore((s) => s.activeFloor);
  const doorwayPrompt = useManorStore((s) => s.doorwayPrompt);
  const roomEntryBanner = useManorStore((s) => s.roomEntryBanner);
  const activeModal = useManorStore((s) => s.activeModal);
  const soundEnabled = useManorStore((s) => s.soundEnabled);
  const isLoaded = useManorStore((s) => s.isLoaded);

  const enterManor = useManorStore((s) => s.enterManor);
  const setMode = useManorStore((s) => s.setMode);
  const toggleGuidedPaused = useManorStore((s) => s.toggleGuidedPaused);
  const setActiveModal = useManorStore((s) => s.setActiveModal);
  const toggleSound = useManorStore((s) => s.toggleSound);
  const goToNextSpace = useManorStore((s) => s.goToNextSpace);
  const goToPreviousSpace = useManorStore((s) => s.goToPreviousSpace);
  const navigateToSpace = useManorStore((s) => s.navigateToSpace);

  const [visibleBanner, setVisibleBanner] = useState<string | null>(null);

  useEffect(() => {
    if (!roomEntryBanner) return;
    setVisibleBanner(roomEntryBanner);
    const timer = window.setTimeout(() => setVisibleBanner(null), 2600);
    return () => window.clearTimeout(timer);
  }, [roomEntryBanner]);

  const currentSpace =
    MANOR_SPACES.find((s) => s.id === currentSpaceId) ?? MANOR_SPACES[0];

  const floorSpaces = MANOR_SPACES.filter((s) => s.floor === activeFloor);
  const floorExploredCount = floorSpaces.filter((s) =>
    exploredSpaceIds.includes(s.id)
  ).length;

  const jumpToFloor = (floor: ManorFloor) => {
    const first =
      floor === 'exterior'
        ? MANOR_SPACES.find((s) => s.id === 'south-terrace') ?? MANOR_SPACES[0]
        : MANOR_SPACES.find((s) => s.floor === floor);
    if (first) navigateToSpace(first.id);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between text-[#F7F5EF]">
      {/* ================= TOP NAVIGATION BAR ================= */}
      <header className="pointer-events-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#F4D9A0]/20 bg-[#241B13]/80 px-4 py-3.5 backdrop-blur-md sm:px-8">
        <button
          type="button"
          onClick={() => setActiveModal('none')}
          className="text-left cursor-pointer"
        >
          <span className="font-editorial text-xl tracking-[0.2em] uppercase text-[#F4D9A0] sm:text-2xl">
            Ashbourne Manor
          </span>
          <span className="block text-[9px] tracking-[0.22em] uppercase text-[#C8792C]">
            Cotswolds · Private Estate
          </span>
        </button>

        <nav aria-label="Manor navigation" className="flex flex-wrap items-center gap-4 sm:gap-6">
          {(
            [
              { label: 'Explore', modal: 'none' },
              { label: 'Floor Plan', modal: 'floorplan' },
              { label: 'Gallery', modal: 'gallery' },
              { label: 'About the Manor', modal: 'about' },
            ] as const
          ).map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveModal(item.modal)}
              className={cn(
                'text-[11px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer',
                activeModal === item.modal
                  ? 'text-[#C6A46A]'
                  : 'text-[#F7F5EF]/85 hover:text-[#C6A46A]'
              )}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActiveModal('booking')}
            className="bg-[#C8792C] px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF6EE] hover:bg-[#F4D9A0] hover:text-[#241B13] transition-colors cursor-pointer"
          >
            Book Your Stay
          </button>
          <Link
            to={ROUTES.home}
            className="inline-flex items-center gap-1 border border-[#FFFFFF]/25 px-3 py-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#F7F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link
            to={ROUTES.villaDetail('ashbourne-manor-cotswolds')}
            className="inline-flex items-center gap-1 border border-[#FFFFFF]/25 px-3 py-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#F7F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exit 3D</span>
          </Link>
        </nav>
      </header>

      {/* ================= CENTER OVERLAYS (ARRIVAL / ENTRY LABEL / DOORWAY PROMPT) ================= */}
      <div className="relative flex flex-1 flex-col items-center justify-center px-4">
        {/* Initial Loading Veil */}
        {!isLoaded && (
          <div className="pointer-events-auto fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#171916] text-[#F7F5EF]">
            <p className="font-editorial text-3xl tracking-[0.22em] uppercase">
              Ashbourne Manor
            </p>
            <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[#C6A46A]">
              Preparing 3D Estate Architecture...
            </p>
          </div>
        )}

        {/* Arrival Welcome Screen */}
        {isLoaded && phase === 'arrival' && (
          <div className="pointer-events-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#C6A46A]">
              Burford, Oxfordshire · Grade II Cotswold Estate
            </p>
            <h1 className="mt-4 font-editorial text-4xl leading-tight font-normal text-[#F4D9A0] drop-shadow-md sm:text-6xl">
              Welcome to Ashbourne Manor
            </h1>
            <p className="mt-4 text-base text-[#FAF6EE]/95 drop-shadow sm:text-lg">
              Discover every space. Experience exceptional living.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={enterManor}
                className="bg-[#C8792C] px-8 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#FAF6EE] shadow-lg transition-colors hover:bg-[#F4D9A0] hover:text-[#241B13] cursor-pointer"
              >
                ENTER THE MANOR
              </button>
              <button
                type="button"
                onClick={() => setMode('guided')}
                className="border border-[#F4D9A0]/55 bg-[#241B13]/60 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#F4D9A0] backdrop-blur-md transition-colors hover:bg-[#5B4632] cursor-pointer"
              >
                Guided Tour
              </button>
            </div>
          </div>
        )}

        {/* Room Entry Fade Label */}
        {phase === 'exploring' && visibleBanner && (
          <div className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 border border-[#C6A46A]/40 bg-[#171916]/75 px-6 py-2.5 text-center backdrop-blur-md transition-opacity duration-500">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#F7F5EF]">
              {visibleBanner}
            </p>
          </div>
        )}

        {/* Doorway Proximity Prompt */}
        {phase === 'exploring' && doorwayPrompt && mode === 'self' && (
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 border border-[#C6A46A]/50 bg-[#171916]/80 px-5 py-2 text-xs tracking-[0.12em] uppercase text-[#C6A46A] backdrop-blur-md">
            {doorwayPrompt}
          </div>
        )}
      </div>

      {/* ================= BOTTOM HUD & NAVIGATION ================= */}
      {phase !== 'arrival' && (
        <div className="space-y-3 px-4 pb-4 sm:px-8 sm:pb-5">
          {/* Progress + Minimap + Mobile Joystick */}
          <div className="flex items-end justify-between gap-4">
            <div className="pointer-events-auto border border-[#FFFFFF]/10 bg-[#171916]/70 px-4 py-2 backdrop-blur-md">
              <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#C6A46A]">
                {currentSpace?.floorLabel.toUpperCase()} — {floorExploredCount} /{' '}
                {floorSpaces.length} SPACES EXPLORED
              </p>
              <p className="mt-0.5 text-xs text-[#F7F5EF]/80 hidden sm:block">
                {mode === 'guided'
                  ? 'Guided Experience — Sit back or pause anytime'
                  : 'WASD / Arrows to walk · Drag to look · Click gold markers for details'}
              </p>
            </div>

            <div className="pointer-events-auto flex items-end gap-3">
              {mode === 'self' && <MobileTouchJoystick />}
              <LiveMinimap />
            </div>
          </div>

          {/* Bottom Navigation Bar */}
          <footer className="pointer-events-auto flex flex-wrap items-center justify-between gap-3 border border-[#FFFFFF]/10 bg-[#171916]/85 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPreviousSpace}
                className="inline-flex items-center gap-1 border border-[#FFFFFF]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Previous Space</span>
              </button>

              <div className="px-2 text-center">
                <p className="font-editorial text-lg leading-none text-[#F7F5EF]">
                  {currentSpace?.name}
                </p>
              </div>

              <button
                type="button"
                onClick={goToNextSpace}
                className="inline-flex items-center gap-1 border border-[#FFFFFF]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
              >
                <span className="hidden sm:inline">Next Space</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Floor Selector */}
            <div className="flex items-center gap-1.5">
              <Layers className="mr-1 hidden h-3.5 w-3.5 text-[#C6A46A] sm:block" />
              {(
                [
                  { id: 'ground', label: 'Ground Floor' },
                  { id: 'first', label: 'First Floor' },
                  { id: 'exterior', label: 'Gardens' },
                ] as const
              ).map((fl) => (
                <button
                  key={fl.id}
                  type="button"
                  onClick={() => jumpToFloor(fl.id)}
                  className={cn(
                    'px-2.5 py-1.5 text-[10px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer',
                    activeFloor === fl.id
                      ? 'bg-[#C6A46A] text-[#171916]'
                      : 'border border-[#FFFFFF]/15 text-[#F7F5EF]/80 hover:border-[#C6A46A]'
                  )}
                >
                  {fl.label}
                </button>
              ))}
            </div>

            {/* Guided Tour & Sound Toggle */}
            <div className="flex items-center gap-2">
              {mode === 'guided' ? (
                <>
                  <button
                    type="button"
                    onClick={toggleGuidedPaused}
                    className="inline-flex items-center gap-1.5 border border-[#C6A46A] bg-[#C6A46A]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[#C6A46A] cursor-pointer"
                  >
                    {guidedPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    <span>{guidedPaused ? 'Resume' : 'Pause Tour'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('self')}
                    className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] hover:border-[#C6A46A] cursor-pointer"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>Self Explore</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setMode('guided')}
                  className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#C6A46A]" />
                  <span>Guided Tour</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
                className="border border-[#FFFFFF]/20 p-1.5 hover:border-[#C6A46A] hover:text-[#C6A46A] cursor-pointer"
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
