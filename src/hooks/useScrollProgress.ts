"use client";
import { useRef } from "react";
import { useLenis } from "@studio-freight/react-lenis";

export function useScrollProgress() {
  const progressRef = useRef(0);
  
  useLenis((lenis) => {
    progressRef.current = lenis.progress;
  });

  return progressRef;
}
