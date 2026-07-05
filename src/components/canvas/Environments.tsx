"use client";
import { useRef, useMemo } from "react";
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

// Helper: Custom low-poly Tree component
function LowPolyTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Trunk */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.25, 1.5, 5]} />
        <meshStandardMaterial color="#5c4033" roughness={0.9} />
      </mesh>
      {/* Foliage Tier 1 */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <coneGeometry args={[0.8, 1.2, 5]} />
        <meshStandardMaterial color="#2d6a4f" roughness={0.8} flatShading />
      </mesh>
      {/* Foliage Tier 2 */}
      <mesh position={[0, 2.4, 0]} castShadow>
        <coneGeometry args={[0.6, 0.9, 5]} />
        <meshStandardMaterial color="#40916c" roughness={0.8} flatShading />
      </mesh>
    </group>
  );
}

// 1. HERO — SUNRISE MOUNTAINS
export function SunriseMountains() {
  const birdsRef = useRef<THREE.Group>(null);
  const cloud1Ref = useRef<THREE.Mesh>(null);
  const cloud2Ref = useRef<THREE.Mesh>(null);

  // Generate bird positions and initial offsets
  const birds = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 8; i++) {
      arr.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * 10 - 2,
          Math.random() * 2 + 3,
          (Math.random() - 0.5) * 6 - 8
        ),
        speed: Math.random() * 0.5 + 0.5,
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
          // Circular flight path
          const angle = time * 0.2 * b.speed + b.offset;
          child.position.x = b.pos.x + Math.cos(angle) * 4;
          child.position.z = b.pos.z + Math.sin(angle) * 2;
          child.position.y = b.pos.y + Math.sin(time * 2 + b.offset) * 0.2;
          
          // Flutter wings
          child.rotation.z = Math.sin(time * 10 + b.offset) * 0.4;
          child.rotation.y = -angle + Math.PI / 2;
        }
      });
    }

    // Clouds drifting
    if (cloud1Ref.current) cloud1Ref.current.position.x = -8 + (time * 0.05) % 20;
    if (cloud2Ref.current) cloud2Ref.current.position.x = 8 - (time * 0.03) % 20;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Background Mountains Range 1 (Distant) */}
      <mesh position={[0, -2, -15]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[18, 12, 4]} />
        <meshStandardMaterial color="#1f1a3a" roughness={0.9} flatShading />
      </mesh>
      
      {/* Background Mountains Range 2 */}
      <mesh position={[-8, -3, -12]} rotation={[0, Math.PI / 6, 0]}>
        <coneGeometry args={[14, 9, 4]} />
        <meshStandardMaterial color="#2d2244" roughness={0.9} flatShading />
      </mesh>

      <mesh position={[8, -3, -10]} rotation={[0, -Math.PI / 8, 0]}>
        <coneGeometry args={[12, 8, 4]} />
        <meshStandardMaterial color="#352244" roughness={0.9} flatShading />
      </mesh>

      {/* Foreground Mountain viewpoint (where user stands) */}
      <mesh position={[0, -6.5, 0]} rotation={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[10, 8, 8]} />
        <meshStandardMaterial color="#1a1c1e" roughness={0.95} flatShading />
      </mesh>

      {/* Clouds */}
      <mesh ref={cloud1Ref} position={[-8, 1, -5]}>
        <boxGeometry args={[4, 0.4, 2]} />
        <meshStandardMaterial color="#ffd6a5" transparent opacity={0.3} flatShading />
      </mesh>
      <mesh ref={cloud2Ref} position={[8, 0, -8]}>
        <boxGeometry args={[6, 0.6, 3]} />
        <meshStandardMaterial color="#ffd6a5" transparent opacity={0.25} flatShading />
      </mesh>

      {/* Birds */}
      <group ref={birdsRef}>
        {birds.map((_, idx) => (
          <group key={idx}>
            <mesh>
              <coneGeometry args={[0.08, 0.3, 3]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

// 2. ABOUT — MORNING FOREST
export function MorningForest() {
  const streamRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const forestY = -25;

  const dustParticles = useMemo(() => {
    const count = 60;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 8 + forestY - 4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Stream ripple (texture offset approximation via subtle position shifts)
    if (streamRef.current) {
      streamRef.current.position.z = Math.sin(time * 0.5) * 0.1;
    }

    // Drifting dust particles
    if (dustRef.current) {
      const positions = dustRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < 60; i++) {
        // Slowly float up
        positions[i * 3 + 1] += 0.015;
        // Sway sideways
        positions[i * 3] += Math.sin(time + i) * 0.005;
        
        // Reset if too high
        if (positions[i * 3 + 1] > forestY + 5) {
          positions[i * 3 + 1] = forestY - 4;
          positions[i * 3] = (Math.random() - 0.5) * 16;
        }
      }
      dustRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={[0, forestY, 0]}>
      {/* Ground Forest Floor */}
      <mesh position={[0, -4, 0]} receiveShadow>
        <boxGeometry args={[20, 4, 15]} />
        <meshStandardMaterial color="#1e3f20" roughness={0.9} />
      </mesh>

      {/* Trees */}
      <LowPolyTree position={[-6, -2, -4]} scale={1.2} />
      <LowPolyTree position={[-4, -2, -6]} scale={1.0} />
      <LowPolyTree position={[5, -2, -5]} scale={1.3} />
      <LowPolyTree position={[7, -2, -3]} scale={0.9} />
      <LowPolyTree position={[-8, -2, 2]} scale={1.1} />
      <LowPolyTree position={[8, -2, 3]} scale={1.0} />
      
      {/* Small Stream */}
      <mesh ref={streamRef} position={[0, -1.9, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2, 15]} />
        <meshStandardMaterial
          color="#3a86c8"
          roughness={0.1}
          metalness={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Waterfall rocks */}
      <mesh position={[0, -2.5, -7]} castShadow receiveShadow>
        <boxGeometry args={[3, 2, 2]} />
        <meshStandardMaterial color="#3f423f" roughness={0.9} />
      </mesh>

      {/* Volumetric sun rays (translucent cone meshes) */}
      <mesh position={[-3, 2, -2]} rotation={[0.4, 0, -0.4]}>
        <cylinderGeometry args={[0.01, 1.5, 8, 8, 1, true]} />
        <meshBasicMaterial
          color="#fdf0d5"
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[4, 3, -4]} rotation={[0.3, 0.2, 0.4]}>
        <cylinderGeometry args={[0.01, 2, 9, 8, 1, true]} />
        <meshBasicMaterial
          color="#fdf0d5"
          transparent
          opacity={0.08}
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
          color="#ffd166"
          size={0.08}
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
      {/* Central Floating Rock 1 */}
      <mesh position={[0, -2.5, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[2.5, 1]} />
        <meshStandardMaterial color="#5c677d" roughness={0.9} flatShading />
      </mesh>
      
      {/* Floating Rock 2 (Left) */}
      <mesh position={[-5, -1, 3]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#4a4e69" roughness={0.9} flatShading />
      </mesh>

      {/* Floating Rock 3 (Right) */}
      <mesh position={[5, -1.5, -3]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#4a4e69" roughness={0.9} flatShading />
      </mesh>

      {/* Floating Rock 4 (Back Left) */}
      <mesh position={[-4, 2, -5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial color="#333533" roughness={0.9} flatShading />
      </mesh>

      {/* Floating Rock 5 (Front Right) */}
      <mesh position={[4, 1.8, 4]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial color="#333533" roughness={0.9} flatShading />
      </mesh>

      {/* 3D Skills Objects arranged on top of rock platforms */}
      <HTMLMonolith position={[0, 1.5, 0]} />
      <CSSPrism position={[-5, 1.2, 3]} />
      <JSOrb position={[5, 1.2, -3]} />
      <ReactRings position={[-4, 4.0, -5]} />
      <PythonSculpture position={[4, 3.8, 4]} />
      
      {/* Floating Rock 6 (Center Front Elevated for Database Cube) */}
      <mesh position={[0, 4.5, 5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.0, 1]} />
        <meshStandardMaterial color="#4a5759" roughness={0.9} flatShading />
      </mesh>
      <DatabaseCube position={[0, 6.0, 5]} />
    </group>
  );
}

// 4. PROJECTS — GOLDEN HOUR CITY
export function CitySkyline() {
  const cityY = 32;

  // Generate buildings
  const buildings = useMemo(() => {
    const arr = [];
    const colors = ["#2b2d42", "#1d3557", "#240046", "#3f37c9", "#10002b"];
    for (let x = -15; x <= 15; x += 3) {
      for (let z = -12; z <= -3; z += 3) {
        // Exclude central corridor slightly to create composition
        if (Math.abs(x) < 2 && z > -6) continue;
        
        const h = Math.random() * 12 + 6;
        arr.push({
          pos: [x + (Math.random() - 0.5) * 0.8, -4 + h / 2, z + (Math.random() - 0.5) * 0.8] as [number, number, number],
          args: [2.2, h, 2.2] as [number, number, number],
          color: colors[Math.floor(Math.random() * colors.length)],
          lightColor: Math.random() > 0.5 ? "#f9c74f" : "#f3722c",
          hasLights: Math.random() > 0.3
        });
      }
    }
    return arr;
  }, []);

  return (
    <group position={[0, cityY, 0]}>
      {/* Ground plane for city base */}
      <mesh position={[0, -4.5, -6]} receiveShadow>
        <boxGeometry args={[40, 1, 20]} />
        <meshStandardMaterial color="#0b090a" roughness={0.9} />
      </mesh>

      {/* Buildings */}
      {buildings.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.args} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.5}
              metalness={0.7}
            />
          </mesh>
          {/* Subtle grid of glowing windows */}
          {b.hasLights && (
            <mesh position={[0, 0, 1.11]}>
              <planeGeometry args={[1.5, b.args[1] * 0.8]} />
              <meshBasicMaterial
                color={b.lightColor}
                transparent
                opacity={0.35}
                wireframe
              />
            </mesh>
          )}
        </group>
      ))}

      {/* Floating 3D visual backings for project cards */}
      <group position={[0, 1, 4]}>
        <mesh rotation={[0, -0.1, 0]} castShadow>
          <boxGeometry args={[3.2, 2.2, 0.1]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.15}
            roughness={0.1}
            transmission={0.9}
            thickness={0.5}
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
  const cliffY = 1; // Base height for sunset cliff

  const starsRef = useRef<THREE.Points>(null);
  const firefliesRef = useRef<THREE.Points>(null);

  // Generate star field (visible at night)
  const starCount = 300;
  const starData = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      // Dome/Sphere coordinate spread
      const theta = Math.random() * Math.PI;
      const phi = Math.random() * Math.PI * 2;
      const radius = 25 + Math.random() * 5;

      positions[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = Math.abs(radius * Math.sin(theta) * Math.sin(phi)) + 5; // Stay elevated
      positions[i * 3 + 2] = radius * Math.cos(theta) - 10;
    }
    return positions;
  }, []);

  // Generate fireflies
  const fireflyCount = 40;
  const fireflyData = useMemo(() => {
    const positions = new Float32Array(fireflyCount * 3);
    for (let i = 0; i < fireflyCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12 + cliffX;
      positions[i * 3 + 1] = Math.random() * 6 - 15; // Centered near the lower cliff
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Twinkle stars
    if (starsRef.current) {
      starsRef.current.rotation.y = time * 0.005;
    }

    // Animate fireflies
    if (firefliesRef.current) {
      const positions = firefliesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < fireflyCount; i++) {
        positions[i * 3] += Math.sin(time * 0.5 + i) * 0.008;
        positions[i * 3 + 1] += Math.cos(time * 0.3 + i) * 0.008;
        positions[i * 3 + 2] += Math.sin(time * 0.8 + i) * 0.005;
        
        // Keep them bounded
        if (Math.abs(positions[i * 3] - cliffX) > 8) {
          positions[i * 3] = cliffX + (Math.random() - 0.5) * 4;
        }
        if (positions[i * 3 + 1] > 2) {
          positions[i * 3 + 1] = -12;
        }
      }
      firefliesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Experience Cliff (Sunset Level, y = 1) */}
      <group position={[cliffX, cliffY, 0]}>
        {/* Large cliff mesh */}
        <mesh position={[-6, -5, -2]} castShadow receiveShadow>
          <boxGeometry args={[12, 10, 10]} />
          <meshStandardMaterial color="#2d1e2f" roughness={0.95} flatShading />
        </mesh>

        {/* Ocean Plane below */}
        <mesh position={[0, -9.8, 5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial
            color="#0f111a"
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Glowing Path representing timeline */}
        <mesh position={[-2, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0.4]}>
          <planeGeometry args={[0.15, 8]} />
          <meshBasicMaterial color="#ff5400" transparent opacity={0.8} />
        </mesh>
        
        {/* Experience visual timelines node indicators */}
        <mesh position={[-3, 0.15, -1.8]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#ff007f" />
        </mesh>
        <mesh position={[-1.5, 0.15, 1.2]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#ff5400" />
        </mesh>
      </group>

      {/* Contact Cliff (Night Level, y = -12) */}
      <group position={[cliffX, -12, 0]}>
        {/* Cliff rock projection */}
        <mesh position={[-5, -4, 0]} castShadow receiveShadow>
          <boxGeometry args={[10, 8, 8]} />
          <meshStandardMaterial color="#0f111a" roughness={0.98} flatShading />
        </mesh>

        {/* Glowing crystal accents flanking contact form */}
        <mesh position={[-2, 0.4, 2]} rotation={[0.2, 0, 0.4]} castShadow>
          <coneGeometry args={[0.2, 0.8, 5]} />
          <meshStandardMaterial
            color="#48cae4"
            emissive="#0077b6"
            emissiveIntensity={2.0}
            roughness={0.1}
          />
        </mesh>
        <mesh position={[-1.8, 0.3, 2.3]} rotation={[-0.2, 0.4, -0.3]} castShadow>
          <coneGeometry args={[0.12, 0.5, 4]} />
          <meshStandardMaterial
            color="#00f5d4"
            emissive="#00bbf9"
            emissiveIntensity={1.8}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Stars (Visible at high Z/Z elevation) */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starData, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.06}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Fireflies (Visible around Lower Cliff area) */}
      <points ref={firefliesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[fireflyData, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#9ef01a"
          size={0.12}
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
