import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createCotswoldLimestoneTexture,
  createFlagstoneTexture,
  createLimewashPlasterTexture,
  createMarbleTexture,
  createOakWoodTexture,
  createWovenRugTexture,
} from '@/three/materials';

function WallWithDoorway({
  position,
  totalLength,
  height,
  doorWidth,
  doorHeight = 2.7,
  axis = 'x',
  texture,
}: {
  position: [number, number, number];
  totalLength: number;
  height: number;
  doorWidth: number;
  doorHeight?: number;
  axis?: 'x' | 'z';
  texture: THREE.CanvasTexture;
}) {
  const sideLength = (totalLength - doorWidth) / 2;
  const rotY = axis === 'z' ? Math.PI / 2 : 0;

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <mesh position={[-(doorWidth / 2 + sideLength / 2), height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[sideLength, height, 0.28]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
      <mesh position={[doorWidth / 2 + sideLength / 2, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[sideLength, height, 0.28]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
      <mesh
        position={[0, doorHeight + (height - doorHeight) / 2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[doorWidth, height - doorHeight, 0.28]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
      {/* Carved Oak Door Frame */}
      <mesh position={[-doorWidth / 2, doorHeight / 2, 0]}>
        <boxGeometry args={[0.1, doorHeight, 0.34]} />
        <meshStandardMaterial color="#59412b" roughness={0.55} />
      </mesh>
      <mesh position={[doorWidth / 2, doorHeight / 2, 0]}>
        <boxGeometry args={[0.1, doorHeight, 0.34]} />
        <meshStandardMaterial color="#59412b" roughness={0.55} />
      </mesh>
      <mesh position={[0, doorHeight, 0]}>
        <boxGeometry args={[doorWidth + 0.14, 0.12, 0.36]} />
        <meshStandardMaterial color="#59412b" roughness={0.55} />
      </mesh>
    </group>
  );
}

function FramedVillaArtwork({
  imageUrl,
  position,
  rotation = [0, 0, 0],
  size = [2.2, 1.5],
}: {
  imageUrl: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
}) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      encodeURI(imageUrl),
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.needsUpdate = true;
        setTexture(loaded);
      },
      undefined,
      () => {
        // Keep warm stone backing on load error
      }
    );
    return () => {
      active = false;
    };
  }, [imageUrl]);

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[size[0] + 0.14, size[1] + 0.14, 0.06]} />
        <meshStandardMaterial color="#3c2f21" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={size} />
        {texture ? (
          <meshStandardMaterial map={texture} roughness={0.45} />
        ) : (
          <meshStandardMaterial color="#e7e3da" roughness={0.8} />
        )}
      </mesh>
    </group>
  );
}

function BrassChandelier({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Suspension Rod */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.4, 8]} />
        <meshStandardMaterial color="#C6A46A" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Brass Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.03, 10, 28]} />
        <meshStandardMaterial color="#C6A46A" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* 6 Warm Candle Bulbs */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.68, 0.12, Math.sin(angle) * 0.68]}
          >
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial
              color="#fff5df"
              emissive="#ffdca0"
              emissiveIntensity={1.6}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function LuxurySofa({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Base Plinth */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.22, 0.98]} />
        <meshStandardMaterial color="#59412b" roughness={0.6} />
      </mesh>
      {/* Seat Cushions */}
      <mesh position={[0, 0.36, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[2.38, 0.28, 0.9]} />
        <meshStandardMaterial color="#ebe6dc" roughness={0.92} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.68, -0.34]} castShadow>
        <boxGeometry args={[2.46, 0.48, 0.24]} />
        <meshStandardMaterial color="#e7e1d5" roughness={0.92} />
      </mesh>
      {/* Armrests */}
      {[-1.16, 1.16].map((ax) => (
        <mesh key={ax} position={[ax, 0.56, 0]} castShadow>
          <boxGeometry args={[0.2, 0.42, 0.96]} />
          <meshStandardMaterial color="#e7e1d5" roughness={0.92} />
        </mesh>
      ))}
      {/* Accent Pillows */}
      <mesh position={[-0.8, 0.58, -0.14]} rotation={[0.2, 0.2, 0.15]} castShadow>
        <boxGeometry args={[0.38, 0.34, 0.12]} />
        <meshStandardMaterial color="#C6A46A" roughness={0.85} />
      </mesh>
      <mesh position={[0.8, 0.58, -0.14]} rotation={[0.2, -0.2, -0.15]} castShadow>
        <boxGeometry args={[0.38, 0.34, 0.12]} />
        <meshStandardMaterial color="#858B78" roughness={0.85} />
      </mesh>
    </group>
  );
}

function PottedPlant({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Limestone / Terracotta Planter */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.18, 0.48, 14]} />
        <meshStandardMaterial color="#b59d84" roughness={0.88} />
      </mesh>
      {/* Organic Foliage */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <dodecahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color="#4e6142" roughness={0.86} />
      </mesh>
      <mesh position={[0.14, 0.9, 0.08]} castShadow>
        <dodecahedronGeometry args={[0.22, 1]} />
        <meshStandardMaterial color="#5d724e" roughness={0.86} />
      </mesh>
      <mesh position={[-0.12, 0.85, -0.06]} castShadow>
        <dodecahedronGeometry args={[0.2, 1]} />
        <meshStandardMaterial color="#445639" roughness={0.86} />
      </mesh>
    </group>
  );
}

function WarmTableLamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.14, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.11, 0.28, 12]} />
        <meshStandardMaterial color="#8f785a" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.14, 0.22, 0.24, 16]} />
        <meshStandardMaterial
          color="#f7f2e6"
          emissive="#ffdca8"
          emissiveIntensity={0.65}
          roughness={0.9}
        />
      </mesh>
      <pointLight position={[0, 0.36, 0]} color="#ffe0b2" intensity={0.75} distance={4.5} />
    </group>
  );
}

export function InteriorArchitecture() {
  const waterRef = useRef<THREE.Mesh>(null);
  const fireLightRef = useRef<THREE.PointLight>(null);

  const limestoneTex = useMemo(() => createCotswoldLimestoneTexture(4, 2), []);
  const plasterTex = useMemo(() => createLimewashPlasterTexture(4, 2), []);
  const flagstoneTex = useMemo(() => createFlagstoneTexture(6, 6), []);
  const oakTex = useMemo(() => createOakWoodTexture(4, 4), []);
  const marbleTex = useMemo(() => createMarbleTexture(3, 3), []);
  const rugTex = useMemo(() => createWovenRugTexture(4, 4), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (waterRef.current) {
      waterRef.current.position.y = 0.02 + Math.sin(t * 1.4) * 0.008;
    }
    if (fireLightRef.current) {
      fireLightRef.current.intensity = 2.4 + Math.sin(t * 6.5) * 0.25;
    }
  });

  return (
    <group>
      {/* ================= GROUND FLOOR SLAB & FIRST FLOOR SLAB ================= */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[30, 22]} />
        <meshStandardMaterial map={flagstoneTex} roughness={0.78} />
      </mesh>

      {/* First Floor Slab with Stairwell Opening at X[-2.2, 2.2], Z[-3.2, 2.6] */}
      <mesh position={[-9.2, 3.72, 2.0]} receiveShadow castShadow>
        <boxGeometry args={[10.4, 0.2, 16.4]} />
        <meshStandardMaterial map={oakTex} roughness={0.65} />
      </mesh>
      <mesh position={[9.5, 3.72, 2.0]} receiveShadow castShadow>
        <boxGeometry args={[11.0, 0.2, 16.4]} />
        <meshStandardMaterial map={oakTex} roughness={0.65} />
      </mesh>
      <mesh position={[0, 3.72, 6.4]} receiveShadow>
        <boxGeometry args={[8.0, 0.2, 7.2]} />
        <meshStandardMaterial map={oakTex} roughness={0.65} />
      </mesh>
      <mesh position={[0, 3.72, -4.6]} receiveShadow>
        <boxGeometry args={[8.0, 0.2, 3.2]} />
        <meshStandardMaterial map={oakTex} roughness={0.65} />
      </mesh>

      {/* Exterior Side & Rear Walls */}
      <mesh position={[-14.0, 3.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.4, 7.4, 21.5]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.85} />
      </mesh>
      <mesh position={[15.2, 3.7, -0.5]} castShadow receiveShadow>
        <boxGeometry args={[0.4, 7.4, 21.5]} />
        <meshStandardMaterial map={limestoneTex} roughness={0.85} />
      </mesh>
      <WallWithDoorway
        position={[0, 0, -10.8]}
        totalLength={29.5}
        height={7.4}
        doorWidth={2.8}
        doorHeight={3.0}
        texture={limestoneTex}
      />

      {/* ================= GROUND FLOOR INTERIOR WALLS (WARM LIMEWASH PLASTER) ================= */}
      <WallWithDoorway
        position={[-4.0, 0, 5.2]}
        totalLength={9.6}
        height={3.65}
        doorWidth={2.2}
        axis="z"
        texture={plasterTex}
      />
      <WallWithDoorway
        position={[4.0, 0, 5.2]}
        totalLength={9.6}
        height={3.65}
        doorWidth={2.2}
        axis="z"
        texture={plasterTex}
      />
      <WallWithDoorway
        position={[-9.0, 0, 0.2]}
        totalLength={10.0}
        height={3.65}
        doorWidth={2.0}
        texture={plasterTex}
      />
      <WallWithDoorway
        position={[9.5, 0, 0.2]}
        totalLength={11.0}
        height={3.65}
        doorWidth={2.4}
        texture={plasterTex}
      />

      {/* ================= ENTRANCE HALL LUXURY DETAILS ================= */}
      <BrassChandelier position={[0, 5.8, 5.5]} />
      <pointLight position={[0, 6.2, 5.5]} color="#ffe9c7" intensity={2.6} distance={18} />
      {/* Woven Jute & Wool Area Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 5.6]} receiveShadow>
        <planeGeometry args={[4.2, 5.0]} />
        <meshStandardMaterial map={rugTex} roughness={0.95} />
      </mesh>
      <PottedPlant position={[-3.2, 0, 9.0]} scale={1.15} />
      <PottedPlant position={[3.2, 0, 9.0]} scale={1.15} />
      {/* Hall Console Table & Warm Lamp */}
      <group position={[-3.35, 0, 7.6]}>
        <mesh position={[0, 0.82, 0]} castShadow>
          <boxGeometry args={[0.55, 0.08, 1.8]} />
          <meshStandardMaterial map={oakTex} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.4, 0.7]} castShadow>
          <boxGeometry args={[0.4, 0.8, 0.08]} />
          <meshStandardMaterial map={oakTex} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.4, -0.7]} castShadow>
          <boxGeometry args={[0.4, 0.8, 0.08]} />
          <meshStandardMaterial map={oakTex} roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.05, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 0.38, 14]} />
          <meshStandardMaterial color="#f7f5ef" roughness={0.4} />
        </mesh>
        <WarmTableLamp position={[0, 0.86, 0.55]} />
      </group>

      {/* ================= MAIN OAK STAIRCASE & TURNED BALUSTERS ================= */}
      <group>
        {Array.from({ length: 16 }, (_, i) => {
          const z = 2.1 - i * 0.3;
          const y = 0.12 + i * 0.238;
          return (
            <group key={i}>
              <mesh position={[0, y, z]} castShadow receiveShadow>
                <boxGeometry args={[2.6, 0.14, 0.34]} />
                <meshStandardMaterial map={oakTex} roughness={0.55} />
              </mesh>
              {i % 2 === 0 && (
                <>
                  <mesh position={[-1.25, y + 0.5, z]} castShadow>
                    <cylinderGeometry args={[0.025, 0.03, 0.9, 6]} />
                    <meshStandardMaterial map={oakTex} roughness={0.5} />
                  </mesh>
                  <mesh position={[1.25, y + 0.5, z]} castShadow>
                    <cylinderGeometry args={[0.025, 0.03, 0.9, 6]} />
                    <meshStandardMaterial map={oakTex} roughness={0.5} />
                  </mesh>
                </>
              )}
            </group>
          );
        })}
        {[-1.28, 1.28].map((rx) => (
          <mesh key={rx} position={[rx, 2.55, -0.2]} rotation={[0.66, 0, 0]} castShadow>
            <boxGeometry args={[0.1, 0.12, 6.2]} />
            <meshStandardMaterial map={oakTex} roughness={0.45} />
          </mesh>
        ))}
      </group>

      {/* ================= GREAT DRAWING ROOM FURNITURE ================= */}
      <group position={[-9.0, 0, 5.2]}>
        {/* Exposed 17th-Century Oak Ceiling Beams */}
        {[-2.8, 0, 2.8].map((bz) => (
          <mesh key={bz} position={[0, 3.55, bz]} castShadow>
            <boxGeometry args={[9.4, 0.22, 0.24]} />
            <meshStandardMaterial map={oakTex} roughness={0.72} />
          </mesh>
        ))}
        {/* Woven Wool Rug */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.0, 0.02, 0]} receiveShadow>
          <planeGeometry args={[5.2, 6.0]} />
          <meshStandardMaterial map={rugTex} roughness={0.96} />
        </mesh>
        <PottedPlant position={[-3.8, 0, 3.6]} scale={1.1} />
        <WarmTableLamp position={[-2.7, 0.45, -1.9]} />
        {/* Limestone Fireplace + Mantel + Mirror */}
        <mesh position={[-4.5, 1.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 2.2, 2.6]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.8} />
        </mesh>
        <mesh position={[-4.35, 2.2, 0]} castShadow>
          <boxGeometry args={[0.9, 0.14, 2.8]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.75} />
        </mesh>
        <mesh position={[-4.2, 0.45, 0]}>
          <boxGeometry args={[0.3, 0.6, 1.2]} />
          <meshStandardMaterial color="#e68a3e" emissive="#d96b1f" emissiveIntensity={1.6} />
        </mesh>
        <pointLight ref={fireLightRef} position={[-3.5, 1.0, 0]} color="#ffb870" distance={10} />

        {/* Twin Plush Sofas */}
        <LuxurySofa position={[-1.2, 0, -1.9]} rotationY={0} />
        <LuxurySofa position={[-1.2, 0, 1.9]} rotationY={Math.PI} />

        {/* Marble & Brass Coffee Table */}
        <group position={[-1.2, 0, 0]}>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.6, 0.08, 0.95]} />
            <meshStandardMaterial map={marbleTex} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[1.4, 0.38, 0.75]} />
            <meshStandardMaterial color="#C6A46A" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      </group>

      {/* ================= ORANGERY & CHEF KITCHEN ================= */}
      <group position={[9.5, 0, 5.2]}>
        {/* 14-Seat Oak Dining Table & Upholstered Chairs */}
        <mesh position={[0, 0.78, 1.4]} castShadow receiveShadow>
          <boxGeometry args={[4.8, 0.1, 1.45]} />
          <meshStandardMaterial map={oakTex} roughness={0.5} />
        </mesh>
        {[-1.8, -0.9, 0, 0.9, 1.8].map((cx) => (
          <group key={cx}>
            <mesh position={[cx, 0.45, 2.35]} castShadow>
              <boxGeometry args={[0.48, 0.5, 0.48]} />
              <meshStandardMaterial color="#e7e3da" roughness={0.88} />
            </mesh>
            <mesh position={[cx, 0.45, 0.45]} castShadow>
              <boxGeometry args={[0.48, 0.5, 0.48]} />
              <meshStandardMaterial color="#e7e3da" roughness={0.88} />
            </mesh>
          </group>
        ))}

        {/* Bespoke Marble Waterfall Kitchen Island & Barstools */}
        <mesh position={[0.4, 0.48, -2.3]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.96, 1.25]} />
          <meshStandardMaterial map={marbleTex} roughness={0.25} />
        </mesh>
        {[-1.2, -0.4, 0.4, 1.2].map((bx) => (
          <mesh key={bx} position={[bx, 0.65, -1.35]} castShadow>
            <cylinderGeometry args={[0.2, 0.16, 0.68, 12]} />
            <meshStandardMaterial color="#343832" roughness={0.7} />
          </mesh>
        ))}

        {/* Botanical Dining Centerpiece */}
        <mesh position={[0, 0.95, 1.4]} castShadow>
          <cylinderGeometry args={[0.16, 0.12, 0.24, 12]} />
          <meshStandardMaterial color="#f7f5ef" roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.15, 1.4]} castShadow>
          <dodecahedronGeometry args={[0.26, 1]} />
          <meshStandardMaterial color="#586b49" roughness={0.85} />
        </mesh>
        <PottedPlant position={[4.4, 0, 4.0]} scale={1.15} />
        <BrassChandelier position={[0, 3.1, 1.4]} />
        <pointLight position={[0, 3.1, 0]} color="#fff5e4" intensity={1.9} distance={15} />
      </group>

      {/* ================= GROUND-FLOOR GUEST SUITE ================= */}
      <group position={[-9.0, 0, -5.0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.2, 0.02, 0]} receiveShadow>
          <planeGeometry args={[4.2, 4.2]} />
          <meshStandardMaterial color="#dcd5c7" roughness={0.95} />
        </mesh>
        <mesh position={[-1.5, 0.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.55, 2.0]} />
          <meshStandardMaterial color="#f7f5ef" roughness={0.9} />
        </mesh>
        <mesh position={[-2.5, 0.9, 0]} castShadow>
          <boxGeometry args={[0.18, 1.4, 2.1]} />
          <meshStandardMaterial map={oakTex} roughness={0.6} />
        </mesh>
        <pointLight position={[0, 3.0, 0]} color="#fff3df" intensity={1.5} distance={11} />
      </group>

      {/* ================= HEATED INDOOR POOL & CEDAR SAUNA PAVILION ================= */}
      <group position={[9.8, 0, -5.5]}>
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[5.6, 0.12, 8.4]} />
          <meshStandardMaterial map={limestoneTex} roughness={0.7} />
        </mesh>
        <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
          <planeGeometry args={[4.6, 7.4]} />
          <meshPhysicalMaterial
            color="#3d7a80"
            roughness={0.06}
            metalness={0.12}
            transmission={0.55}
            transparent
            opacity={0.88}
          />
        </mesh>
        {/* Poolside Teak Loungers */}
        {[-2.2, 0, 2.2].map((lz) => (
          <mesh key={lz} position={[-3.8, 0.24, lz]} castShadow receiveShadow>
            <boxGeometry args={[1.8, 0.18, 0.72]} />
            <meshStandardMaterial color="#e7e3da" roughness={0.85} />
          </mesh>
        ))}
        {/* Cedar Wood-Fired Sauna Cabin */}
        <group position={[3.8, 0, -2.5]}>
          <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.2, 2.5, 2.6]} />
            <meshStandardMaterial color="#8c5832" roughness={0.75} />
          </mesh>
          <pointLight position={[0, 1.8, 0]} color="#ffb36b" intensity={1.3} distance={6} />
        </group>
        <pointLight position={[0, 3.1, 0]} color="#d8f2f5" intensity={2.1} distance={14} />
      </group>

      {/* ================= FIRST FLOOR INTERIOR WALLS (WARM LIMEWASH PLASTER) ================= */}
      <WallWithDoorway
        position={[-4.0, 3.8, 4.5]}
        totalLength={9.8}
        height={3.5}
        doorWidth={2.0}
        axis="z"
        texture={plasterTex}
      />
      <WallWithDoorway
        position={[4.0, 3.8, 3.5]}
        totalLength={11.8}
        height={3.5}
        doorWidth={2.0}
        axis="z"
        texture={plasterTex}
      />
      <WallWithDoorway
        position={[-9.0, 3.8, 0.5]}
        totalLength={10.0}
        height={3.5}
        doorWidth={1.8}
        texture={plasterTex}
      />

      {/* Principal Valley Suite Four-Poster Bed & Rug */}
      <group position={[-10.2, 3.8, 4.8]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, 0.02, 0]} receiveShadow>
          <planeGeometry args={[4.8, 4.8]} />
          <meshStandardMaterial color="#dcd5c7" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.58, 2.2]} />
          <meshStandardMaterial color="#f7f5ef" roughness={0.88} />
        </mesh>
        {(
          [
            [-1.1, -1.05],
            [1.1, -1.05],
            [-1.1, 1.05],
            [1.1, 1.05],
          ] as Array<[number, number]>
        ).map(([px, pz], i) => (
          <mesh key={i} position={[px, 1.25, pz]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 2.5, 8]} />
            <meshStandardMaterial map={oakTex} roughness={0.5} />
          </mesh>
        ))}
        <pointLight position={[1.5, 2.9, 0]} color="#fff3df" intensity={1.6} distance={12} />
        <WarmTableLamp position={[-0.6, 0.52, -1.55]} />
        <WarmTableLamp position={[-0.6, 0.52, 1.55]} />
        {/* Upholstered Bed Foot Bench */}
        <mesh position={[1.55, 0.26, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.44, 1.75]} />
          <meshStandardMaterial color="#e7e1d5" roughness={0.92} />
        </mesh>
        <PottedPlant position={[3.2, 0, 3.4]} scale={1.05} />
      </group>

      {/* Principal Copper Bath Ensuite & Marble Vanity */}
      <group position={[-10.5, 3.8, -3.2]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.72, 0.58, 0.72, 24]} />
          <meshStandardMaterial color="#b86d43" metalness={0.84} roughness={0.26} />
        </mesh>
        {/* Twin Marble Vanity */}
        <mesh position={[3.2, 0.48, -1.8]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 0.9, 0.68]} />
          <meshStandardMaterial map={marbleTex} roughness={0.25} />
        </mesh>
        <pointLight position={[1.2, 2.8, 0]} color="#fff5e8" intensity={1.6} distance={10} />
      </group>

      {/* South Garden Suites (East Wing First Floor) */}
      <group position={[9.5, 3.8, 3.5]}>
        <mesh position={[1.5, 0.38, 2.5]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.52, 2.0]} />
          <meshStandardMaterial color="#f7f5ef" roughness={0.9} />
        </mesh>
        <mesh position={[1.5, 0.38, -2.5]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.52, 2.0]} />
          <meshStandardMaterial color="#f7f5ef" roughness={0.9} />
        </mesh>
        <pointLight position={[0, 2.9, 0]} color="#fff3df" intensity={1.6} distance={13} />
      </group>

      {/* Upper Gallery Overlook Balustrade */}
      <group position={[0, 3.82, 2.75]}>
        <mesh position={[0, 0.95, 0]} castShadow>
          <boxGeometry args={[4.6, 0.1, 0.14]} />
          <meshStandardMaterial map={oakTex} roughness={0.5} />
        </mesh>
        {[-2.0, -1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.5, 2.0].map((bx) => (
          <mesh key={bx} position={[bx, 0.48, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.03, 0.92, 6]} />
            <meshStandardMaterial map={oakTex} roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* Framed Real Ashbourne Manor Villa Photographs */}
      <FramedVillaArtwork
        imageUrl="/ashbourne-manor/arrival.jpg"
        position={[-3.82, 2.0, 7.6]}
        rotation={[0, Math.PI / 2, 0]}
        size={[2.1, 1.4]}
      />
      <FramedVillaArtwork
        imageUrl="/ashbourne-manor/entrance.jpg"
        position={[3.82, 2.0, 7.6]}
        rotation={[0, -Math.PI / 2, 0]}
        size={[2.1, 1.4]}
      />
      <FramedVillaArtwork
        imageUrl="/ashbourne-manor/living-spaces.jpg"
        position={[-13.45, 2.75, 5.2]}
        rotation={[0, Math.PI / 2, 0]}
        size={[2.2, 1.3]}
      />
      <FramedVillaArtwork
        imageUrl="/ashbourne-manor/outdoor-spaces.jpg"
        position={[14.95, 2.1, 5.2]}
        rotation={[0, -Math.PI / 2, 0]}
        size={[2.6, 1.6]}
      />
      <FramedVillaArtwork
        imageUrl="/ashbourne-manor/upper-floor.jpg"
        position={[-13.75, 5.7, 4.8]}
        rotation={[0, Math.PI / 2, 0]}
        size={[2.4, 1.5]}
      />
    </group>
  );
}
