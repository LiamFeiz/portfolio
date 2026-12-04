"use client";

import { useEffect, useRef } from "react";

export function SceneBackground() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!scene || !canHover.matches || prefersReducedMotion.matches) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      const horizontalOffset =
        ((event.clientX / window.innerWidth) * 2 - 1) * -12;
      const verticalOffset =
        ((event.clientY / window.innerHeight) * 2 - 1) * -8;

      scene.style.setProperty("--scene-offset-x", `${horizontalOffset}px`);
      scene.style.setProperty("--scene-offset-y", `${verticalOffset}px`);
    };

    const resetPosition = () => {
      scene.style.setProperty("--scene-offset-x", "0px");
      scene.style.setProperty("--scene-offset-y", "0px");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", resetPosition);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", resetPosition);
      resetPosition();
    };
  }, []);

  return (
    <div ref={sceneRef} className="site-scene" aria-hidden="true">
      <div className="site-scene__image site-scene__image--atrium" />
      <div className="site-scene__image site-scene__image--day" />
      <div className="site-scene__image site-scene__image--night" />
      <div className="site-scene__overlay" />
    </div>
  );
}
