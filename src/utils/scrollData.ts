import * as THREE from "three";

export interface KeyframeState {
  scroll: number;
  position: [number, number, number];
  target: [number, number, number];
  skyColorBg: string; // Hex color
  sunColor: string; // Hex color
  sunIntensity: number;
  sunPos: [number, number, number];
  fogColor: string; // Hex color
  fogDensity: number;
  ambientIntensity: number;
  ambientColor: string; // Hex color
}

// 0.00 -> Sunrise (05:30 AM)
// 0.20 -> Morning Forest (08:00 AM)
// 0.45 -> Floating Islands (11:00 AM)
// 0.65 -> Golden Hour City (05:00 PM)
// 0.85 -> Sunset Cliff (06:45 PM)
// 1.00 -> Night Sky (08:00 PM)
export const scrollKeyframes: KeyframeState[] = [
  {
    scroll: 0.00,
    position: [0, 4, 12],
    target: [0, 1.5, 0],
    skyColorBg: "#1a1c2e",
    sunColor: "#ff9a55",
    sunIntensity: 3.5,
    sunPos: [15, 3, -15],
    fogColor: "#ff7f3f",
    fogDensity: 0.05,
    ambientIntensity: 0.4,
    ambientColor: "#2b2e4a"
  },
  {
    scroll: 0.15,
    position: [0, 2, 7],
    target: [0, 0.5, -2],
    skyColorBg: "#d69a6b",
    sunColor: "#ffca7a",
    sunIntensity: 4.0,
    sunPos: [12, 6, -10],
    fogColor: "#ffd6a5",
    fogDensity: 0.04,
    ambientIntensity: 0.6,
    ambientColor: "#53354a"
  },
  {
    scroll: 0.30,
    position: [0, -25, 12],
    target: [0, -25, 0],
    skyColorBg: "#a8dadc",
    sunColor: "#fdf0d5",
    sunIntensity: 3.8,
    sunPos: [-10, -18, -10],
    fogColor: "#cad2c5",
    fogDensity: 0.045,
    ambientIntensity: 0.5,
    ambientColor: "#354f52"
  },
  {
    scroll: 0.45,
    position: [40, 5, 15],
    target: [40, 4, 0],
    skyColorBg: "#f1faee",
    sunColor: "#ffffff",
    sunIntensity: 4.5,
    sunPos: [45, 15, -10],
    fogColor: "#e8f1f5",
    fogDensity: 0.02,
    ambientIntensity: 0.8,
    ambientColor: "#a3c1ad"
  },
  {
    scroll: 0.65,
    position: [0, 35, 16],
    target: [0, 32, 0],
    skyColorBg: "#e07a5f",
    sunColor: "#f39a27",
    sunIntensity: 3.5,
    sunPos: [-20, 36, -10],
    fogColor: "#eaac8b",
    fogDensity: 0.025,
    ambientIntensity: 0.5,
    ambientColor: "#5c3d2e"
  },
  {
    scroll: 0.85,
    position: [-45, 3, 14],
    target: [-45, 1, 0],
    skyColorBg: "#3d348b",
    sunColor: "#f15bb5",
    sunIntensity: 2.5,
    sunPos: [-60, 2, -15],
    fogColor: "#7209b7",
    fogDensity: 0.035,
    ambientIntensity: 0.3,
    ambientColor: "#240046"
  },
  {
    scroll: 1.00,
    position: [-45, -12, 10],
    target: [-45, -12, 0],
    skyColorBg: "#0b0c10",
    sunColor: "#a1c4fd",
    sunIntensity: 0.5,
    sunPos: [-55, -8, -25],
    fogColor: "#0f172a",
    fogDensity: 0.04,
    ambientIntensity: 0.15,
    ambientColor: "#1f2833"
  }
];

export function getInterpolatedState(scroll: number): {
  position: THREE.Vector3;
  target: THREE.Vector3;
  skyColorBg: THREE.Color;
  sunColor: THREE.Color;
  sunIntensity: number;
  sunPos: [number, number, number];
  fogColor: THREE.Color;
  fogDensity: number;
  ambientIntensity: number;
  ambientColor: THREE.Color;
} {
  // Clamp scroll between 0 and 1
  const s = Math.max(0, Math.min(1, scroll));

  // Find the two keyframes surrounding the current scroll value
  let lower = scrollKeyframes[0];
  let upper = scrollKeyframes[scrollKeyframes.length - 1];

  for (let i = 0; i < scrollKeyframes.length - 1; i++) {
    if (s >= scrollKeyframes[i].scroll && s <= scrollKeyframes[i + 1].scroll) {
      lower = scrollKeyframes[i];
      upper = scrollKeyframes[i + 1];
      break;
    }
  }

  const range = upper.scroll - lower.scroll;
  const t = range === 0 ? 0 : (s - lower.scroll) / range;

  // Linear interpolation function helper
  const lerp = (a: number, b: number, alpha: number) => a + (b - a) * alpha;

  const position = new THREE.Vector3(
    lerp(lower.position[0], upper.position[0], t),
    lerp(lower.position[1], upper.position[1], t),
    lerp(lower.position[2], upper.position[2], t)
  );

  const target = new THREE.Vector3(
    lerp(lower.target[0], upper.target[0], t),
    lerp(lower.target[1], upper.target[1], t),
    lerp(lower.target[2], upper.target[2], t)
  );

  const skyColorBg = new THREE.Color(lower.skyColorBg).clone().lerp(new THREE.Color(upper.skyColorBg), t);
  const sunColor = new THREE.Color(lower.sunColor).clone().lerp(new THREE.Color(upper.sunColor), t);
  const sunIntensity = lerp(lower.sunIntensity, upper.sunIntensity, t);

  const sunPos: [number, number, number] = [
    lerp(lower.sunPos[0], upper.sunPos[0], t),
    lerp(lower.sunPos[1], upper.sunPos[1], t),
    lerp(lower.sunPos[2], upper.sunPos[2], t)
  ];

  const fogColor = new THREE.Color(lower.fogColor).clone().lerp(new THREE.Color(upper.fogColor), t);
  const fogDensity = lerp(lower.fogDensity, upper.fogDensity, t);
  
  const ambientIntensity = lerp(lower.ambientIntensity, upper.ambientIntensity, t);
  const ambientColor = new THREE.Color(lower.ambientColor).clone().lerp(new THREE.Color(upper.ambientColor), t);

  return {
    position,
    target,
    skyColorBg,
    sunColor,
    sunIntensity,
    sunPos,
    fogColor,
    fogDensity,
    ambientIntensity,
    ambientColor
  };
}
