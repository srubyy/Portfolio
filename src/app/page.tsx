"use client";
import { ReactLenis } from "@studio-freight/react-lenis";
import Scene from "@/components/canvas/Scene";
import Overlay from "@/components/ui/Overlay";
import { useScrollProgress } from "@/hooks/useScrollProgress";

function MainApp() {
  const scrollProgress = useScrollProgress();

  return (
    <>
      {/* 3D background scene (camera & lighting transition) */}
      <Scene scrollProgress={scrollProgress} />

      {/* HTML Content Overlay */}
      <Overlay />
    </>
  );
}

export default function Home() {
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
      <main className="relative w-full">
        <MainApp />
      </main>
    </ReactLenis>
  );
}
