export const INTRO_STORAGE_KEY = "bhairava-intro-played";
export const INTRO_COMPLETE_EVENT = "landing-intro-complete";

/* The intro logo's rendered width (112px tall, 144px from 640px wide, at the logo's shape), for next/image's `sizes`.
   Shared by LandingCascade and IntroLogoPreload so the preloaded file is exactly the one the intro requests. */
export function introLogoSizes(logoWidth: number, logoHeight: number) {
  const width = (height: number) => Math.round((height * logoWidth) / logoHeight);
  return `(min-width: 640px) ${width(144)}px, ${width(112)}px`;
}

export function hasIntroPlayed(): boolean {
  if (typeof window === "undefined") return false;
  return (
    sessionStorage.getItem(INTRO_STORAGE_KEY) === "true" ||
    sessionStorage.getItem("intro-played") === "true"
  );
}

export function markIntroPlayed() {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
}

export function dispatchIntroComplete() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(INTRO_COMPLETE_EVENT));
}
