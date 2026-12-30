import { getImageProps } from "next/image";
import { brand } from "@/lib/brand";
import { INTRO_STORAGE_KEY, introLogoSizes } from "@/lib/intro";

/* Starts downloading the intro screen's logo while the page is still loading, so the logo is already there when the
   intro (LandingCascade) appears instead of loading after it. Only the server HTML can start that early, but only the
   browser knows whether the intro will play (first visit in this browser session) and which theme is active, so a tiny
   inline script decides and preloads just that theme's logo. Repeat visits download nothing extra. */
export function IntroLogoPreload() {
  const sizes = introLogoSizes(brand.logo.width, brand.logo.height);
  // The same image settings as the intro's <Image>, so the preloaded file is the one the intro then requests
  const props = (file: string) =>
    getImageProps({ src: file, alt: "", width: brand.logo.width, height: brand.logo.height, sizes }).props;
  // Optimised images (production) come in several widths; unoptimised ones (`next dev`) are a single file
  const target = (file: string) => {
    const { src, srcSet } = props(file);
    return srcSet
      ? `l.setAttribute("imagesrcset",${JSON.stringify(srcSet)});l.setAttribute("imagesizes",${JSON.stringify(sizes)});`
      : `l.href=${JSON.stringify(src)};`;
  };
  const script = `(function(){try{
if(sessionStorage.getItem(${JSON.stringify(INTRO_STORAGE_KEY)})==="true"||sessionStorage.getItem("intro-played")==="true")return;
var l=document.createElement("link");l.rel="preload";l.as="image";
if(document.documentElement.dataset.theme==="light"){${target(brand.logo.light)}}else{${target(brand.logo.dark)}}
document.head.appendChild(l)}catch(e){}})()`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
