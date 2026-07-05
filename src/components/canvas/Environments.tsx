"use client";
import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  HTMLMonolith,
  CSSPrism,
  JSOrb,
  ReactRings,
  PythonSculpture,
  DatabaseCube,
} from "./SkillObjects";

// Reusable Component: Procedural Organic Terrain
interface OrganicTerrainProps {
  color: string;
  position: [number, number, number];
  args?: [number, number, number, number];
  noiseScale?: number;
  noiseAmp?: number;
  secNoiseScale?: number;
  secNoiseAmp?: number;
  rotation?: [number, number, number];
}

function OrganicTerrain({
  color,
  position,
  args = [40, 40, 40, 40], // high density segments for smoothness
  noiseScale = 0.12,
  noiseAmp = 2.8,
  secNoiseScale = 0.04,
  secNoiseAmp = 1.2,
  rotation = [-Math.PI / 2, 0, 0],
}: OrganicTerrainProps) {
  const geomRef = useRef<THREE.PlaneGeometry>(null);

  useEffect(() => {
    if (!geomRef.current) return;
    const posAttr = geomRef.current.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      // Layered mathematical noise for smooth, rolling hills
      const z = Math.sin(x * noiseScale) * Math.cos(y * noiseScale) * noiseAmp +
                Math.sin(x * secNoiseScale) * Math.cos(y * secNoiseScale) * secNoiseAmp +
                Math.sin((x + y) * 0.02) * 2.0;
      posAttr.setZ(i, z);
    }
    geomRef.current.computeVertexNormals();
  }, [noiseScale, noiseAmp, secNoiseScale, secNoiseAmp]);

  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <planeGeometry ref={geomRef} args={args} />
      <meshStandardMaterial color={color} roughness={0.92} metalness={0.05} flatShading={false} />
    </mesh>
  );
}

// Helper: Organic cloud puff (overlapping soft spheres)
function FluffyCloud({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh castShadow>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#fff0db" transparent opacity={0.2} roughness={0.9} />
      </mesh>
      <mesh position={[0.8, -0.2, 0.2]} castShadow>
        <sphereGeometry args={[0.7, 12, 12]} />
        <meshStandardMaterial color="#fff0db" transparent opacity={0.15} roughness={0.9} />
      </mesh>
      <mesh position={[-0.8, -0.1, -0.2]} castShadow>
        <sphereGeometry args={[0.75, 12, 12]} />
        <meshStandardMaterial color="#fff0db" transparent opacity={0.15} roughness={0.9} />
      </mesh>
    </group>
  );
}

// Helper: Organic Tree Component (smooth overlapping leafy spheres)
function OrganicTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Trunk */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 1.5, 8]} />
        <meshStandardMaterial color="#4a3b32" roughness={0.95} />
      </mesh>
      {/* Foliage (overlapping spheres for leafy clouds) */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <sphereGeometry args={[0.65, 16, 16]} />
        <meshStandardMaterial color="#1e4d2b" roughness={0.85} />
      </mesh>
      <mesh position={[0.3, 1.9, 0.2]} castShadow>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial color="#2d6a4f" roughness={0.85} />
      </mesh>
      <mesh position={[-0.3, 2.0, -0.1]} castShadow>
        <sphereGeometry args={[0.45, 12, 12]} />
        <meshStandardMaterial color="#31572c" roughness={0.85} />
      </mesh>
      <mesh position={[0.1, 2.3, -0.2]} castShadow>
        <sphereGeometry args={[0.35, 12, 12]} />
        <meshStandardMaterial color="#4f772d" roughness={0.85} />
      </mesh>
    </group>
  );
}

// 1. HERO — SUNRISE MOUNTAINS
export function SunriseMountains() {
  const birdsRef = useRef<THREE.Group>(null);
  const cloudGroupRef = useRef<THREE.Group>(null);

  const birds = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 8; i++) {
      arr.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * 12 - 3,
          Math.random() * 2.5 + 2.5,
          (Math.random() - 0.5) * 8 - 10
        ),
        speed: Math.random() * 0.4 + 0.4,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Animate birds
    if (birdsRef.current) {
      birdsRef.current.children.forEach((child, i) => {
        const b = birds[i];
        if (b) {
          const angle = time * 0.15 * b.speed + b.offset;
          child.position.x = b.pos.x + Math.cos(angle) * 5;
          child.position.z = b.pos.z + Math.sin(angle) * 3;
          child.position.y = b.pos.y + Math.sin(time * 2.5 + b.offset) * 0.15;
          child.rotation.z = Math.sin(time * 12 + b.offset) * 0.4; // Wing flap
          child.rotation.y = -angle + Math.PI / 2;
        }
      });
    }

    // Clouds drifting
    if (cloudGroupRef.current) {
      cloudGroupRef.current.children.forEach((cloud, i) => {
        cloud.position.x += Math.sin(time * 0.05 + i) * 0.002;
      });
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Background Mountains Range 1 (Smooth, Organic Terrain) */}
      <OrganicTerrain
        color="#1f1a3a"
        position={[0, -2.5, -20]}
        args={[80, 50, 40, 40]}
        noiseScale={0.06}
        noiseAmp={6.5}
      />
      
      {/* Background Mountains Range 2 */}
      <OrganicTerrain
        color="#2d2244"
        position={[-12, -3.5, -14]}
        args={[60, 40, 30, 30]}
        noiseScale={0.08}
        noiseAmp={4.5}
      />

      {/* Viewpoint ledge (where user sits) */}
      <OrganicTerrain
        color="#161719"
        position={[0, -5.5, 2]}
        args={[24, 24, 20, 20]}
        noiseScale={0.15}
        noiseAmp={1.2}
      />

      {/* Fluffy clouds drifting */}
      <group ref={cloudGroupRef}>
        <FluffyCloud position={[-6, 1.2, -6]} scale={1.8} />
        <FluffyCloud position={[8, 0.4, -9]} scale={2.2} />
        <FluffyCloud position={[-12, -0.5, -12]} scale={3.0} />
      </group>

      {/* Flocking birds */}
      <group ref={birdsRef}>
        {birds.map((_, idx) => (
          <group key={idx}>
            <mesh>
              <coneGeometry args={[0.06, 0.25, 4]} />
              <meshBasicMaterial color="#0b0a10" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

// 2. ABOUT — MORNING FOREST
export function MorningForest() {
  const dustRef = useRef<THREE.Points>(null);
  const streamGeomRef = useRef<THREE.PlaneGeometry>(null);

  const forestY = -25;

  const dustParticles = useMemo(() => {
    const count = 50;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 6 + forestY - 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Stream ripple animation (vertex displacement)
    if (streamGeomRef.current) {
      const posAttr = streamGeomRef.current.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        const z = Math.sin(y * 0.5 - time * 2.0) * 0.05 + Math.cos(x * 0.8 + time * 1.5) * 0.03;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;
      streamGeomRef.current.computeVertexNormals();
    }

    // Drifting dust particles
    if (dustRef.current) {
      const positions = dustRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < 50; i++) {
        positions[i * 3 + 1] += 0.012; // slow drift up
        positions[i * 3] += Math.sin(time * 0.8 + i) * 0.003; // sway
        
        if (positions[i * 3 + 1] > forestY + 4) {
          positions[i * 3 + 1] = forestY - 3;
          positions[i * 3] = (Math.random() - 0.5) * 16;
        }
      }
      dustRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={[0, forestY, 0]}>
      {/* Ground Forest Floor (Organic rolling hills) */}
      <OrganicTerrain
        color="#1b3b22"
        position={[0, -3.2, 0]}
        args={[24, 20, 30, 30]}
        noiseScale={0.12}
        noiseAmp={1.5}
      />

      {/* Organic Trees */}
      <OrganicTree position={[-5, -1.8, -4]} scale={1.25} />
      <OrganicTree position={[-3, -2.0, -6]} scale={1.05} />
      <OrganicTree position={[4, -1.9, -5]} scale={1.35} />
      <OrganicTree position={[6.5, -2.0, -3]} scale={1.0} />
      <OrganicTree position={[-7, -1.8, 1]} scale={1.15} />
      <OrganicTree position={[7, -2.0, 2]} scale={1.1} />
      
      {/* Small Stream (Animated plane with vertex waves) */}
      <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry ref={streamGeomRef} args={[2.5, 12, 10, 20]} />
        <meshStandardMaterial
          color="#2d6a4f"
          roughness={0.08}
          metalness={0.7}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Volumetric sun rays */}
      <mesh position={[-2.5, 2, -1]} rotation={[0.4, 0.1, -0.4]}>
        <cylinderGeometry args={[0.01, 1.2, 8, 8, 1, true]} />
        <meshBasicMaterial
          color="#fdf0d5"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[3.5, 2.5, -3]} rotation={[0.35, 0.2, 0.35]}>
        <cylinderGeometry args={[0.01, 1.5, 8, 8, 1, true]} />
        <meshBasicMaterial
          color="#fdf0d5"
          transparent
          opacity={0.06}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Floating dust particles */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustParticles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#fff275"
          size={0.06}
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// 3. SKILLS — FLOATING ISLANDS
export function FloatingIslands() {
  const skillsX = 40;
  const skillsY = 5;

  return (
    <group position={[skillsX, skillsY, 0]}>
      {/* Central Floating Rock 1 (Smooth Subdivision) */}
      <mesh position={[0, -2.5, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[2.4, 2]} />
        <meshStandardMaterial color="#4a536b" roughness={0.95} />
      </mesh>
      
      {/* Floating Rock 2 (Left) */}
      <mesh position={[-4.5, -1, 2.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.5, 2]} />
        <meshStandardMaterial color="#3d4454" roughness={0.95} />
      </mesh>

      {/* Floating Rock 3 (Right) */}
      <mesh position={[4.5, -1.5, -2.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.7, 2]} />
        <meshStandardMaterial color="#3d4454" roughness={0.95} />
      </mesh>

      {/* Floating Rock 4 (Back Left) */}
      <mesh position={[-3.5, 1.8, -4.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial color="#2d313b" roughness={0.95} />
      </mesh>

      {/* Floating Rock 5 (Front Right) */}
      <mesh position={[3.5, 1.6, 3.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#2d313b" roughness={0.95} />
      </mesh>

      {/* Skill Shapes placed on top of islands */}
      <HTMLMonolith position={[0, 1.2, 0]} />
      <CSSPrism position={[-4.5, 1.0, 2.5]} />
      <JSOrb position={[4.5, 1.0, -2.5]} />
      <ReactRings position={[-3.5, 3.5, -4.5]} />
      <PythonSculpture position={[3.5, 3.2, 3.5]} />
      
      {/* Database platform */}
      <mesh position={[0, 4.5, 4.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial color="#3f4b4d" roughness={0.95} />
      </mesh>
      <DatabaseCube position={[0, 5.8, 4.5]} />
    </group>
  );
}

// 4. PROJECTS — GOLDEN HOUR CITY
export function CitySkyline() {
  const cityY = 32;

  const buildings = useMemo(() => {
    const arr = [];
    const colors = ["#1a1c29", "#111424", "#2c1c38", "#121b2d", "#080b14"];
    for (let x = -14; x <= 14; x += 3.5) {
      for (let z = -10; z <= -2; z += 3.5) {
        if (Math.abs(x) < 2 && z > -5) continue;
        const h = Math.random() * 11 + 6;
        arr.push({
          pos: [x + (Math.random() - 0.5) * 0.5, -4.5 + h / 2, z] as [number, number, number],
          args: [2.5, h, 2.5] as [number, number, number],
          color: colors[Math.floor(Math.random() * colors.length)],
          lightColor: Math.random() > 0.5 ? "#ffd166" : "#fca311",
          hasLights: Math.random() > 0.35
        });
      }
    }
    return arr;
  }, []);

  return (
    <group position={[0, cityY, 0]}>
      {/* City Ground */}
      <mesh position={[0, -4.8, -5]} receiveShadow>
        <boxGeometry args={[40, 1, 18]} />
        <meshStandardMaterial color="#08070a" roughness={0.9} />
      </mesh>

      {/* Buildings (High reflectivity and metalness for cinematic look) */}
      {buildings.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.args} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.15}
              metalness={0.85} // Reflective facades
            />
          </mesh>
          {b.hasLights && (
            <mesh position={[0, 0, 1.26]}>
              <planeGeometry args={[1.8, b.args[1] * 0.82]} />
              <meshBasicMaterial
                color={b.lightColor}
                transparent
                opacity={0.3}
                wireframe
              />
            </mesh>
          )}
        </group>
      ))}

      {/* Glass visual backings for cards */}
      <group position={[0, 0.8, 3]}>
        <mesh rotation={[0, -0.05, 0]} castShadow>
          <boxGeometry args={[4.0, 2.6, 0.05]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.12}
            roughness={0.08}
            transmission={0.95}
            thickness={0.6}
            color="#ffffff"
          />
        </mesh>
      </group>
    </group>
  );
}

// 5. EXPERIENCE & 6. CONTACT — SUNSET / NIGHT CLIFF
export function OceanCliff() {
  const cliffX = -45;
  const cliffY = 1;

  const starsRef = useRef<THREE.Points>(null);
  const firefliesRef = useRef<THREE.Points>(null);
  const waterGeomRef = useRef<THREE.PlaneGeometry>(null);

  // Generate star field
  const starCount = 250;
  const starData = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI;
      const phi = Math.random() * Math.PI * 2;
      const radius = 26 + Math.random() * 4;
      positions[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = Math.abs(radius * Math.sin(theta) * Math.sin(phi)) + 6;
      positions[i * 3 + 2] = radius * Math.cos(theta) - 8;
    }
    return positions;
  }, []);

  // Generate fireflies
  const fireflyCount = 35;
  const fireflyData = useMemo(() => {
    const positions = new Float32Array(fireflyCount * 3);
    for (let i = 0; i < fireflyCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10 + cliffX;
      positions[i * 3 + 1] = Math.random() * 5 - 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Twinkle stars
    if (starsRef.current) {
      starsRef.current.rotation.y = time * 0.003;
    }

    // Dynamic wave equation on Ocean plane
    if (waterGeomRef.current) {
      const posAttr = waterGeomRef.current.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        // Multidirectional sine wave synthesis (organic ocean surface ripples)
        const z = Math.sin(x * 0.15 + time * 1.2) * 0.18 +
                  Math.cos(y * 0.12 + time * 0.9) * 0.18 +
                  Math.sin((x + y) * 0.08 + time * 1.5) * 0.12;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;
      waterGeomRef.current.computeVertexNormals();
    }

    // Animate fireflies
    if (firefliesRef.current) {
      const positions = firefliesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < fireflyCount; i++) {
        positions[i * 3] += Math.sin(time * 0.4 + i) * 0.006;
        positions[i * 3 + 1] += Math.cos(time * 0.2 + i) * 0.006;
        
        if (Math.abs(positions[i * 3] - cliffX) > 6) {
          positions[i * 3] = cliffX + (Math.random() - 0.5) * 3;
        }
        if (positions[i * 3 + 1] > 2) {
          positions[i * 3 + 1] = -13;
        }
      }
      firefliesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Experience Cliff (Sunset Level, y = 1) (Organic Cliff Contour) */}
      <group position={[cliffX, cliffY, 0]}>
        <OrganicTerrain
          color="#221526"
          position={[-4, -2.8, -1]}
          args={[16, 16, 24, 24]}
          noiseScale={0.14}
          noiseAmp={2.2}
        />

        {/* Ocean Surface (High subdivision, dynamically animated waves) */}
        <mesh position={[0, -9.5, 4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry ref={waterGeomRef} args={[80, 80, 40, 40]} />
          <meshStandardMaterial
            color="#080a12"
            roughness={0.06}
            metalness={0.88}
          />
        </mesh>

        {/* Glowing timeline path */}
        <mesh position={[-1.5, 0.05, 0.4]} rotation={[-Math.PI / 2, 0, 0.35]}>
          <planeGeometry args={[0.15, 6]} />
          <meshBasicMaterial color="#ff5400" transparent opacity={0.85} />
        </mesh>
        
        {/* Timeline nodes */}
        <mesh position={[-2.4, 0.12, -0.9]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#ff006e" />
        </mesh>
        <mesh position={[-0.8, 0.12, 1.4]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#ff7b00" />
        </mesh>
      </group>

      {/* Contact Cliff (Night Level, y = -12) */}
      <group position={[cliffX, -12, 0]}>
        <OrganicTerrain
          color="#08090f"
          position={[-3, -2.5, 0]}
          args={[14, 14, 20, 20]}
          noiseScale={0.16}
          noiseAmp={1.8}
        />

        {/* Emissive crystal shapes */}
        <mesh position={[-1.8, 0.3, 1.8]} rotation={[0.2, 0, 0.45]} castShadow>
          <coneGeometry args={[0.15, 0.7, 5]} />
          <meshStandardMaterial
            color="#00b4d8"
            emissive="#0077b6"
            emissiveIntensity={2.5}
            roughness={0.05}
          />
        </mesh>
        <mesh position={[-1.6, 0.2, 2.1]} rotation={[-0.15, 0.3, -0.3]} castShadow>
          <coneGeometry args={[0.1, 0.45, 4]} />
          <meshStandardMaterial
            color="#7209b7"
            emissive="#b5179e"
            emissiveIntensity={2.0}
            roughness={0.05}
          />
        </mesh>
      </group>

      {/* Star Field */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starData, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.05}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Fireflies */}
      <points ref={firefliesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[fireflyData, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#70e000"
          size={0.1}
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
