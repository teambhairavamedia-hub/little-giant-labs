"use client";

import { useEffect, useState } from "react";
import { LandingCascade } from "@/components/experience/LandingCascade";
import { HomeRedesign } from "@/components/experience/HomeRedesign";
import { hasIntroPlayed } from "@/lib/intro";

export function HomeExperience() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    // The intro flag lives in browser storage, which the server cannot read; checking it after mount keeps the
    // server and first client render identical (no hydration mismatch), so this one state update is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!hasIntroPlayed()) setShowIntro(true);
  }, []);

  return (
    <>
      {showIntro && <LandingCascade onComplete={() => setShowIntro(false)} />}
      <HomeRedesign />
    </>
  );
}
