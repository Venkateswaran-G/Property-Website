import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MANOR_HOTSPOTS } from '@/data/ashbourneManorSpaces';
import { useManorStore } from '@/stores/useManorStore';

function HotspotOrb({
  id,
  position,
}: {
  id: string;
  position: [number, number, number];
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const setSelectedHotspotId = useManorStore((s) => s.setSelectedHotspotId);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * 2.4) * 0.14;
    ringRef.current.scale.set(s, s, s);
  });

  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          setSelectedHotspotId(id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : '#C6A46A'}
          emissive="#C6A46A"
          emissiveIntensity={hovered ? 1.1 : 0.6}
        />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.19, 0.24, 24]} />
        <meshBasicMaterial color="#C6A46A" transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function HotspotMarkers() {
  const phase = useManorStore((s) => s.phase);
  if (phase === 'arrival') return null;

  return (
    <group>
      {MANOR_HOTSPOTS.map((hs) => (
        <HotspotOrb key={hs.id} id={hs.id} position={hs.position} />
      ))}
    </group>
  );
}
