"use client";
import dynamic from "next/dynamic";
import { ReactLenis } from "@studio-freight/react-lenis";
import Overlay from "@/components/ui/Overlay";
import { useScrollProgress } from "@/hooks/useScrollProgress";

// Dynamically import the 3D Canvas Scene to prevent SSR errors and hydration mismatches
const Scene = dynamic(() => import("@/components/canvas/Scene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-[#0b0c10]" />, // Placeholder background while loading
});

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
