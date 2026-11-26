"use client";

import { useEffect, useState } from "react";

export default function Celebration() {
  const [dimensions, setDimensions] = useState(null);
  const [confettiModule, setConfettiModule] = useState(null);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let cancelled = false;

    function updateDimensions() {
      setDimensions(
        motionPreference.matches
          ? null
          : { width: window.innerWidth, height: window.innerHeight },
      );
    }

    updateDimensions();
    window.addEventListener("resize", updateDimensions, { passive: true });
    motionPreference.addEventListener("change", updateDimensions);

    const loadConfetti = () => {
      import("react-confetti")
        .then((module) => {
          if (!cancelled) setConfettiModule(module);
        })
        .catch((error) => {
          console.error(
            "Não foi possível carregar a animação de celebração:",
            error,
          );
        });
    };

    const idleCallback =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(loadConfetti, { timeout: 1500 })
        : window.setTimeout(loadConfetti, 500);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", updateDimensions);
      motionPreference.removeEventListener("change", updateDimensions);
      if ("cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleCallback);
      } else {
        window.clearTimeout(idleCallback);
      }
    };
  }, []);

  if (!dimensions || !confettiModule) return null;

  const Confetti = confettiModule.default;

  return (
    <Confetti
      {...dimensions}
      recycle={false}
      numberOfPieces={120}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
