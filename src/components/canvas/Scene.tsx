"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import { getInterpolatedState } from "@/utils/scrollData";
import {
  SunriseMountains,
  MorningForest,
  FloatingIslands,
  CitySkyline,
  OceanCliff,
} from "./Environments";

interface SceneContentProps {
  scrollProgress: React.MutableRefObject<number>;
}

function SceneContent({ scrollProgress }: SceneContentProps) {
  const { camera, scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const targetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.5, 0));

  // Initialize scene configurations (background and fog)
  useEffect(() => {
    scene.background = new THREE.Color("#1a1c2e");
    scene.fog = new THREE.FogExp2("#ff7f3f", 0.05);
  }, [scene]);

  useFrame((state) => {
    const scroll = scrollProgress.current;
    const interpolated = getInterpolatedState(scroll);

    // 1. Smoothly interpolate camera position
    camera.position.lerp(interpolated.position, 0.05);

    // 2. Smoothly interpolate camera lookAt target
    targetRef.current.lerp(interpolated.target, 0.05);
    camera.lookAt(targetRef.current);

    // 3. Smoothly interpolate sky background and fog
    if (scene.background && scene.background instanceof THREE.Color) {
      scene.background.lerp(interpolated.skyColorBg, 0.05);
    }
    
    if (scene.fog && scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.lerp(interpolated.fogColor, 0.05);
      scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, interpolated.fogDensity, 0.05);
    }

    // 4. Smoothly interpolate sunlight (directional)
    if (dirLightRef.current) {
      dirLightRef.current.position.set(
        THREE.MathUtils.lerp(dirLightRef.current.position.x, interpolated.sunPos[0], 0.05),
        THREE.MathUtils.lerp(dirLightRef.current.position.y, interpolated.sunPos[1], 0.05),
        THREE.MathUtils.lerp(dirLightRef.current.position.z, interpolated.sunPos[2], 0.05)
      );
      dirLightRef.current.color.lerp(interpolated.sunColor, 0.05);
      dirLightRef.current.intensity = THREE.MathUtils.lerp(dirLightRef.current.intensity, interpolated.sunIntensity, 0.05);
    }

    // 5. Smoothly interpolate ambient base lighting
    if (ambientLightRef.current) {
      ambientLightRef.current.color.lerp(interpolated.ambientColor, 0.05);
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(ambientLightRef.current.intensity, interpolated.ambientIntensity, 0.05);
    }
  });

  return (
    <>
      {/* Lights */}
      <ambientLight ref={ambientLightRef} intensity={0.4} color="#2b2e4a" />
      <directionalLight
        ref={dirLightRef}
        intensity={3.5}
        position={[15, 3, -15]}
        color="#ff9a55"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />

      {/* Environments */}
      <group>
        <SunriseMountains />
        <MorningForest />
        <FloatingIslands />
        <CitySkyline />
        <OceanCliff />
      </group>
    </>
  );
}

interface SceneProps {
  scrollProgress: React.MutableRefObject<number>;
}

export default function Scene({ scrollProgress }: SceneProps) {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full select-none outline-none">
      <Canvas
        shadows
        camera={{ fov: 45, near: 0.1, far: 200, position: [0, 4, 12] }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <SceneContent scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
