import { Component, Suspense, useEffect, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { useManorStore } from '@/stores/useManorStore';
import { ExteriorEnvironment } from '@/three/ExteriorEnvironment';
import { InteriorArchitecture } from '@/three/InteriorArchitecture';
import { HotspotMarkers } from '@/three/HotspotMarkers';
import { FirstPersonRig } from '@/three/FirstPersonRig';

class WebGLErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function SceneReadyNotifier() {
  const setLoaded = useManorStore((s) => s.setLoaded);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(100), 350);
    return () => window.clearTimeout(timer);
  }, [setLoaded]);
  return null;
}

export function AshbourneManorScene() {
  const setWebglError = useManorStore((s) => s.setWebglError);
  const setLoaded = useManorStore((s) => s.setLoaded);

  return (
    <WebGLErrorBoundary onError={() => setWebglError(true)}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        camera={{ fov: 56, near: 0.1, far: 160, position: [0, 1.75, 22] }}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFShadowMap;
          setLoaded(100);
        }}
        className="h-full w-full"
      >
        {/* Golden-Hour Cotswold Daylight & Bounce */}
        <ambientLight intensity={0.42} color="#f7f2e8" />
        <hemisphereLight args={['#dce8f2', '#6b6352', 0.55]} />
        <directionalLight
          position={[28, 32, 24]}
          intensity={1.75}
          color="#fff1d6"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={90}
          shadow-camera-left={-32}
          shadow-camera-right={32}
          shadow-camera-top={32}
          shadow-camera-bottom={-32}
          shadow-bias={-0.0005}
        />

        <Suspense fallback={null}>
          <ExteriorEnvironment />
          <InteriorArchitecture />
          <HotspotMarkers />
          <FirstPersonRig />
          <SceneReadyNotifier />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
