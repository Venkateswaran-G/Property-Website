import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import * as THREE from 'three';
import { useManorStore } from '@/stores/useManorStore';
import {
  createCotswoldLimestoneTexture,
  createLawnTexture,
  createOakWoodTexture,
} from '@/three/materials';

function SwayingTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const canopyRef = useRef<THREE.Group>(null);
  const phaseOffset = position[0] * 0.37 + position[2] * 0.21;

  useFrame(({ clock }) => {
    if (!canopyRef.current) return;
    const t = clock.getElapsedTime() + phaseOffset;
    canopyRef.current.rotation.z = Math.sin(t * 0.9) * 0.024;
    canopyRef.current.rotation.x = Math.cos(t * 0.7) * 0.018;
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.3, 3.8, 8]} />
        <meshStandardMaterial color="#4c3b2b" roughness={0.92} />
      </mesh>
      <group ref={canopyRef} position={[0, 3.8, 0]}>
        <mesh position={[0, 0.65, 0]} castShadow>
          <dodecahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial color="#465839" roughness={0.85} />
        </mesh>
        <mesh position={[0.95, 0.1, 0.5]} castShadow>
          <dodecahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial color="#556945" roughness={0.85} />
        </mesh>
        <mesh position={[-0.85, 0.2, -0.4]} castShadow>
          <dodecahedronGeometry args={[1.2, 1]} />
          <meshStandardMaterial color="#3e4f32" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

function MullionedWindow({
  position,
  size = [1.9, 2.2],
}: {
  position: [number, number, number];
  size?: [number, number];
}) {
  const [w, h] = size;
  return (
    <group position={position}>
      {/* Stone Surround */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[w + 0.24, h + 0.24, 0.08]} />
        <meshStandardMaterial color="#dfd5c0" roughness={0.82} />
      </mesh>
      {/* Reflective Glass */}
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial
          color="#7e97aa"
          metalness={0.25}
          roughness={0.06}
          reflectivity={0.96}
          transparent
          opacity={0.78}
        />
      </mesh>
      {/* Dark Bronze Mullions */}
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[0.05, h, 0.03]} />
        <meshStandardMaterial color="#252420" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.2, 0.04]}>
        <boxGeometry args={[w, 0.05, 0.03]} />
        <meshStandardMaterial color="#252420" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.45, 0.04]}>
        <boxGeometry args={[w, 0.05, 0.03]} />
        <meshStandardMaterial color="#252420" metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

export function ExteriorEnvironment() {
  const frontDoorOpen = useManorStore((s) => s.frontDoorOpen);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Group>(null);
  const fountainWaterRef = useRef<THREE.Mesh>(null);

  const limestoneTex = useMemo(() => createCotswoldLimestoneTexture(6, 3), []);
  const lawnTex = useMemo(() => createLawnTexture(20, 20), []);
  const oakTex = useMemo(() => createOakWoodTexture(1, 2), []);

  useFrame(({ clock }, delta) => {
    const targetLeft = frontDoorOpen ? -Math.PI * 0.48 : 0;
    const targetRight = frontDoorOpen ? Math.PI * 0.48 : 0;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.y,
        targetLeft,
        Math.min(1, delta * 3.5)
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.y,
        targetRight,
        Math.min(1, delta * 3.5)
      );
    }
    const t = clock.getElapsedTime();
    if (cloudsRef.current) {
      cloudsRef.current.position.x = Math.sin(t * 0.03) * 8;
    }
    if (fountainWaterRef.current) {
      fountainWaterRef.current.position.y = 0.34 + Math.sin(t * 2.5) * 0.015;
    }
  });

  const treePositions: Array<{ pos: [number, number, number]; scale: number }> = [
    { pos: [-18, 0, 18], scale: 1.25 },
    { pos: [19, 0, 17], scale: 1.15 },
    { pos: [-22, 0, 4], scale: 1.35 },
    { pos: [22, 0, 2], scale: 1.3 },
    { pos: [-20, 0, -16], scale: 1.4 },
    { pos: [20, 0, -18], scale: 1.2 },
    { pos: [-14, 0, -28], scale: 1.45 },
    { pos: [13, 0, -29], scale: 1.35 },
    { pos: [0, 0, -34], scale: 1.5 },
  ];

  return (
    <group>
      {/* Cotswold Sky & Lightweight Drifting Clouds */}
      <Sky sunPosition={[45, 28, 32]} turbidity={3} rayleigh={1.2} mieCoefficient={0.004} />
      <group ref={cloudsRef}>
        {(
          [
            [-18, 22, -20],
            [16, 25, -10],
            [-4, 24, -28],
          ] as Array<[number, number, number]>
        ).map(([cx, cy, cz], idx) => (
          <group key={idx} position={[cx, cy, cz]}>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[3.2, 10, 10]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
            </mesh>
            <mesh position={[2.5, -0.4, 0.5]}>
              <sphereGeometry args={[2.4, 10, 10]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
            </mesh>
            <mesh position={[-2.4, -0.5, -0.4]}>
              <sphereGeometry args={[2.2, 10, 10]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Estate Ground & Parkland */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial map={lawnTex} roughness={0.95} />
      </mesh>

      {/* Gravel Carriage Sweep & Circular Arrival Courtyard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 21]} receiveShadow>
        <planeGeometry args={[14, 22]} />
        <meshStandardMaterial color="#cfc6b4" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 17.5]} receiveShadow>
        <circleGeometry args={[7.5, 32]} />
        <meshStandardMaterial color="#d4cbb9" roughness={0.9} />
      </mesh>

      {/* Wrought-Iron Estate Gate Piers & Warm Pier Lanterns */}
      {[-4.2, 4.2].map((gx) => (
        <group key={gx} position={[gx, 0, 27.5]}>
          <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.9, 2.7, 0.9]} />
            <meshStandardMaterial map={limestoneTex} roughness={0.82} />
          </mesh>
          <mesh position={[0, 2.85, 0]} castShadow>
            <sphereGeometry args={[0.32, 12, 12]} />
            <meshStandardMaterial map={limestoneTex} roughness={0.8} />
          </mesh>
          <mesh position={[0, 3.28, 0]}>
            <boxGeometry args={[0.24, 0.36, 0.24]} />
            <meshStandardMaterial color="#C6A46A" emissive="#ffd180" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}

      {/* Classical Limestone Courtyard Fountain */}
      <group position={[0, 0, 17.5]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.1, 2.3, 0.44, 24]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.78} />
        </mesh>
        <mesh ref={fountainWaterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.34, 0]}>
          <circleGeometry args={[1.9, 24]} />
          <meshPhysicalMaterial
            color="#4c838a"
            roughness={0.08}
            metalness={0.1}
            transparent
            opacity={0.85}
          />
        </mesh>
        <mesh position={[0, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.35, 0.9, 16]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.78} />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <cylinderGeometry args={[0.8, 0.3, 0.2, 20]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.78} />
        </mesh>
      </group>

      {/* Boxwood Parterre Hedges & Topiary Flanking Entrance */}
      {[-5.5, 5.5].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.45, 13.5]} castShadow receiveShadow>
            <boxGeometry args={[5.5, 0.9, 1.1]} />
            <meshStandardMaterial color="#3c4f31" roughness={0.9} />
          </mesh>
          <mesh position={[x > 0 ? x - 2.6 : x + 2.6, 1.05, 13.5]} castShadow>
            <sphereGeometry args={[0.55, 12, 12]} />
            <meshStandardMaterial color="#35482b" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Swaying Parkland Trees */}
      {treePositions.map((t, i) => (
        <SwayingTree key={i} position={t.pos} scale={t.scale} />
      ))}

      {/* Front Stone Portico, Steps & Bronze Carriage Lanterns */}
      <mesh position={[0, 0.05, 11.4]} receiveShadow>
        <boxGeometry args={[4.8, 0.14, 2.8]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.85} />
      </mesh>
      {[-1.8, 1.8].map((x) => (
        <group key={x} position={[x, 0, 12.1]}>
          {/* Column Plinth */}
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.45, 0.62]} />
            <meshStandardMaterial map={limestoneTex} roughness={0.8} />
          </mesh>
          {/* Classical Column Shaft */}
          <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.21, 0.25, 3.4, 16]} />
            <meshStandardMaterial map={limestoneTex} roughness={0.8} />
          </mesh>
          {/* Column Capital */}
          <mesh position={[0, 3.85, 0]} castShadow>
            <boxGeometry args={[0.58, 0.25, 0.58]} />
            <meshStandardMaterial map={limestoneTex} roughness={0.8} />
          </mesh>
          {/* Warm Bronze Carriage Lantern */}
          <mesh position={[x > 0 ? 0.55 : -0.55, 2.3, -1.85]}>
            <boxGeometry args={[0.18, 0.34, 0.18]} />
            <meshStandardMaterial
              color="#C6A46A"
              emissive="#ffcf7d"
              emissiveIntensity={1.4}
            />
          </mesh>
          <pointLight
            position={[x > 0 ? 0.55 : -0.55, 2.3, -1.6]}
            color="#ffdba1"
            intensity={1.1}
            distance={6}
          />
        </group>
      ))}
      {/* Portico Pediment */}
      <mesh position={[0, 4.15, 11.4]} castShadow receiveShadow>
        <boxGeometry args={[5.0, 0.58, 2.8]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.8} />
      </mesh>
      <mesh position={[0, 4.68, 11.4]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[3.4, 0.85, 4]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.82} />
      </mesh>

      {/* Main Front Facade Walls & Stone Cornice */}
      <mesh position={[-7.6, 3.7, 10.0]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 7.4, 0.45]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.85} />
      </mesh>
      <mesh position={[8.1, 3.7, 10.0]} castShadow receiveShadow>
        <boxGeometry args={[13.8, 7.4, 0.45]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.85} />
      </mesh>
      <mesh position={[0, 5.4, 10.0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 4.0, 0.45]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.85} />
      </mesh>
      {/* Horizontal Cotswold Stone Cornice */}
      <mesh position={[0.4, 3.75, 10.25]} castShadow>
        <boxGeometry args={[29.8, 0.2, 0.2]} />
        <meshStandardMaterial color="#dfd5c0" roughness={0.8} />
      </mesh>
      <mesh position={[0.4, 7.35, 10.25]} castShadow>
        <boxGeometry args={[30.2, 0.28, 0.35]} />
        <meshStandardMaterial color="#dfd5c0" roughness={0.8} />
      </mesh>

      {/* Reflective Mullioned Exterior Windows (Front Facade) */}
      {[-11.0, -6.5, 6.5, 11.5].map((wx) => (
        <group key={wx}>
          <MullionedWindow position={[wx, 1.9, 10.24]} size={[1.9, 2.2]} />
          <MullionedWindow position={[wx, 5.4, 10.24]} size={[1.9, 2.0]} />
        </group>
      ))}
      {/* Central Staircase Landing Window above Portico */}
      <MullionedWindow position={[0, 5.65, 10.24]} size={[1.8, 2.1]} />

      {/* Double English Oak Panelled Front Doors with Brass Handles */}
      <group ref={leftDoorRef} position={[-1.2, 0, 10.0]}>
        <mesh position={[0.6, 1.7, 0]} castShadow>
          <boxGeometry args={[1.18, 3.35, 0.12]} />
          <meshStandardMaterial map={oakTex} roughness={0.5} />
        </mesh>
        <mesh position={[1.05, 1.55, 0.08]}>
          <sphereGeometry args={[0.05, 10, 10]} />
          <meshStandardMaterial color="#C6A46A" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
      <group ref={rightDoorRef} position={[1.2, 0, 10.0]}>
        <mesh position={[-0.6, 1.7, 0]} castShadow>
          <boxGeometry args={[1.18, 3.35, 0.12]} />
          <meshStandardMaterial map={oakTex} roughness={0.5} />
        </mesh>
        <mesh position={[-1.05, 1.55, 0.08]}>
          <sphereGeometry args={[0.05, 10, 10]} />
          <meshStandardMaterial color="#C6A46A" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* Projecting East & West Gabled Manor Wings for Authentic Silhouette */}
      {[-11.2, 11.6].map((wx) => (
        <group key={wx} position={[wx, 0, 10.6]}>
          <mesh position={[0, 3.7, 0]} castShadow receiveShadow>
            <boxGeometry args={[6.2, 7.4, 1.6]} />
            <meshStandardMaterial map={limestoneTex} roughness={0.85} />
          </mesh>
          <mesh position={[0, 8.6, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[4.6, 2.5, 4]} />
            <meshStandardMaterial color="#434742" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Pitched Cotswold Slate Roof + Twin Stone Chimneys */}
      <mesh position={[0.4, 9.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[22.0, 3.8, 4]} />
        <meshStandardMaterial color="#434742" roughness={0.88} />
      </mesh>
      {[-11.5, 12.0].map((cx) => (
        <group key={cx} position={[cx, 9.8, 1.5]}>
          <mesh castShadow>
            <boxGeometry args={[1.2, 3.2, 1.2]} />
            <meshStandardMaterial map={limestoneTex} roughness={0.85} />
          </mesh>
          {[-0.28, 0.28].map((px) => (
            <mesh key={px} position={[px, 1.85, 0]} castShadow>
              <cylinderGeometry args={[0.14, 0.16, 0.6, 10]} />
              <meshStandardMaterial color="#8f634c" roughness={0.85} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Rear South Parterre Terrace, Stone Balustrade & Outdoor Dining */}
      <mesh position={[0, 0.02, -14.8]} receiveShadow>
        <boxGeometry args={[28, 0.08, 8.5]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.86} />
      </mesh>
      {/* Stone Terrace Balustrades */}
      {[-9.5, 9.5].map((bx) => (
        <mesh key={bx} position={[bx, 0.45, -18.8]} castShadow receiveShadow>
          <boxGeometry args={[8.5, 0.85, 0.28]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.84} />
        </mesh>
      ))}
      {/* Outdoor Firepit Lounge */}
      <group position={[8.5, 0, -14.8]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.85, 0.95, 0.45, 18]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.32, 10, 10]} />
          <meshStandardMaterial color="#e88a3c" emissive="#d96b1f" emissiveIntensity={1.4} />
        </mesh>
        <pointLight position={[0, 0.9, 0]} color="#ffb870" intensity={1.4} distance={7} />
      </group>
      {/* Outdoor Dining Table & Chairs */}
      <group position={[0, 0, -14.8]}>
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.1, 1.4]} />
          <meshStandardMaterial map={oakTex} roughness={0.65} />
        </mesh>
        {[-1.8, 1.8].map((lx) => (
          <mesh key={lx} position={[lx, 0.38, 0]} castShadow>
            <boxGeometry args={[0.16, 0.76, 1.0]} />
            <meshStandardMaterial color="#343832" roughness={0.7} />
          </mesh>
        ))}
        {[-1.5, -0.5, 0.5, 1.5].map((cx) => (
          <group key={cx}>
            <mesh position={[cx, 0.45, 1.05]} castShadow>
              <boxGeometry args={[0.48, 0.45, 0.48]} />
              <meshStandardMaterial color="#e7e3da" roughness={0.88} />
            </mesh>
            <mesh position={[cx, 0.45, -1.05]} castShadow>
              <boxGeometry args={[0.48, 0.45, 0.48]} />
              <meshStandardMaterial color="#e7e3da" roughness={0.88} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
