"use client";
import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Edges } from "@react-three/drei";

interface SkillItemProps {
  position: [number, number, number];
}

// HTML: Glowing monolith
export function HTMLMonolith({ position }: SkillItemProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    // Floating motion
    meshRef.current.position.y = position[1] + Math.sin(time + 0) * 0.15;
    // Mouse reaction
    const targetRotX = pointer.y * 0.3;
    const targetRotY = pointer.x * 0.3;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.1);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY + time * 0.1, 0.1);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1.2, 2.2, 0.3]} />
      <meshStandardMaterial
        color="#2c302e"
        roughness={0.1}
        metalness={0.9}
        emissive={hovered ? "#ff6f61" : "#e76f51"}
        emissiveIntensity={hovered ? 1.8 : 0.8}
      />
      <Edges scale={1.05} threshold={15} color={hovered ? "#ff8c7a" : "#f4a261"} />
    </mesh>
  );
}

// CSS: Crystal prism (Translucent Glass Octahedron)
export function CSSPrism({ position }: SkillItemProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(time + 1.5) * 0.15;
    
    const targetRotX = pointer.y * 0.3;
    const targetRotY = pointer.x * 0.3;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.1);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY + time * 0.2, 0.1);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        color="#a8dadc"
        transparent
        opacity={0.8}
        roughness={0.05}
        metalness={0.1}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
        transmission={0.9} // Glass effect
        thickness={1.5}
        emissive={hovered ? "#00b4d8" : "#4ea8de"}
        emissiveIntensity={hovered ? 1.5 : 0.5}
      />
      <Edges scale={1.02} color={hovered ? "#90e0ef" : "#0077b6"} />
    </mesh>
  );
}

// JavaScript: Floating orb
export function JSOrb({ position }: SkillItemProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current || !innerRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Wave motion
    meshRef.current.position.y = position[1] + Math.sin(time + 3) * 0.15;
    
    // Mouse react
    const targetRotX = pointer.y * 0.3;
    const targetRotY = pointer.x * 0.3;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.1);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY + time * 0.15, 0.1);
    
    // Inner energy rotation
    innerRef.current.rotation.x = time * 0.8;
    innerRef.current.rotation.z = time * 0.5;
  });

  return (
    <group position={position}>
      {/* Outer Glass Sphere */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.95, 32, 32]} />
        <meshPhysicalMaterial
          color="#ffd166"
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.2}
          transmission={0.95}
          thickness={0.8}
        />
      </mesh>
      
      {/* Inner Glowing Core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial
          color={hovered ? "#ffb703" : "#fca311"}
          emissive={hovered ? "#ffb703" : "#fca311"}
          emissiveIntensity={hovered ? 3.0 : 1.5}
          wireframe
        />
      </mesh>
    </group>
  );
}

// React: Rotating rings
export function ReactRings({ position }: SkillItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current || !ring1Ref.current || !ring2Ref.current || !ring3Ref.current) return;
    const time = state.clock.getElapsedTime();
    
    groupRef.current.position.y = position[1] + Math.sin(time + 4.5) * 0.15;
    
    // Mouse reaction
    const targetRotX = pointer.y * 0.3;
    const targetRotY = pointer.x * 0.3;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.1);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.1);

    // Independent rotations
    ring1Ref.current.rotation.x = time * 0.8;
    ring2Ref.current.rotation.y = time * 0.6;
    ring3Ref.current.rotation.z = time * 0.4;
  });

  const emissiveColor = hovered ? "#8ecae6" : "#219ebc";

  return (
    <group ref={groupRef} position={position}>
      {/* Central Core */}
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#023e8a"
          emissive={emissiveColor}
          emissiveIntensity={hovered ? 3.0 : 1.5}
        />
      </mesh>

      {/* Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[0.9, 0.04, 8, 48]} />
        <meshStandardMaterial
          color="#0077b6"
          emissive={emissiveColor}
          emissiveIntensity={hovered ? 2.0 : 1.0}
        />
      </mesh>

      {/* Ring 2 */}
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, 0]}>
        <torusGeometry args={[1.05, 0.04, 8, 48]} />
        <meshStandardMaterial
          color="#0096c7"
          emissive={emissiveColor}
          emissiveIntensity={hovered ? 2.0 : 1.0}
        />
      </mesh>

      {/* Ring 3 */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 6, Math.PI / 6, 0]}>
        <torusGeometry args={[1.2, 0.04, 8, 48]} />
        <meshStandardMaterial
          color="#03045e"
          emissive={emissiveColor}
          emissiveIntensity={hovered ? 2.0 : 1.0}
        />
      </mesh>
    </group>
  );
}

// Python: Metallic sculpture (Torus Knot)
export function PythonSculpture({ position }: SkillItemProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(time + 6) * 0.15;
    
    const targetRotX = pointer.y * 0.3;
    const targetRotY = pointer.x * 0.3;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.1);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY + time * 0.25, 0.1);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <torusKnotGeometry args={[0.6, 0.2, 120, 16, 2, 3]} />
      <meshStandardMaterial
        color="#1d3557"
        roughness={0.08}
        metalness={0.95}
        emissive={hovered ? "#457b9d" : "#1d3557"}
        emissiveIntensity={hovered ? 1.5 : 0.4}
      />
    </mesh>
  );
}

// Databases: Holographic cube
export function DatabaseCube({ position }: SkillItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current || !coreRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.position.y = position[1] + Math.sin(time + 7.5) * 0.15;
    
    const targetRotX = pointer.y * 0.3;
    const targetRotY = pointer.x * 0.3;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX + time * 0.1, 0.1);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY + time * 0.1, 0.1);
    
    coreRef.current.rotation.x = -time * 0.2;
    coreRef.current.rotation.y = -time * 0.3;
  });

  const cubeColor = hovered ? "#b5e2fa" : "#06d6a0";

  return (
    <group ref={groupRef} position={position}>
      {/* Outer Wireframe Box */}
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshBasicMaterial
          color={cubeColor}
          wireframe
          transparent
          opacity={hovered ? 0.9 : 0.5}
        />
      </mesh>

      {/* Inner Solid Core */}
      <mesh ref={coreRef}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial
          color={hovered ? "#ef476f" : "#ffd166"}
          emissive={hovered ? "#ef476f" : "#ffd166"}
          emissiveIntensity={hovered ? 2.5 : 1.2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}
