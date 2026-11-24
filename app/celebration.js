"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Celebration() {
  const [dimensions, setDimensions] = useState(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateDimensions() {
      setDimensions(
        motionPreference.matches
          ? null
          : { width: window.innerWidth, height: window.innerHeight },
      );
    }

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    motionPreference.addEventListener("change", updateDimensions);
    return () => {
      window.removeEventListener("resize", updateDimensions);
      motionPreference.removeEventListener("change", updateDimensions);
    };
  }, []);

  if (!dimensions) return null;

  return (
    <Confetti
      {...dimensions}
      recycle={false}
      numberOfPieces={180}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
