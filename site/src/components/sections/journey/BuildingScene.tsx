'use client';

import {OrthographicCamera, ContactShadows} from '@react-three/drei';
import {Canvas} from '@react-three/fiber';
import gsap from 'gsap';
import {useEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {createBrickTexture, createConcreteTexture, createPaverTexture, createTileTexture} from './textures';

const NAVY = '#01295B';
const AMBER = '#F9AB10';

// Explode offset (units above final resting height) applied to each layer
// while it has not yet been reached by the active stage — later layers
// float higher, echoing the reference's increasing separation toward the
// top of the stack.
const EXPLODE_STEP = 0.75;
const BASE_EXPLODE = 1.1;

function Layer({
  index,
  activeStage,
  reducedMotion,
  children,
  materials,
}: {
  index: number;
  activeStage: number;
  reducedMotion: boolean;
  children: React.ReactNode;
  materials: THREE.MeshStandardMaterial[];
}) {
  const group = useRef<THREE.Group>(null!);
  const tweenTarget = useRef({y: 0, opacity: 0, emissive: 0});

  useEffect(() => {
    const isBuilt = activeStage >= index;
    const isActive = activeStage === index;
    const explodeY = BASE_EXPLODE + (5 - index) * EXPLODE_STEP;

    gsap.to(tweenTarget.current, {
      y: isBuilt ? 0 : explodeY,
      opacity: isBuilt ? 1 : 0.1,
      emissive: isActive ? 1 : 0,
      duration: reducedMotion ? 0 : 0.9,
      ease: 'power2.inOut',
      onUpdate: () => {
        group.current.position.y = tweenTarget.current.y;
        materials.forEach((m) => {
          m.opacity = tweenTarget.current.opacity;
          m.emissive.set(AMBER);
          m.emissiveIntensity = tweenTarget.current.emissive * 0.35;
        });
      },
    });
  }, [activeStage, index, materials, reducedMotion]);

  return <group ref={group}>{children}</group>;
}

function Building({activeStage, reducedMotion}: {activeStage: number; reducedMotion: boolean}) {
  const concrete = useMemo(() => createConcreteTexture('#C9C2B4', 2), []);
  const concreteDark = useMemo(() => createConcreteTexture('#A49C8B', 3), []);
  const brick = useMemo(() => createBrickTexture('#9C4A34', '#D8D2C2', 3), []);
  const paver = useMemo(() => createPaverTexture('#B7AE9C', '#8A8070', 8), []);
  const tile = useMemo(() => createTileTexture('#EFE7D6', '#C9BFA8', 3), []);

  const matFoundation = useMemo(
    () => new THREE.MeshStandardMaterial({map: concrete, roughness: 0.95, transparent: true}),
    [concrete],
  );
  const matSteel = useMemo(
    () => new THREE.MeshStandardMaterial({color: NAVY, roughness: 0.35, metalness: 0.6, transparent: true}),
    [],
  );
  const matSlab = useMemo(
    () => new THREE.MeshStandardMaterial({map: concreteDark, roughness: 0.85, transparent: true}),
    [concreteDark],
  );
  const matBrick = useMemo(
    () => new THREE.MeshStandardMaterial({map: brick, roughness: 0.9, transparent: true}),
    [brick],
  );
  const matTile = useMemo(
    () => new THREE.MeshStandardMaterial({map: tile, roughness: 0.5, transparent: true}),
    [tile],
  );
  const matRoofAndPavers = useMemo(() => {
    const roof = new THREE.MeshStandardMaterial({map: concrete, roughness: 0.8, transparent: true});
    return roof;
  }, [concrete]);
  const matPavers = useMemo(
    () => new THREE.MeshStandardMaterial({map: paver, roughness: 0.95, transparent: true}),
    [paver],
  );

  const colZ = [-1.2, 1.2];
  const columnPositions: [number, number][] = [];
  for (const z of colZ) {
    columnPositions.push([-1.9, z], [1.9, z], [0, z]);
  }

  return (
    <group position={[0, 0.3, 0]}>
      {/* 01 — Foundation */}
      <Layer index={0} activeStage={activeStage} reducedMotion={reducedMotion} materials={[matFoundation]}>
        <mesh position={[0, -0.4, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.6, 0.3, 3.2]} />
          <primitive object={matFoundation} attach="material" />
        </mesh>
        {columnPositions.map(([x, z], i) => (
          <mesh key={i} position={[x, -0.65, z]} castShadow>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <primitive object={matFoundation} attach="material" />
          </mesh>
        ))}
      </Layer>

      {/* 02 — Structural Framework */}
      <Layer index={1} activeStage={activeStage} reducedMotion={reducedMotion} materials={[matSteel]}>
        {columnPositions.map(([x, z], i) => (
          <mesh key={i} position={[x, 1.0, z]} castShadow>
            <boxGeometry args={[0.12, 2.0, 0.12]} />
            <primitive object={matSteel} attach="material" />
          </mesh>
        ))}
        {[1.0, 2.0].map((y) => (
          <group key={y}>
            <mesh position={[0, y, -1.2]} castShadow>
              <boxGeometry args={[3.9, 0.12, 0.12]} />
              <primitive object={matSteel} attach="material" />
            </mesh>
            <mesh position={[0, y, 1.2]} castShadow>
              <boxGeometry args={[3.9, 0.12, 0.12]} />
              <primitive object={matSteel} attach="material" />
            </mesh>
            <mesh position={[-1.9, y, 0]} castShadow>
              <boxGeometry args={[0.12, 0.12, 2.52]} />
              <primitive object={matSteel} attach="material" />
            </mesh>
            <mesh position={[1.9, y, 0]} castShadow>
              <boxGeometry args={[0.12, 0.12, 2.52]} />
              <primitive object={matSteel} attach="material" />
            </mesh>
          </group>
        ))}
      </Layer>

      {/* 03 — Floor Slabs */}
      <Layer index={2} activeStage={activeStage} reducedMotion={reducedMotion} materials={[matSlab]}>
        {[0.02, 1.02].map((y) => (
          <mesh key={y} position={[0, y, 0]} receiveShadow castShadow>
            <boxGeometry args={[4.2, 0.1, 2.8]} />
            <primitive object={matSlab} attach="material" />
          </mesh>
        ))}
      </Layer>

      {/* 04 — Walls & Building Envelope */}
      <Layer index={3} activeStage={activeStage} reducedMotion={reducedMotion} materials={[matBrick]}>
        <mesh position={[0, 1.0, -1.25]} castShadow receiveShadow>
          <boxGeometry args={[3.85, 2.0, 0.1]} />
          <primitive object={matBrick} attach="material" />
        </mesh>
        <mesh position={[0, 1.0, 1.25]} castShadow receiveShadow>
          <boxGeometry args={[3.85, 2.0, 0.1]} />
          <primitive object={matBrick} attach="material" />
        </mesh>
        <mesh position={[-1.95, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 2.0, 2.3]} />
          <primitive object={matBrick} attach="material" />
        </mesh>
        <mesh position={[1.95, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 2.0, 2.3]} />
          <primitive object={matBrick} attach="material" />
        </mesh>
      </Layer>

      {/* 05 — Interior Surfaces */}
      <Layer index={4} activeStage={activeStage} reducedMotion={reducedMotion} materials={[matTile]}>
        {[0.09, 1.09].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[4.0, 0.02, 2.6]} />
            <primitive object={matTile} attach="material" />
          </mesh>
        ))}
      </Layer>

      {/* 06 — Final Finishing: roof deck + driveway/parking pavers */}
      <Layer index={5} activeStage={activeStage} reducedMotion={reducedMotion} materials={[matRoofAndPavers, matPavers]}>
        <mesh position={[0, 2.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.15, 3.0]} />
          <primitive object={matRoofAndPavers} attach="material" />
        </mesh>
        <mesh position={[0, -0.42, 2.6]} receiveShadow>
          <boxGeometry args={[7, 0.05, 2.6]} />
          <primitive object={matPavers} attach="material" />
        </mesh>
      </Layer>
    </group>
  );
}

function IsoCamera() {
  // Drei's OrthographicCamera doesn't auto-aim at the origin — without an
  // explicit lookAt the camera keeps its default orientation and the
  // building sits outside the frustum, rendering as an empty plane.
  const camRef = useRef<THREE.OrthographicCamera>(null!);
  useEffect(() => {
    camRef.current.lookAt(0, 1.2, 0);
    camRef.current.updateProjectionMatrix();
  }, []);
  return <OrthographicCamera ref={camRef} makeDefault position={[7, 6, 7]} zoom={78} near={0.1} far={50} />;
}

export function BuildingScene({
  activeStage,
  reducedMotion = false,
}: {
  activeStage: number;
  reducedMotion?: boolean;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      gl={{antialias: true}}
      className="!touch-pan-y"
    >
      <IsoCamera />
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 4]} intensity={1.4} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-6, 4, -4]} intensity={0.4} />
      <Building activeStage={activeStage} reducedMotion={reducedMotion} />
      <ContactShadows position={[0, -0.88, 0]} opacity={0.45} scale={10} blur={2} far={2} resolution={512} color="#01295B" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color="#F6F3EC" roughness={1} />
      </mesh>
      <fog attach="fog" args={['#F6F3EC', 16, 24]} />
    </Canvas>
  );
}
