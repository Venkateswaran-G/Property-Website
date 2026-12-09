import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { MANOR_SPACES } from '@/data/ashbourneManorSpaces';
import { useManorStore } from '@/stores/useManorStore';
import {
  detectDoorwayPrompt,
  detectSpaceAt,
  resolvePlayerMovement,
} from '@/three/collision';

const WALK_SPEED = 3.6; // metres / second (natural human walking pace)

export function FirstPersonRig() {
  const { camera, gl } = useThree();

  const phase = useManorStore((s) => s.phase);
  const mode = useManorStore((s) => s.mode);
  const guidedPaused = useManorStore((s) => s.guidedPaused);
  const guidedIndex = useManorStore((s) => s.guidedIndex);
  const frontDoorOpen = useManorStore((s) => s.frontDoorOpen);
  const teleportTargetSpaceId = useManorStore((s) => s.teleportTargetSpaceId);

  const setPhase = useManorStore((s) => s.setPhase);
  const setGuidedIndex = useManorStore((s) => s.setGuidedIndex);
  const setMode = useManorStore((s) => s.setMode);
  const setCurrentSpace = useManorStore((s) => s.setCurrentSpace);
  const setDoorwayPrompt = useManorStore((s) => s.setDoorwayPrompt);
  const updatePlayerTransform = useManorStore((s) => s.updatePlayerTransform);
  const clearTeleportTarget = useManorStore((s) => s.clearTeleportTarget);

  const keysRef = useRef<Record<string, boolean>>({});
  const yawRef = useRef(0);
  const pitchRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const posRef = useRef<[number, number, number]>([0, 1.75, 22]);
  const walkBobRef = useRef(0);
  const guidedPauseTimerRef = useRef(0);
  const enteringProgressRef = useRef(0);
  const targetLookVec = useRef(new THREE.Vector3());
  const hudSyncTimerRef = useRef(0);
  const lastPromptRef = useRef<string | null>(null);
  const arrivalTimeRef = useRef(0);

  // Initialize camera at Exterior Approach
  useEffect(() => {
    camera.position.set(0, 1.75, 22);
    camera.lookAt(0, 3.2, 8);
    camera.rotation.order = 'YXZ';
    yawRef.current = camera.rotation.y;
    pitchRef.current = camera.rotation.x;
  }, [camera]);

  // Keyboard & Pointer/Touch Look Listeners
  useEffect(() => {
    const dom = gl.domElement;

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      yawRef.current -= dx * 0.0032;
      pitchRef.current = Math.max(
        -Math.PI * 0.38,
        Math.min(Math.PI * 0.38, pitchRef.current - dy * 0.0028)
      );
    };
    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [gl]);

  // Smooth room-to-room transition when a destination space is selected
  useEffect(() => {
    if (!teleportTargetSpaceId) return;
    const space = MANOR_SPACES.find((s) => s.id === teleportTargetSpaceId);
    if (space) {
      posRef.current = [...space.cameraPosition];
      camera.position.set(...space.cameraPosition);
      camera.lookAt(...space.lookAt);
      camera.rotation.order = 'YXZ';
      yawRef.current = camera.rotation.y;
      pitchRef.current = camera.rotation.x;
      setCurrentSpace(space.id);
    }
    clearTeleportTarget();
  }, [teleportTargetSpaceId, camera, clearTeleportTarget, setCurrentSpace]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);

    // 1. ARRIVAL PHASE: Slow cinematic approach toward the front portico
    if (phase === 'arrival') {
      arrivalTimeRef.current += dt;
      const t = arrivalTimeRef.current;
      const z = 23 - Math.sin(t * 0.15) * 1.6;
      camera.position.set(Math.sin(t * 0.12) * 0.6, 1.8, z);
      camera.lookAt(0, 3.1, 8);
      posRef.current = [camera.position.x, camera.position.y, camera.position.z];
      return;
    }

    // 2. ENTERING PHASE: Smooth walk from front portico through opening oak doors into Entrance Hall
    if (phase === 'entering') {
      enteringProgressRef.current += dt * 0.35;
      const p = Math.min(1, enteringProgressRef.current);
      const eased = p * p * (3 - 2 * p);
      const nextZ = THREE.MathUtils.lerp(13.5, 7.6, eased);
      const nextX = THREE.MathUtils.lerp(camera.position.x, 0, eased);
      const bob = Math.sin(p * Math.PI * 6) * 0.025;

      posRef.current = [nextX, 1.7 + bob, nextZ];
      camera.position.set(nextX, 1.7 + bob, nextZ);
      camera.lookAt(0, 1.75, 0);
      camera.rotation.order = 'YXZ';
      yawRef.current = camera.rotation.y;
      pitchRef.current = camera.rotation.x;

      if (p >= 1) {
        enteringProgressRef.current = 0;
        setPhase('exploring');
        setCurrentSpace('entrance-hall');
      }
      return;
    }

    // 3. GUIDED EXPERIENCE MODE
    if (mode === 'guided') {
      if (guidedPaused) return;

      const targetSpace = MANOR_SPACES[guidedIndex];
      if (!targetSpace) {
        setMode('self');
        return;
      }

      const targetPos = new THREE.Vector3(...targetSpace.cameraPosition);
      const dist = camera.position.distanceTo(targetPos);

      if (dist > 0.18) {
        // Walk smoothly toward the target space
        const step = Math.min(1, (WALK_SPEED * 0.85 * dt) / Math.max(dist, 0.01));
        camera.position.lerp(targetPos, step);

        targetLookVec.current.set(...targetSpace.lookAt);
        const targetQuat = new THREE.Quaternion().setFromRotationMatrix(
          new THREE.Matrix4().lookAt(camera.position, targetLookVec.current, camera.up)
        );
        camera.quaternion.slerp(targetQuat, Math.min(1, dt * 2.2));
        posRef.current = [camera.position.x, camera.position.y, camera.position.z];
        guidedPauseTimerRef.current = 0;
      } else {
        // Pause at space to appreciate it
        setCurrentSpace(targetSpace.id);
        guidedPauseTimerRef.current += dt;
        if (guidedPauseTimerRef.current >= 4.2) {
          guidedPauseTimerRef.current = 0;
          if (guidedIndex + 1 < MANOR_SPACES.length) {
            setGuidedIndex(guidedIndex + 1);
          } else {
            setMode('self');
          }
        }
      }

      hudSyncTimerRef.current += dt;
      if (hudSyncTimerRef.current >= 0.12) {
        hudSyncTimerRef.current = 0;
        updatePlayerTransform(posRef.current, camera.rotation.y);
      }
      return;
    }

    // 4. SELF EXPLORATION MODE (WASD / Arrows + Mobile Joystick + Collision)
    const keys = keysRef.current;
    const mobileMove = useManorStore.getState().mobileMoveInput;

    let forwardInput = 0;
    let strafeInput = 0;

    if (keys['KeyW'] || keys['ArrowUp']) forwardInput += 1;
    if (keys['KeyS'] || keys['ArrowDown']) forwardInput -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) strafeInput += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) strafeInput -= 1;

    forwardInput += mobileMove.y;
    strafeInput += mobileMove.x;

    // Apply rotation
    camera.rotation.order = 'YXZ';
    camera.rotation.y = yawRef.current;
    camera.rotation.x = pitchRef.current;

    if (Math.abs(forwardInput) > 0.01 || Math.abs(strafeInput) > 0.01) {
      const forwardDir = new THREE.Vector3(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current));
      const rightDir = new THREE.Vector3(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current));

      const moveVec = new THREE.Vector3()
        .addScaledVector(forwardDir, forwardInput)
        .addScaledVector(rightDir, strafeInput)
        .normalize()
        .multiplyScalar(WALK_SPEED * dt);

      const resolved = resolvePlayerMovement(
        posRef.current,
        posRef.current[0] + moveVec.x,
        posRef.current[2] + moveVec.z,
        frontDoorOpen
      );

      posRef.current = resolved;
      walkBobRef.current += dt * 9.5;
      const bobOffset = Math.sin(walkBobRef.current) * 0.028;
      camera.position.set(resolved[0], resolved[1] + bobOffset, resolved[2]);
    } else {
      camera.position.set(posRef.current[0], posRef.current[1], posRef.current[2]);
    }

    // Throttle HUD/Minimap updates to ~10Hz and only update doorway prompt on change
    hudSyncTimerRef.current += dt;
    if (hudSyncTimerRef.current >= 0.1) {
      hudSyncTimerRef.current = 0;
      const [px, py, pz] = posRef.current;
      const detectedSpace = detectSpaceAt(px, py, pz);
      if (detectedSpace) {
        setCurrentSpace(detectedSpace);
      }
      const prompt = detectDoorwayPrompt(px, py, pz);
      if (prompt !== lastPromptRef.current) {
        lastPromptRef.current = prompt;
        setDoorwayPrompt(prompt);
      }
      updatePlayerTransform(posRef.current, yawRef.current);
    }
  });

  return null;
}
